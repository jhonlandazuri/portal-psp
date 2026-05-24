/* ============================================================
   PORTAL PSP – SCRIPT.JS
   Politécnico Grancolombiano · John Landazuri · 2026
   ============================================================ */

'use strict';

/* ---- Datos iniciales (base de datos en memoria) ---------- */
let tiempos = [
    { fase:'ANÁLISIS', actividad:'Búsqueda de páginas similares', planteado:5, real:2, interrupcion:3, descInterrupcion:'Debatir opciones con compañeros, comer', desfase:-3, acumulado:3 },
    { fase:'ANÁLISIS', actividad:'Búsqueda de información para material multimedia del proyecto', planteado:6, real:3, interrupcion:3, descInterrupcion:'WhatsApp, revisar otras actividades, redes sociales', desfase:-3, acumulado:6 },
    { fase:'ANÁLISIS', actividad:'Socialización para elegir el lenguaje', planteado:4, real:3, interrupcion:1, descInterrupcion:'Ir al baño, comer', desfase:-1, acumulado:7 },
    { fase:'ANÁLISIS', actividad:'Desarrollo del plan de proyecto', planteado:30, real:22, interrupcion:8, descInterrupcion:'Dormir, comer, hacer deporte', desfase:-8, acumulado:15 },
    { fase:'ANÁLISIS', actividad:'Creación del equipo de desarrollo', planteado:28, real:15, interrupcion:13, descInterrupcion:'WhatsApp, comer, otras llamadas', desfase:-13, acumulado:28 },
    { fase:'ANÁLISIS', actividad:'Validación de los requisitos', planteado:10, real:9, interrupcion:1, descInterrupcion:'Ver redes sociales, ver tv', desfase:-1, acumulado:29 },
    { fase:'ANÁLISIS', actividad:'Estimación del esfuerzo y tiempo del proyecto', planteado:17, real:12, interrupcion:5, descInterrupcion:'Comer, socializar las etapas', desfase:-5, acumulado:34 },
];

let defectos = [
    { ref:'020', tipo:'Sintaxis', desc:'Hay errores de ortografía en los comentarios del código', archivo:'index.html, Líneas: 6,14,19,23 y 26', fase:'Construcción', estado:'Resuelto' },
    { ref:'040', tipo:'Asignación', desc:'En CSS se duplicó la clase .main-nav-link lo cual genera que el Botón de Navegación (Reserva) no tenga las propiedades deseadas', archivo:'style.css, Líneas: 47,48', fase:'Construcción', estado:'Resuelto' },
    { ref:'020', tipo:'Sintaxis', desc:'Error de sintaxis en la declaración <img> no se cerró la declaración', archivo:'index.html, Línea: 34', fase:'Construcción', estado:'Resuelto' },
    { ref:'040', tipo:'Asignación', desc:'En la fase de codificación, se encontró que el nombre de una clase CSS en el archivo HTML estaba mal escrito', archivo:'index.html, Línea: 55', fase:'Construcción', estado:'Abierto' },
    { ref:'040', tipo:'Asignación', desc:'Se descubrieron errores en la asignación de etiquetas HTML; se estaba usando un div cuando se necesitaba un img', archivo:'index.html, Línea: 74', fase:'Construcción', estado:'Abierto' },
    { ref:'070', tipo:'Datos', desc:'El campo documento no está validado para que sea un número de documento colombiano válido (mínimo 6, máximo 10 dígitos)', archivo:'index.html, Línea: 98', fase:'Diseño', estado:'Abierto' },
];

