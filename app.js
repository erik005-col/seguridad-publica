(() => {
  const data = window.OBSERVATORIO_DATA;
  if (!data) return;

  const state = {
    search: "",
    category: "all",
    risk: "all",
    selectedId: data.colonias[0].id,
    sortKey: "indiceRiesgo",
    sortAsc: false,
    darkTiles: false
  };

  const els = {
    ensuResumen: document.getElementById("ensu-resumen"),
    kpiTotal: document.getElementById("kpi-total"),
    kpiPromedio: document.getElementById("kpi-promedio"),
    kpiAltos: document.getElementById("kpi-altos"),
    kpiTopCat: document.getElementById("kpi-top-cat"),
    categoryTabs: document.getElementById("category-tabs"),
    searchInput: document.getElementById("search-input"),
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
    detailFactors: document.getElementById("detail-factors"),
    detailAnalisis: document.getElementById("detail-analisis"),
    detailCpted: document.getElementById("detail-cpted"),
    detailCoords: document.getElementById("detail-coords"),
    radarSubtitle: document.getElementById("radar-subtitle"),
    tableBody: document.getElementById("table-body"),
    tableCount: document.getElementById("table-count")
  };

  els.ensuResumen.textContent = data.contextoEnsu.resumen;

  // Poblar pestañas de categoría y simbología
  Object.entries(data.categorias).forEach(([key, cat]) => {
    const count = data.colonias.filter((c) => c.categoria === key).length;
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "tab-btn";
    tab.dataset.category = key;
    tab.textContent = `${cat.label} (${count})`;
    els.categoryTabs.appendChild(tab);

    const legendItem = document.createElement("span");
    legendItem.className = "legend-item";
    legendItem.innerHTML = `<span class="legend-dot" style="background:${cat.color}"></span>${cat.label}`;
    els.mapLegend.appendChild(legendItem);
  });

  // Inicializar mapa OpenStreetMap
  const map = L.map("map", {
    center: data.centroMapa,
    zoom: data.zoomInicial,
    scrollWheelZoom: true
  });

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19
  }).addTo(map);

  const mapEl = document.getElementById("map");
  const markersLayer = L.layerGroup().addTo(map);
  const markerById = new Map();

  let rankingChart = null;
  let categoriesChart = null;
  let radarChart = null;
  let hoursChart = null;

  // Estética editorial para Chart.js
  Chart.defaults.color = "#57534e";
  Chart.defaults.borderColor = "#e5e0d5";
  Chart.defaults.font.family = "'Plus Jakarta Sans', system-ui, sans-serif";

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

    const avg = filtered.reduce((acc, item) => acc + item.indiceRiesgo, 0) / filtered.length;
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
      const radius = Math.max(8, col.indiceRiesgo / 5.8) + (isSelected ? 4 : 0);

      const marker = L.circleMarker([col.lat, col.lng], {
        radius,
        color: isSelected ? "#161615" : catColor,
        weight: isSelected ? 3 : 1.75,
        fillColor: catColor,
        fillOpacity: isSelected ? 0.95 : 0.72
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
    els.detailRiskBadge.className = `risk-stamp ${getRiskClass(col.riesgoNivel)}`;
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

    const factorList = [
      ["Vulnerabilidad social", col.factoresCriminologicos.vulnerabilidadSocial],
      ["Déficit CPTED", col.factoresCriminologicos.deficitCpted],
      ["Riesgo patrimonial", col.factoresCriminologicos.incidenciaPatrimonial],
      ["Narcomenudeo / adicc.", col.factoresCriminologicos.narcomenudeoAdicciones],
      ["Violencia intrafamiliar", col.factoresCriminologicos.violenciaIntrafamiliar]
    ];
    const barColor = data.categorias[col.categoria].color;

    els.detailFactors.innerHTML = "";
    factorList.forEach(([label, val]) => {
      const row = document.createElement("div");
      row.className = "factor-row";
      row.innerHTML = `
        <span>${label}</span>
        <div class="factor-track"><div class="factor-fill" style="width:${val}%;background:${barColor}"></div></div>
        <span class="factor-val">${val}</span>
      `;
      els.detailFactors.appendChild(row);
    });

    els.detailAnalisis.textContent = col.analisis;
    els.detailCpted.textContent = col.recomendacionCpted;
    els.detailCoords.textContent = `Referencia cartográfica: ${col.lat.toFixed(4)}° N, ${col.lng.toFixed(4)}° O`;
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
        return state.sortAsc ? valA.localeCompare(valB, "es") : valB.localeCompare(valA, "es");
      }
      return state.sortAsc ? valA - valB : valB - valA;
    });

    els.tableCount.textContent = `${sorted.length} ${sorted.length === 1 ? "registro" : "registros"}`;
    els.tableBody.innerHTML = "";

    if (sorted.length === 0) {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td colspan="6" style="text-align:center;color:#57534e;">Sin colonias coincidentes con el filtro actual.</td>`;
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
        <td><span class="risk-stamp ${getRiskClass(col.riesgoNivel)}">${col.riesgoNivel}</span></td>
        <td><span style="font-family:'IBM Plex Mono',monospace;font-weight:600">${col.indiceRiesgo}</span></td>
        <td><button type="button" class="btn-table" data-id="${col.id}">Ubicar</button></td>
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
            label: "Índice ponderado",
            data: values,
            backgroundColor: colors,
            borderRadius: 2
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
              afterLabel: (ctx) => sorted[ctx.dataIndex].problematicaPrincipal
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
            borderColor: "#fbfaf7",
            borderWidth: 2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "56%",
        plugins: {
          legend: {
            position: "bottom",
            labels: { boxWidth: 11, padding: 12 }
          }
        }
      }
    });
  }

  function renderRadarChart() {
    const selected = data.colonias.find((c) => c.id === state.selectedId) || data.colonias[0];
    els.radarSubtitle.textContent = `${selected.nombre} frente al promedio de los 16 sectores`;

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
      "Narcomenudeo / adicc.",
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
            backgroundColor: `${selectedColor}26`,
            pointBackgroundColor: selectedColor
          },
          {
            label: "Promedio ciudad (16 zonas)",
            data: avgValues,
            borderColor: "#57534e",
            backgroundColor: "rgba(87, 83, 78, 0.12)",
            pointBackgroundColor: "#57534e"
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
            ticks: { stepSize: 25, backdropColor: "transparent" }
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
            borderColor: "#c2410c",
            backgroundColor: "rgba(194, 65, 12, 0.12)",
            fill: true,
            tension: 0.34
          },
          {
            label: "Violencia intrafamiliar, riñas y faltas nocturnas",
            data: data.tendenciaHoraria.violenciaRinas,
            borderColor: "#6d28d9",
            backgroundColor: "rgba(109, 40, 217, 0.12)",
            fill: true,
            tension: 0.34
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

  function syncTabButtons() {
    els.categoryTabs.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.category === state.category);
    });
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

  // Eventos
  els.categoryTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    state.category = btn.dataset.category;
    syncTabButtons();
    updateAll();
  });

  els.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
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
    els.riskFilter.value = "all";
    syncTabButtons();
    map.flyTo(data.centroMapa, data.zoomInicial, { duration: 0.5 });
    updateAll();
  });

  els.btnMapTheme.addEventListener("click", () => {
    state.darkTiles = !state.darkTiles;
    mapEl.classList.toggle("map-dark", state.darkTiles);
    els.btnMapTheme.textContent = state.darkTiles ? "Modo claro" : "Modo nocturno";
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

  renderHoursChart();
  updateAll();
})();
