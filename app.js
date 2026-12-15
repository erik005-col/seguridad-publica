(() => {
  const data = window.OBSERVATORIO_DATA;
  if (!data) return;

  // Estado de la aplicación
  const state = {
    search: "",
    category: "all",
    risk: "all",
    selectedId: data.colonias[0].id,
    sortKey: "indiceRiesgo",
    sortAsc: false,
    darkTiles: false
  };

  // Referencias DOM
  const els = {
    ensuResumen: document.getElementById("ensu-resumen"),
    kpiTotal: document.getElementById("kpi-total"),
    kpiPromedio: document.getElementById("kpi-promedio"),
    kpiAltos: document.getElementById("kpi-altos"),
    kpiTopCat: document.getElementById("kpi-top-cat"),
    searchInput: document.getElementById("search-input"),
    categoryFilter: document.getElementById("category-filter"),
    riskFilter: document.getElementById("risk-filter"),
    btnReset: document.getElementById("btn-reset"),
    btnMapTheme: document.getElementById("btn-map-theme"),
    btnMapCenter: document.getElementById("btn-map-center"),
    btnPrint: document.getElementById("btn-print"),
    mapLegend: document.getElementById("map-legend"),
    detailEmpty: document.getElementById("detail-empty"),
    detailContent: document.getElementById("detail-content"),
    detailSector: document.getElementById("detail-sector"),
    detailNombre: document.getElementById("detail-nombre"),
    detailRiskBadge: document.getElementById("detail-risk-badge"),
    detailScore: document.getElementById("detail-score"),
    detailHorario: document.getElementById("detail-horario"),
    detailCp: document.getElementById("detail-cp"),
    detailProblematica: document.getElementById("detail-problematica"),
    detailDelitos: document.getElementById("detail-delitos"),
    detailAnalisis: document.getElementById("detail-analisis"),
    detailCpted: document.getElementById("detail-cpted"),
    detailCoords: document.getElementById("detail-coords"),
    radarSubtitle: document.getElementById("radar-subtitle"),
    tableBody: document.getElementById("table-body"),
    tableCount: document.getElementById("table-count")
  };

  // Inicializar contexto y filtros
  els.ensuResumen.textContent = data.contextoEnsu.resumen;

  Object.entries(data.categorias).forEach(([key, cat]) => {
    const opt = document.createElement("option");
    opt.value = key;
    opt.textContent = cat.label;
    els.categoryFilter.appendChild(opt);

    const legendItem = document.createElement("span");
    legendItem.className = "legend-item";
    legendItem.innerHTML = `<span class="legend-dot" style="background:${cat.color}"></span>${cat.label}`;
    els.mapLegend.appendChild(legendItem);
  });

  // Inicializar mapa Leaflet
  const map = L.map("map", {
    center: data.centroMapa,
    zoom: data.zoomInicial,
    scrollWheelZoom: true
  });

  const osmLayer = L.tileLayer(
    "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19
    }
  );

  osmLayer.addTo(map);
  const mapEl = document.getElementById("map");
  const markersLayer = L.layerGroup().addTo(map);
  const markerById = new Map();

  // Instancias de gráficas Chart.js
  let rankingChart = null;
  let categoriesChart = null;
  let radarChart = null;
  let hoursChart = null;

  Chart.defaults.color = "#cbd5e1";
  Chart.defaults.borderColor = "rgba(148, 163, 184, 0.15)";
  Chart.defaults.font.family = "'Inter', system-ui, sans-serif";

  function getFilteredColonias() {
    const term = state.search.trim().toLowerCase();
    return data.colonias.filter((col) => {
      const matchesSearch =
        !term ||
        col.nombre.toLowerCase().includes(term) ||
        col.sector.toLowerCase().includes(term) ||
        col.problematicaPrincipal.toLowerCase().includes(term);

      const matchesCat = state.category === "all" || col.categoria === state.category;
      const matchesRisk = state.risk === "all" || col.riesgoNivel === state.risk;
      return matchesSearch && matchesCat && matchesRisk;
    });
  }

  function getRiskClass(riesgoNivel) {
    if (riesgoNivel === "Alto") return "risk-alto";
    if (riesgoNivel === "Medio-Alto") return "risk-medio-alto";
    return "risk-medio";
  }

  function renderKPIs(filtered) {
    els.kpiTotal.textContent = filtered.length;

    if (filtered.length === 0) {
      els.kpiPromedio.textContent = "—";
      els.kpiAltos.textContent = "0";
      els.kpiTopCat.textContent = "Sin coincidencias";
      return;
    }

    const avg =
      filtered.reduce((acc, item) => acc + item.indiceRiesgo, 0) / filtered.length;
    els.kpiPromedio.textContent = avg.toFixed(1);

    const altos = filtered.filter((item) => item.riesgoNivel === "Alto").length;
    els.kpiAltos.textContent = altos;

    const counts = {};
    filtered.forEach((item) => {
      counts[item.categoria] = (counts[item.categoria] || 0) + 1;
    });
    const topCatKey = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
    els.kpiTopCat.textContent = data.categorias[topCatKey].label;
  }

  function renderMap(filtered) {
    markersLayer.clearLayers();
    markerById.clear();

    filtered.forEach((col) => {
      const catColor = data.categorias[col.categoria].color;
      const isSelected = col.id === state.selectedId;
      const radius = Math.max(8, col.indiceRiesgo / 5.5) + (isSelected ? 4 : 0);

      const marker = L.circleMarker([col.lat, col.lng], {
        radius,
        color: isSelected ? "#ffffff" : catColor,
        weight: isSelected ? 3 : 2,
        fillColor: catColor,
        fillOpacity: isSelected ? 0.92 : 0.72
      });

      marker.bindPopup(`
        <div class="popup-title">${col.nombre}</div>
        <div class="popup-meta">
          <strong>Sector:</strong> ${col.sector}<br/>
          <strong>Riesgo:</strong> ${col.riesgoNivel} (${col.indiceRiesgo}/100)<br/>
          <strong>Foco:</strong> ${col.problematicaPrincipal}
        </div>
      `);

      marker.on("click", () => {
        selectColonia(col.id, { panMap: false });
      });

      marker.addTo(markersLayer);
      markerById.set(col.id, marker);
    });
  }

  function renderDetailPanel() {
    const col = data.colonias.find((item) => item.id === state.selectedId);
    if (!col) {
      els.detailEmpty.classList.remove("hidden");
      els.detailContent.classList.add("hidden");
      return;
    }

    els.detailEmpty.classList.add("hidden");
    els.detailContent.classList.remove("hidden");

    els.detailSector.textContent = `Sector ${col.sector}`;
    els.detailNombre.textContent = col.nombre;
    els.detailRiskBadge.textContent = `Riesgo ${col.riesgoNivel}`;
    els.detailRiskBadge.className = `risk-badge ${getRiskClass(col.riesgoNivel)}`;
    els.detailScore.textContent = `${col.indiceRiesgo} / 100`;
    els.detailHorario.textContent = col.horarioCritico;
    els.detailCp.textContent = col.cp;
    els.detailProblematica.textContent = col.problematicaPrincipal;

    els.detailDelitos.innerHTML = "";
    col.delitosAsociados.forEach((delito) => {
      const span = document.createElement("span");
      span.className = "chip";
      span.textContent = delito;
      els.detailDelitos.appendChild(span);
    });

    els.detailAnalisis.textContent = col.analisis;
    els.detailCpted.textContent = col.recomendacionCpted;
    els.detailCoords.textContent = `Coord. aprox.: ${col.lat.toFixed(4)}° N, ${col.lng.toFixed(4)}° O`;
  }

  function renderTable(filtered) {
    const riskWeight = { Alto: 3, "Medio-Alto": 2, Medio: 1 };
    const sorted = [...filtered].sort((a, b) => {
      let valA = a[state.sortKey];
      let valB = b[state.sortKey];

      if (state.sortKey === "riesgoNivel") {
        valA = riskWeight[valA] || 0;
        valB = riskWeight[valB] || 0;
      }

      if (typeof valA === "string") {
        return state.sortAsc
          ? valA.localeCompare(valB, "es")
          : valB.localeCompare(valA, "es");
      }
      return state.sortAsc ? valA - valB : valB - valA;
    });

    els.tableCount.textContent = `${sorted.length} ${sorted.length === 1 ? "registro" : "registros"}`;
    els.tableBody.innerHTML = "";

    if (sorted.length === 0) {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td colspan="6" style="text-align:center;color:#94a3b8;">No hay colonias que coincidan con los filtros actuales.</td>`;
      els.tableBody.appendChild(tr);
      return;
    }

    sorted.forEach((col) => {
      const tr = document.createElement("tr");
      if (col.id === state.selectedId) tr.classList.add("row-selected");

      tr.innerHTML = `
        <td><strong>${col.nombre}</strong></td>
        <td>${col.sector}</td>
        <td>${col.problematicaPrincipal}</td>
        <td><span class="risk-badge ${getRiskClass(col.riesgoNivel)}">${col.riesgoNivel}</span></td>
        <td><span style="font-family:'JetBrains Mono',monospace;font-weight:600">${col.indiceRiesgo}</span></td>
        <td><button type="button" class="btn-table" data-id="${col.id}">Ubicar en mapa</button></td>
      `;

      tr.querySelector("button").addEventListener("click", () => {
        selectColonia(col.id, { panMap: true, scrollToMap: true });
      });

      els.tableBody.appendChild(tr);
    });
  }

  function renderRankingChart(filtered) {
    const sorted = [...filtered].sort((a, b) => b.indiceRiesgo - a.indiceRiesgo);
    const labels = sorted.map((c) => c.nombre.replace("Fracc. ", "").replace("Col. ", ""));
    const values = sorted.map((c) => c.indiceRiesgo);
    const colors = sorted.map((c) => data.categorias[c.categoria].color);

    if (rankingChart) rankingChart.destroy();
    rankingChart = new Chart(document.getElementById("chart-ranking"), {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: "Índice ponderado (didáctico)",
            data: values,
            backgroundColor: colors,
            borderRadius: 6
          }
        ]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        onClick: (_, elements) => {
          if (elements.length > 0) {
            const target = sorted[elements[0].index];
            if (target) selectColonia(target.id, { panMap: true });
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              afterLabel: (ctx) => {
                const col = sorted[ctx.dataIndex];
                return `Problemática: ${col.problematicaPrincipal}`;
              }
            }
          }
        },
        scales: {
          x: {
            min: 0,
            max: 100,
            title: { display: true, text: "Escala didáctica (0–100)" }
          }
        }
      }
    });
  }

  function renderCategoriesChart(filtered) {
    const counts = {};
    Object.keys(data.categorias).forEach((k) => {
      counts[k] = 0;
    });
    filtered.forEach((col) => {
      counts[col.categoria] = (counts[col.categoria] || 0) + 1;
    });

    const entries = Object.entries(counts).filter(([, count]) => count > 0);
    const labels = entries.map(([k]) => data.categorias[k].label);
    const values = entries.map(([, count]) => count);
    const colors = entries.map(([k]) => data.categorias[k].color);

    if (categoriesChart) categoriesChart.destroy();
    categoriesChart = new Chart(document.getElementById("chart-categorias"), {
      type: "doughnut",
      data: {
        labels,
        datasets: [
          {
            data: values,
            backgroundColor: colors,
            borderColor: "#162033",
            borderWidth: 2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "58%",
        plugins: {
          legend: {
            position: "bottom",
            labels: { boxWidth: 12, padding: 14 }
          }
        }
      }
    });
  }

  function renderRadarChart() {
    const selected = data.colonias.find((c) => c.id === state.selectedId) || data.colonias[0];
    els.radarSubtitle.textContent = `Comparativa: ${selected.nombre} vs. promedio de polígonos`;

    const keys = [
      "vulnerabilidadSocial",
      "deficitCpted",
      "incidenciaPatrimonial",
      "narcomenudeoAdicciones",
      "violenciaIntrafamiliar"
    ];
    const labels = [
      "Vulnerabilidad social",
      "Déficit CPTED",
      "Riesgo patrimonial",
      "Adicciones / narcomenudeo",
      "Violencia intrafamiliar"
    ];

    const avgValues = keys.map((k) => {
      const sum = data.colonias.reduce((acc, c) => acc + c.factoresCriminologicos[k], 0);
      return Math.round(sum / data.colonias.length);
    });
    const selectedValues = keys.map((k) => selected.factoresCriminologicos[k]);
    const selectedColor = data.categorias[selected.categoria].color;

    if (radarChart) radarChart.destroy();
    radarChart = new Chart(document.getElementById("chart-radar"), {
      type: "radar",
      data: {
        labels,
        datasets: [
          {
            label: selected.nombre,
            data: selectedValues,
            borderColor: selectedColor,
            backgroundColor: `${selectedColor}33`,
            pointBackgroundColor: selectedColor
          },
          {
            label: "Promedio de los 16 sectores",
            data: avgValues,
            borderColor: "#94a3b8",
            backgroundColor: "rgba(148, 163, 184, 0.15)",
            pointBackgroundColor: "#94a3b8"
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            min: 0,
            max: 100,
            ticks: { stepSize: 25, backdropColor: "transparent" },
            grid: { color: "rgba(148, 163, 184, 0.2)" },
            angleLines: { color: "rgba(148, 163, 184, 0.2)" }
          }
        },
        plugins: {
          legend: { position: "bottom" }
        }
      }
    });
  }

  function renderHoursChart() {
    if (hoursChart) hoursChart.destroy();
    hoursChart = new Chart(document.getElementById("chart-horarios"), {
      type: "line",
      data: {
        labels: data.tendenciaHoraria.etiquetas,
        datasets: [
          {
            label: "Delitos patrimoniales (casa / vehículo / comercio)",
            data: data.tendenciaHoraria.patrimonial,
            borderColor: "#f97316",
            backgroundColor: "rgba(249, 115, 22, 0.16)",
            fill: true,
            tension: 0.36
          },
          {
            label: "Violencia intrafamiliar, riñas y faltas nocturnas",
            data: data.tendenciaHoraria.violenciaRinas,
            borderColor: "#a855f7",
            backgroundColor: "rgba(168, 85, 247, 0.16)",
            fill: true,
            tension: 0.36
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            min: 0,
            max: 100,
            title: { display: true, text: "Intensidad relativa teórica" }
          }
        },
        plugins: {
          legend: { position: "bottom" }
        }
      }
    });
  }

  function selectColonia(id, options = {}) {
    state.selectedId = id;
    const filtered = getFilteredColonias();
    renderMap(filtered);
    renderDetailPanel();
    renderTable(filtered);
    renderRadarChart();

    const col = data.colonias.find((c) => c.id === id);
    if (col && options.panMap) {
      map.flyTo([col.lat, col.lng], 14, { duration: 0.65 });
      const marker = markerById.get(id);
      if (marker) marker.openPopup();
    }

    if (options.scrollToMap) {
      document.getElementById("mapa-seccion").scrollIntoView({ behavior: "smooth" });
    }
  }

  function updateAll() {
    const filtered = getFilteredColonias();
    if (filtered.length > 0 && !filtered.some((c) => c.id === state.selectedId)) {
      state.selectedId = filtered[0].id;
    }

    renderKPIs(filtered);
    renderMap(filtered);
    renderDetailPanel();
    renderTable(filtered);
    renderRankingChart(filtered);
    renderCategoriesChart(filtered);
    renderRadarChart();
  }

  // Eventos de filtros y botones
  els.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    updateAll();
  });

  els.categoryFilter.addEventListener("change", (e) => {
    state.category = e.target.value;
    updateAll();
  });

  els.riskFilter.addEventListener("change", (e) => {
    state.risk = e.target.value;
    updateAll();
  });

  els.btnReset.addEventListener("click", () => {
    state.search = "";
    state.category = "all";
    state.risk = "all";
    state.selectedId = data.colonias[0].id;
    els.searchInput.value = "";
    els.categoryFilter.value = "all";
    els.riskFilter.value = "all";
    map.flyTo(data.centroMapa, data.zoomInicial, { duration: 0.5 });
    updateAll();
  });

  els.btnMapTheme.addEventListener("click", () => {
    state.darkTiles = !state.darkTiles;
    mapEl.classList.toggle("map-dark", state.darkTiles);
  });

  els.btnMapCenter.addEventListener("click", () => {
    map.flyTo(data.centroMapa, data.zoomInicial, { duration: 0.6 });
  });

  els.btnPrint.addEventListener("click", () => {
    window.print();
  });

  document.querySelectorAll(".sort-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.sort;
      if (state.sortKey === key) {
        state.sortAsc = !state.sortAsc;
      } else {
        state.sortKey = key;
        state.sortAsc = key !== "indiceRiesgo" && key !== "riesgoNivel";
      }
      renderTable(getFilteredColonias());
    });
  });

  // Render inicial
  renderHoursChart();
  updateAll();
})();