/* ---- Datos estáticos para charts del dashboard ----------- */
const DATA_CHARTS = {
    fases:    ['Análisis', 'Diseño', 'Construcción', 'Pruebas', 'Documentación'],
    tiempos:  [100, 70, 60, 17, 0],
    defPie:   { labels:['Sintaxis (020)','Asignación (040)','Datos (070)'], values:[2,3,1], colors:['#1565C0','#C62828','#2E7D32'] },
    cmpPlan:  [5, 6, 4, 30, 28, 10, 17],
    cmpReal:  [2, 3, 3, 22, 15,  9, 12],
    cmpActs:  ['Búsqueda\npáginas','Búsqueda\ninfo','Socialización','Plan\nproyecto','Equipo\ndesarrollo','Validación\nrequisitos','Estimación\nesfuerzo'],
    locTech:  { labels:['HTML','CSS','JavaScript'], values:[450, 262, 145], colors:['#E65100','#1565C0','#2E7D32'] },
};

/* ---- Plan Gantt ------------------------------------------ */
const GANTT = [
    { group: 'PLANIFICACIÓN' },
    { task:'Reunión de inicio del proyecto – definir objetivos',   asign:'J. Landazuri', prog:100, weeks:[1,0,0,0,0,0,0,0], color:'#1565C0' },
    { task:'Documentar objetivos y alinear con visión del negocio',asign:'J. Landazuri', prog:100, weeks:[1,0,0,0,0,0,0,0], color:'#1565C0' },
    { task:'Selección del lenguaje y stack tecnológico',            asign:'J. Landazuri', prog:100, weeks:[1,0,0,0,0,0,0,0], color:'#1565C0' },
    { group: 'ANÁLISIS' },
    { task:'Levantamiento de requisitos funcionales',               asign:'J. Landazuri', prog:100, weeks:[1,1,0,0,0,0,0,0], color:'#2E7D32' },
    { task:'Investigación de portales similares (benchmarking)',    asign:'J. Landazuri', prog:100, weeks:[0,1,0,0,0,0,0,0], color:'#2E7D32' },
    { task:'Estimación del esfuerzo total del proyecto',            asign:'J. Landazuri', prog:100, weeks:[0,1,0,0,0,0,0,0], color:'#2E7D32' },
    { group: 'DISEÑO' },
    { task:'Diseño de mockups de interfaz de usuario',              asign:'J. Landazuri', prog:100, weeks:[0,1,1,0,0,0,0,0], color:'#E65100' },
    { task:'Definición de estructura HTML y componentes CSS',       asign:'J. Landazuri', prog:100, weeks:[0,0,1,0,0,0,0,0], color:'#E65100' },
    { group: 'CONSTRUCCIÓN' },
    { task:'Desarrollo de estructura HTML5 semántica',              asign:'J. Landazuri', prog: 80, weeks:[0,0,1,1,0,0,0,0], color:'#6A1B9A' },
    { task:'Implementación de estilos CSS3 y diseño responsivo',    asign:'J. Landazuri', prog: 80, weeks:[0,0,1,1,0,0,0,0], color:'#6A1B9A' },
    { task:'Implementación JavaScript (formularios, CRUD, charts)', asign:'J. Landazuri', prog: 60, weeks:[0,0,0,1,1,0,0,0], color:'#6A1B9A' },
    { task:'Integración Chart.js y generación de gráficos',         asign:'J. Landazuri', prog: 60, weeks:[0,0,0,1,1,0,0,0], color:'#6A1B9A' },
    { group: 'PRUEBAS' },
    { task:'Pruebas de funcionalidad y diseño responsivo',          asign:'J. Landazuri', prog:  0, weeks:[0,0,0,0,1,1,0,0], color:'#C62828' },
    { task:'Registro de defectos (estándar PSP)',                   asign:'J. Landazuri', prog:  0, weeks:[0,0,0,0,0,1,0,0], color:'#C62828' },
    { group: 'CORRECCIÓN' },
    { task:'Resolución de defectos identificados',                  asign:'J. Landazuri', prog:  0, weeks:[0,0,0,0,0,1,1,0], color:'#00838F' },
    { task:'Optimización y revisión final del código',              asign:'J. Landazuri', prog:  0, weeks:[0,0,0,0,0,0,1,0], color:'#00838F' },
    { group: 'DOCUMENTACIÓN Y CIERRE' },
    { task:'Redacción de conclusiones y trabajo futuro',            asign:'J. Landazuri', prog:  0, weeks:[0,0,0,0,0,0,1,1], color:'#558B2F' },
    { task:'Empaquetado del proyecto y entrega final',              asign:'J. Landazuri', prog:  0, weeks:[0,0,0,0,0,0,0,1], color:'#558B2F' },
];

