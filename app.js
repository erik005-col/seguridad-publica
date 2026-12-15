(() => {
  const data = window.OBSERVATORIO_DATA;
  if (!data) return;

  const CPTED_ITEMS = [
    {
      id: "alumbrado",
      title: "Alumbrado público deficiente o apagado",
      desc: "Zonas oscuras o luminarias cubiertas por ramas.",
      weight: 16,
      rec: "Instalar o rehabilitar luminarias LED peatonales y podar árboles que bloquean la luz."
    },
    {
      id: "baldios",
      title: "Lotes baldíos o maleza alta",
      desc: "Terrenos sin cerco o visibilidad obstruida desde la calle.",
      weight: 14,
      rec: "Limpieza periódica, cercado permeable y recuperación comunitaria de predios baldíos."
    },
    {
      id: "abandonadas",
      title: "Casas abandonadas o vandalizadas",
      desc: "Inmuebles deshabitados que sirven de refugio u ocultamiento.",
      weight: 15,
      rec: "Gestión municipal de tapiado seguro o rehabilitación habitacional para frenar deterioro."
    },
    {
      id: "puntos-ciegos",
      title: "Bardas altas o andadores estrechos",
      desc: "Poca vigilancia natural desde ventanas y fachadas.",
      weight: 12,
      rec: "Mejorar líneas de visión (ventanas/rejas abiertas) y señalizar rutas peatonales seguras."
    },
    {
      id: "flujo-nocturno",
      title: "Bajo flujo peatonal en la noche",
      desc: "Calles solas después de las 20:00 horas.",
      weight: 11,
      rec: "Activar usos mixtos vespertinos (comercio formal o actividades deportivas) y rondines."
    },
    {
      id: "sin-red-vecinal",
      title: "Sin red vecinal ni cámaras de vigilancia",
      desc: "Ausencia de comunicación entre vecinos o botones de alerta.",
      weight: 10,
      rec: "Conformar comités de vecinos vigilantes enlazados al 911 y cámaras comunitarias."
    },
    {
      id: "vias-escape",
      title: "Cercanía a vías rápidas de escape",
      desc: "Entronques a bulevares o salidas carreteras sin control.",
      weight: 10,
      rec: "Colocar arcos lectores o cámaras en entronques clave y mejorar la iluminación en esquinas."
    },
    {
      id: "consumo-publico",
      title: "Consumo de sustancias o riñas frecuentes",
      desc: "Conflictividad recurrente en parques o vía pública.",
      weight: 12,
      rec: "Combinar policía de proximidad con intervención preventiva y programas juveniles."
    }
  ];

  const state = {
    search: "",
    category: "all",
    risk: "all",
    selectedId: data.colonias[0].id,
    compareAId: data.colonias[0].id,
    compareBId: "las-fuentes",
    sortKey: "indiceRiesgo",
    sortAsc: false,
    darkTiles: false,
    heatmapMode: false,
    cptedChecked: new Set(["alumbrado", "baldios"])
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
    btnMapHeatmap: document.getElementById("btn-map-heatmap"),
    btnMapTheme: document.getElementById("btn-map-theme"),
    btnMapCenter: document.getElementById("btn-map-center"),
    btnMapAhome: document.getElementById("btn-map-ahome"),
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
    compareA: document.getElementById("compare-a"),
    compareB: document.getElementById("compare-b"),
    btnSwapCompare: document.getElementById("btn-swap-compare"),
    compareDelta: document.getElementById("compare-delta"),
    compareCardA: document.getElementById("compare-card-a"),
    compareCardB: document.getElementById("compare-card-b"),
    compareLabelA: document.getElementById("compare-label-a"),
    compareLabelB: document.getElementById("compare-label-b"),
    compareBars: document.getElementById("compare-bars"),
    compareSummary: document.getElementById("compare-summary"),
    radarSubtitle: document.getElementById("radar-subtitle"),
    cptedChecklist: document.getElementById("cpted-checklist"),
    btnCptedReset: document.getElementById("btn-cpted-reset"),
    cptedScoreLabel: document.getElementById("cpted-score-label"),
    cptedLevelBadge: document.getElementById("cpted-level-badge"),
    cptedMeterFill: document.getElementById("cpted-meter-fill"),
    cptedDiagnosis: document.getElementById("cpted-diagnosis"),
    cptedRecommendations: document.getElementById("cpted-recommendations"),
    tableBody: document.getElementById("table-body"),
    tableCount: document.getElementById("table-count"),
    btnExportCsv: document.getElementById("btn-export-csv")
  };

  els.ensuResumen.textContent = data.contextoEnsu.resumen;

  // Botón inicial "Todas (N)"
  const allTab = els.categoryTabs.querySelector('[data-category="all"]');
  if (allTab) allTab.textContent = `Todas (${data.colonias.length})`;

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

  // Poblar selectores del comparador
  data.colonias.forEach((col) => {
    const optA = document.createElement("option");
    optA.value = col.id;
    optA.textContent = `${col.nombre} (${col.sector})`;
    els.compareA.appendChild(optA);

    const optB = document.createElement("option");
    optB.value = col.id;
    optB.textContent = `${col.nombre} (${col.sector})`;
    els.compareB.appendChild(optB);
  });
  els.compareA.value = state.compareAId;
  els.compareB.value = state.compareBId;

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
  let heatLayer = null;

  let rankingChart = null;
  let categoriesChart = null;
  let radarChart = null;
  let hoursChart = null;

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

  function getSortedColonias(filtered) {
    const riskWeight = { Alto: 3, "Medio-Alto": 2, Medio: 1 };
    return [...filtered].sort((a, b) => {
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
    if (heatLayer) {
      map.removeLayer(heatLayer);
      heatLayer = null;
    }

    if (state.heatmapMode && typeof L.heatLayer === "function") {
      const heatPoints = filtered.map((col) => [col.lat, col.lng, col.indiceRiesgo / 100]);
      heatLayer = L.heatLayer(heatPoints, {
        radius: 34,
        blur: 24,
        maxZoom: 15,
        max: 1.0,
        gradient: {
          0.25: "#0369a1",
          0.5: "#eab308",
          0.75: "#ea580c",
          1.0: "#b91c1c"
        }
      }).addTo(map);
      return;
    }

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

  function renderCompareCard(container, col, tagLabel) {
    container.innerHTML = `
      <div class="dossier-head">
        <div>
          <span class="dossier-tag">${tagLabel} · ${col.sector}</span>
          <h3>${col.nombre}</h3>
        </div>
        <span class="risk-stamp ${getRiskClass(col.riesgoNivel)}">${col.riesgoNivel}</span>
      </div>
      <div class="compare-mini-grid">
        <div>
          <span>Índice didáctico</span>
          <strong>${col.indiceRiesgo} / 100</strong>
        </div>
        <div>
          <span>Franja crítica</span>
          <strong>${col.horarioCritico}</strong>
        </div>
      </div>
      <div class="dossier-section">
        <h4>Problemática principal</h4>
        <p>${col.problematicaPrincipal}</p>
      </div>
      <div class="dossier-section">
        <h4>Incidencias</h4>
        <div class="tag-row">
          ${col.delitosAsociados.map((d) => `<span class="chip">${d}</span>`).join("")}
        </div>
      </div>
      <div class="dossier-section dossier-cpted">
        <h4>Medida clave CPTED</h4>
        <p>${col.recomendacionCpted}</p>
      </div>
    `;
  }

  function renderComparator() {
    const colA = data.colonias.find((c) => c.id === state.compareAId) || data.colonias[0];
    const colB = data.colonias.find((c) => c.id === state.compareBId) || data.colonias[1];

    renderCompareCard(els.compareCardA, colA, "Sector A");
    renderCompareCard(els.compareCardB, colB, "Sector B");

    els.compareLabelA.textContent = colA.nombre.replace("Fracc. ", "").replace("Col. ", "");
    els.compareLabelB.textContent = colB.nombre.replace("Fracc. ", "").replace("Col. ", "");

    const diff = colA.indiceRiesgo - colB.indiceRiesgo;
    if (diff === 0) {
      els.compareDelta.textContent = "Mismo índice (0 pts)";
    } else if (diff > 0) {
      els.compareDelta.textContent = `A +${diff} pts sobre B`;
    } else {
      els.compareDelta.textContent = `B +${Math.abs(diff)} pts sobre A`;
    }

    const factorDefs = [
      ["vulnerabilidadSocial", "Vulnerabilidad social"],
      ["deficitCpted", "Déficit CPTED"],
      ["incidenciaPatrimonial", "Riesgo patrimonial"],
      ["narcomenudeoAdicciones", "Narcomenudeo / adicciones"],
      ["violenciaIntrafamiliar", "Violencia intrafamiliar"]
    ];

    els.compareBars.innerHTML = "";
    let maxGapLabel = "";
    let maxGap = -1;

    factorDefs.forEach(([key, label]) => {
      const valA = colA.factoresCriminologicos[key];
      const valB = colB.factoresCriminologicos[key];
      const gap = Math.abs(valA - valB);
      if (gap > maxGap) {
        maxGap = gap;
        maxGapLabel = `${label} (${gap} pts de diferencia)`;
      }

      const item = document.createElement("div");
      item.className = "compare-bar-item";
      item.innerHTML = `
        <div class="compare-bar-head">
          <span>${label}</span>
          <span>${valA} vs ${valB}</span>
        </div>
        <div class="compare-dual-tracks">
          <div class="dual-track"><div class="dual-fill-a" style="width:${valA}%"></div></div>
          <div class="dual-track"><div class="dual-fill-b" style="width:${valB}%"></div></div>
        </div>
      `;
      els.compareBars.appendChild(item);
    });

    const mayor =
      diff === 0
        ? "Ambos sectores presentan el mismo puntaje global"
        : diff > 0
          ? `${colA.nombre} registra ${diff} puntos más que ${colB.nombre}`
          : `${colB.nombre} registra ${Math.abs(diff)} puntos más que ${colA.nombre}`;

    els.compareSummary.textContent = `${mayor}. La brecha más marcada entre ambos polígonos aparece en ${maxGapLabel.toLowerCase()}.`;
  }

  function renderCptedChecklist() {
    els.cptedChecklist.innerHTML = "";
    let score = 0;
    const activeRecs = [];

    CPTED_ITEMS.forEach((item) => {
      const isChecked = state.cptedChecked.has(item.id);
      if (isChecked) {
        score += item.weight;
        activeRecs.push(item.rec);
      }

      const label = document.createElement("label");
      label.className = `cpted-option${isChecked ? " checked" : ""}`;
      label.innerHTML = `
        <input type="checkbox" ${isChecked ? "checked" : ""} data-cpted="${item.id}" />
        <div>
          <strong>${item.title}</strong>
          <span>${item.desc}</span>
        </div>
      `;

      label.querySelector("input").addEventListener("change", (e) => {
        if (e.target.checked) {
          state.cptedChecked.add(item.id);
        } else {
          state.cptedChecked.delete(item.id);
        }
        renderCptedChecklist();
      });

      els.cptedChecklist.appendChild(label);
    });

    els.cptedScoreLabel.textContent = `${score} / 100 puntos`;
    els.cptedMeterFill.style.width = `${score}%`;

    if (score >= 60) {
      els.cptedLevelBadge.textContent = "Riesgo Alto";
      els.cptedLevelBadge.className = "risk-stamp risk-alto";
      els.cptedMeterFill.style.backgroundColor = "#b91c1c";
      els.cptedDiagnosis.textContent =
        "El entorno presenta múltiples deficiencias físicas y de vigilancia natural que incrementan la oportunidad delictiva. Se recomienda intervención prioritaria.";
    } else if (score >= 30) {
      els.cptedLevelBadge.textContent = "Riesgo Moderado";
      els.cptedLevelBadge.className = "risk-stamp risk-medio-alto";
      els.cptedMeterFill.style.backgroundColor = "#c2410c";
      els.cptedDiagnosis.textContent =
        "Existen vulnerabilidades situacionales puntuales que pueden reducirse con mejoras de mantenimiento urbano y organización vecinal.";
    } else {
      els.cptedLevelBadge.textContent = "Riesgo Bajo";
      els.cptedLevelBadge.className = "risk-stamp risk-bajo";
      els.cptedMeterFill.style.backgroundColor = "#15803d";
      els.cptedDiagnosis.textContent =
        "La cuadra muestra condiciones físicas favorables y buena vigilancia natural. Conviene mantener los hábitos preventivos actuales.";
    }

    els.cptedRecommendations.innerHTML = "";
    if (activeRecs.length === 0) {
      const li = document.createElement("li");
      li.textContent = "No marcaste factores de riesgo; mantén el alumbrado y la comunicación vecinal activos.";
      els.cptedRecommendations.appendChild(li);
    } else {
      activeRecs.forEach((rec) => {
        const li = document.createElement("li");
        li.textContent = rec;
        els.cptedRecommendations.appendChild(li);
      });
    }
  }

  function renderTable(filtered) {
    const sorted = getSortedColonias(filtered);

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

  function exportFilteredToCsv() {
    const rows = getSortedColonias(getFilteredColonias());
    const headers = [
      "Colonia o Sindicatura",
      "Sector",
      "CP",
      "Categoria",
      "Nivel de Riesgo",
      "Indice Didactico (0-100)",
      "Problematica Principal",
      "Horario Critico",
      "Latitud",
      "Longitud"
    ];

    const escapeCsv = (value) => `"${String(value).replace(/"/g, '""')}"`;

    const lines = [
      headers.map(escapeCsv).join(","),
      ...rows.map((col) =>
        [
          col.nombre,
          col.sector,
          col.cp,
          data.categorias[col.categoria].label,
          col.riesgoNivel,
          col.indiceRiesgo,
          col.problematicaPrincipal,
          col.horarioCritico,
          col.lat,
          col.lng
        ]
          .map(escapeCsv)
          .join(",")
      )
    ];

    const csvContent = "\uFEFF" + lines.join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "seguridad-publica-los-mochis-ahome.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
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
    els.radarSubtitle.textContent = `${selected.nombre} frente al promedio de los ${data.colonias.length} sectores`;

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
            label: `Promedio (${data.colonias.length} zonas)`,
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

  els.btnMapHeatmap.addEventListener("click", () => {
    state.heatmapMode = !state.heatmapMode;
    els.btnMapHeatmap.classList.toggle("active-mode", state.heatmapMode);
    els.btnMapHeatmap.textContent = state.heatmapMode ? "Vista círculos" : "Mapa de calor";
    renderMap(getFilteredColonias());
  });

  els.btnMapTheme.addEventListener("click", () => {
    state.darkTiles = !state.darkTiles;
    mapEl.classList.toggle("map-dark", state.darkTiles);
    els.btnMapTheme.textContent = state.darkTiles ? "Modo claro" : "Modo nocturno";
  });

  els.btnMapCenter.addEventListener("click", () => {
    map.flyTo(data.centroMapa, data.zoomInicial, { duration: 0.6 });
  });

  els.btnMapAhome.addEventListener("click", () => {
    const filtered = getFilteredColonias();
    const list = filtered.length > 0 ? filtered : data.colonias;
    const bounds = L.latLngBounds(list.map((c) => [c.lat, c.lng]));
    map.fitBounds(bounds, { padding: [36, 36] });
  });

  els.compareA.addEventListener("change", (e) => {
    state.compareAId = e.target.value;
    renderComparator();
  });

  els.compareB.addEventListener("change", (e) => {
    state.compareBId = e.target.value;
    renderComparator();
  });

  els.btnSwapCompare.addEventListener("click", () => {
    const prevA = state.compareAId;
    state.compareAId = state.compareBId;
    state.compareBId = prevA;
    els.compareA.value = state.compareAId;
    els.compareB.value = state.compareBId;
    renderComparator();
  });

  els.btnCptedReset.addEventListener("click", () => {
    state.cptedChecked.clear();
    renderCptedChecklist();
  });

  els.btnExportCsv.addEventListener("click", exportFilteredToCsv);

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
  renderComparator();
  renderCptedChecklist();
  updateAll();
})();