/* ===========================================================
   NAVIGATION
   =========================================================== */
function initNav() {
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const target = link.dataset.target;
            showSection(target);
            // close mobile menu
            document.getElementById('mainNav').classList.remove('open');
            document.getElementById('hamburger').textContent = '☰';
        });
    });
    document.getElementById('hamburger').addEventListener('click', () => {
        const nav = document.getElementById('mainNav');
        const open = nav.classList.toggle('open');
        document.getElementById('hamburger').textContent = open ? '✕' : '☰';
    });
}

function showSection(id) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    const sec = document.getElementById(id);
    if (sec) sec.classList.add('active');
    const link = document.querySelector(`.nav-link[data-target="${id}"]`);
    if (link) link.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ===========================================================
   CHARTS (Chart.js)
   =========================================================== */
function initCharts() {
    // 1. Tiempo por Fase – Bar
    new Chart(document.getElementById('chartTiempos'), {
        type: 'bar',
        data: {
            labels: DATA_CHARTS.fases,
            datasets: [{
                label: 'Tiempo Real (min)',
                data: DATA_CHARTS.tiempos,
                backgroundColor: ['#1565C0','#E65100','#6A1B9A','#C62828','#558B2F'],
                borderRadius: 6,
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true, ticks: { font: { size: 11 } } }, x: { ticks: { font: { size: 11 } } } }
        }
    });

    // 2. Defectos por tipo – Doughnut
    new Chart(document.getElementById('chartDefectos'), {
        type: 'doughnut',
        data: {
            labels: DATA_CHARTS.defPie.labels,
            datasets: [{
                data: DATA_CHARTS.defPie.values,
                backgroundColor: DATA_CHARTS.defPie.colors,
                hoverOffset: 8,
                borderWidth: 2,
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: true,
            plugins: { legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 12 } } }
        }
    });

    // 3. Planteado vs Real – Bar grouped
    new Chart(document.getElementById('chartComparacion'), {
        type: 'bar',
        data: {
            labels: DATA_CHARTS.cmpActs,
            datasets: [
                { label: 'Planteado', data: DATA_CHARTS.cmpPlan, backgroundColor: '#1E88E5', borderRadius: 4 },
                { label: 'Real',      data: DATA_CHARTS.cmpReal, backgroundColor: '#C62828', borderRadius: 4 },
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: true,
            plugins: { legend: { position: 'top', labels: { font: { size: 11 } } } },
            scales: { y: { beginAtZero: true, ticks: { font: { size: 11 } } }, x: { ticks: { font: { size: 10 }, maxRotation: 0 } } }
        }
    });

    // 4. Tamaño por tecnología – Pie
    new Chart(document.getElementById('chartTamano'), {
        type: 'pie',
        data: {
            labels: DATA_CHARTS.locTech.labels,
            datasets: [{
                data: DATA_CHARTS.locTech.values,
                backgroundColor: DATA_CHARTS.locTech.colors,
                hoverOffset: 8,
                borderWidth: 2,
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: true,
            plugins: { legend: { position: 'bottom', labels: { font: { size: 12 }, padding: 12 } } }
        }
    });
}

/* ===========================================================
   TIEMPOS – CRUD
   =========================================================== */
function renderTiempos() {
    const tbody = document.getElementById('bodyTiempos');
    tbody.innerHTML = '';
    let totPlan = 0, totReal = 0, totInt = 0, totDesfase = 0, acumulado = 0;

    tiempos.forEach((t, i) => {
        const desfase = t.real - t.planteado;
        acumulado += t.interrupcion;
        totPlan += t.planteado;
        totReal += t.real;
        totInt  += t.interrupcion;
        totDesfase += desfase;

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${t.fase}</td>
            <td>${t.actividad}</td>
            <td>${t.planteado}</td>
            <td>${t.real}</td>
            <td>${t.interrupcion}</td>
            <td>${t.descInterrupcion || '—'}</td>
            <td class="${desfase < 0 ? 'neg' : desfase > 0 ? 'pos' : ''}">${desfase > 0 ? '+' : ''}${desfase}</td>
            <td>${acumulado}</td>
            <td><button class="btn btn-sm btn-delete" onclick="deleteTiempo(${i})">Eliminar</button></td>
        `;
        tbody.appendChild(tr);
    });

    document.getElementById('totPlanteado').textContent  = totPlan;
    document.getElementById('totReal').textContent        = totReal;
    document.getElementById('totInterrupcion').textContent= totInt;
    document.getElementById('totDesfase').textContent     = (totDesfase > 0 ? '+' : '') + totDesfase;
    document.getElementById('totAcumulado').textContent   = acumulado;
    document.getElementById('statTiempo').textContent     = totReal + ' min';
}

function deleteTiempo(i) {
    if (!confirm('¿Eliminar este registro de tiempo?')) return;
    tiempos.splice(i, 1);
    renderTiempos();
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formTiempo');
    form.addEventListener('submit', e => {
        e.preventDefault();
        const fase      = v('tFase');
        const actividad = v('tActividad');
        const planteado = parseInt(v('tPlanteado'));
        const real      = parseInt(v('tReal'));
        const inter     = parseInt(v('tInterrupcion')) || 0;
        const descInt   = v('tDescInterrupcion');

        let ok = true;
        if (!fase)       { setErr('errTFase',     'Seleccione una fase.');          ok = false; }
        if (!actividad || actividad.length < 5)
                         { setErr('errTActividad', 'Mínimo 5 caracteres.');         ok = false; }
        if (!planteado || planteado < 1)
                         { setErr('errTPlanteado', 'Ingrese un valor mayor a 0.');  ok = false; }
        if (!real || real < 1)
                         { setErr('errTReal',      'Ingrese un valor mayor a 0.');  ok = false; }
        if (!ok) return;

        clearErrs(['errTFase','errTActividad','errTPlanteado','errTReal']);
        tiempos.push({ fase, actividad, planteado, real, interrupcion: inter, descInterrupcion: descInt });
        renderTiempos();
        form.reset();
        flash('msgTiempo', '✓ Registro agregado correctamente.', 'ok');
    });
});

/* ===========================================================
   DEFECTOS – CRUD
   =========================================================== */
function renderDefectos() {
    const tbody = document.getElementById('bodyDefectos');
    tbody.innerHTML = '';
    defectos.forEach((d, i) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${d.ref}</td>
            <td>${d.tipo}</td>
            <td>${d.desc}</td>
            <td><small>${d.archivo || '—'}</small></td>
            <td>${d.fase}</td>
            <td><span class="badge ${d.estado === 'Resuelto' ? 'badge-resolved' : 'badge-open'}">${d.estado}</span></td>
            <td style="white-space:nowrap">
                ${d.estado !== 'Resuelto' ? `<button class="btn btn-sm btn-resolve" onclick="resolveDefecto(${i})">Resolver</button> ` : ''}
                <button class="btn btn-sm btn-delete" onclick="deleteDefecto(${i})">Eliminar</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    renderConsolidado();
    document.getElementById('statDefectos').textContent = defectos.length;
}

function resolveDefecto(i) {
    defectos[i].estado = 'Resuelto';
    renderDefectos();
}

function deleteDefecto(i) {
    if (!confirm('¿Eliminar este defecto?')) return;
    defectos.splice(i, 1);
    renderDefectos();
}

function renderConsolidado() {
    const map = {};
    defectos.forEach(d => {
        if (!map[d.tipo]) map[d.tipo] = { construccion:0, diseno:0 };
        if (d.fase === 'Construcción') map[d.tipo].construccion++;
        else if (d.fase === 'Diseño')  map[d.tipo].diseno++;
    });
    const tbody = document.getElementById('bodyConsolidado');
    tbody.innerHTML = '';
    let tc = 0, td = 0;
    Object.entries(map).forEach(([tipo, vals]) => {
        tc += vals.construccion; td += vals.diseno;
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${tipo}</td><td>${vals.construccion || ''}</td><td>${vals.diseno || ''}</td><td>${vals.construccion + vals.diseno}</td>`;
        tbody.appendChild(tr);
    });
    document.getElementById('consConstruccion').textContent = tc;
    document.getElementById('consDiseño').textContent       = td;
    document.getElementById('consTotal').textContent        = tc + td;
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formDefecto');
    form.addEventListener('submit', e => {
        e.preventDefault();
        const refVal = v('dRef');
        const desc   = v('dDesc');
        const arch   = v('dArchivo');
        const fase   = v('dFase');

        let ok = true;
        if (!refVal) { setErr('errDRef',  'Seleccione un tipo de defecto.'); ok = false; }
        if (!desc || desc.length < 10) { setErr('errDDesc', 'Mínimo 10 caracteres.'); ok = false; }
        if (!fase)  { setErr('errDFase', 'Seleccione la fase.');              ok = false; }
        if (!ok) return;

        clearErrs(['errDRef','errDDesc','errDFase']);
        const [ref, tipo] = refVal.split('|');
        defectos.push({ ref, tipo, desc, archivo: arch, fase, estado: 'Abierto' });
        renderDefectos();
        form.reset();
        flash('msgDefecto', '✓ Defecto registrado correctamente.', 'ok');
    });
});

/* ===========================================================
   GANTT TABLE
   =========================================================== */
function renderGantt() {
    const tbody = document.getElementById('ganttBody');
    tbody.innerHTML = '';

    GANTT.forEach(row => {
        const tr = document.createElement('tr');
        if (row.group !== undefined) {
            tr.innerHTML = `<td colspan="11" class="gantt-group">&#9654; ${row.group}</td>`;
        } else {
            const progColor = row.prog === 100 ? '#2E7D32' : row.prog >= 50 ? '#F9A825' : '#1565C0';
            let cells = `
                <td class="gantt-task">${row.task}</td>
                <td style="text-align:center;font-size:.78rem">${row.asign}</td>
                <td style="text-align:center">
                    <span style="font-size:.78rem;font-weight:600;color:${progColor}">${row.prog}%</span>
                </td>
            `;
            row.weeks.forEach(active => {
                cells += active
                    ? `<td><div class="gantt-cell" style="background:${row.color}">&nbsp;</div></td>`
                    : `<td><div class="gantt-cell gantt-empty"></div></td>`;
            });
            tr.innerHTML = cells;
        }
        tbody.appendChild(tr);
    });
}

/* ===========================================================
   UTILITIES
   =========================================================== */
function v(id) { return document.getElementById(id)?.value?.trim() || ''; }

function setErr(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
}

function clearErrs(ids) {
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = '';
    });
}

function flash(id, msg, type) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg;
    el.className = 'form-msg ' + type;
    setTimeout(() => { el.textContent = ''; el.className = 'form-msg'; }, 3500);
}

/* ---- CSS helper for desfase coloring -------------------- */
(function addDesfaseStyle() {
    const style = document.createElement('style');
    style.textContent = `
        td.neg { color: #C62828; font-weight: 600; }
        td.pos { color: #2E7D32; font-weight: 600; }
    `;
    document.head.appendChild(style);
})();

/* ===========================================================
   INIT
   =========================================================== */
document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initCharts();
    renderTiempos();
    renderDefectos();
    renderGantt();
});
