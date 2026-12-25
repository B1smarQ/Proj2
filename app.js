import { DEFAULT_FACTORS, DEFAULT_INITIAL, DEFAULT_DT, DEFAULT_DURATION, FACTORS, VARIABLE_GROUPS, VARIABLE_INFO, VARIABLES, simulate } from './model.js';

const initialFields = document.querySelector('#initialFields');
const factorFields = document.querySelector('#factorFields');
const durationInput = document.querySelector('#duration');
const dtInput = document.querySelector('#dt');
const status = document.querySelector('#status');
const chart = document.querySelector('#chart');
const radarChart = document.querySelector('#radarChart');
const legend = document.querySelector('#legend');
const table = document.querySelector('#resultsTable');
const stepsInfo = document.querySelector('#stepsInfo');
const csvButton = document.querySelector('#csvButton');

let lastResult = null;

const colors = ['#0d6e63', '#276ef1', '#8b5cf6', '#d97706', '#dc2626', '#0891b2', '#4f46e5', '#16a34a', '#be123c', '#7c3aed', '#0f766e', '#ca8a04', '#475569', '#9333ea'];
const SHORT_LABELS = [
  'погибшие люди',
  'поражающее воздействие',
  'зона ЧС',
  'утрата имущества',
  'коммерческий ущерб',
  'загрязнённый грунт',
  'земли вне оборота',
  'плодородие земель',
  'аварийный период',
  'восстановление',
  'сельхозживотные',
  'погибший урожай',
  'лесные массивы',
  'административный ущерб',
];
const fmt = value => Number.isFinite(value) ? value.toExponential(4) : '—';

function makeInput(id, label, value, step = 'any', min = '0.0000000001') {
  const wrapper = document.createElement('label');
  wrapper.textContent = label;
  const input = document.createElement('input');
  input.id = id;
  input.type = 'number';
  input.step = step;
  input.min = min;
  input.value = value;
  wrapper.append(input);
  return wrapper;
}

VARIABLE_GROUPS.forEach(group => {
  const section = document.createElement('section');
  section.className = 'variable-group';
  const heading = document.createElement('h3');
  heading.textContent = group;
  section.append(heading);
  const grid = document.createElement('div');
  grid.className = 'control-grid two-columns';
  VARIABLE_INFO.forEach((item, i) => {
    if (item.group === group) grid.append(makeInput(`${item.id.toLowerCase()}`, `${item.id}: ${item.label}`, DEFAULT_INITIAL[i]));
  });
  section.append(grid);
  initialFields.append(section);
});
FACTORS.forEach(({ key, label }) => factorFields.append(makeInput(`factor-${key}`, label, DEFAULT_FACTORS[key], 'any', '0')));

function readNumber(id, message, allowZero = false) {
  const input = document.querySelector(`#${id}`);
  const value = Number(input.value);
  if (!Number.isFinite(value) || (allowZero ? value < 0 : value <= 0)) throw new Error(message);
  return value;
}

function readForm() {
  return {
    initial: DEFAULT_INITIAL.map((_, i) => readNumber(`z${i + 1}`, `Введите положительное значение для Z${i + 1}.`)),
    duration: readNumber('duration', 'Длительность должна быть больше нуля.'),
    dt: readNumber('dt', 'Шаг расчёта должен быть больше нуля.'),
    factors: Object.fromEntries(FACTORS.map(({ key }) => [key, readNumber(`factor-${key}`, `Введите коэффициент ${key}.`, true)])),
  };
}

function setStatus(text, kind = '') {
  status.textContent = text;
  status.className = `status ${kind}`;
}

function normalizeValue(value, index, minima, maxima) {
  const range = maxima[index] - minima[index];
  return range > 1e-12 ? (value - minima[index]) / range : 0.5;
}

function getSeriesBounds(rows) {
  return {
    minima: VARIABLE_INFO.map((_, i) => Math.min(...rows.map(row => row.z[i]))),
    maxima: VARIABLE_INFO.map((_, i) => Math.max(...rows.map(row => row.z[i]))),
  };
}

function svgChart(rows) {
  if (!rows.length) return '<p class="muted">Нет данных для отображения.</p>';
  const width = 1060;
  const height = 420;
  const pad = { left: 70, right: 230, top: 20, bottom: 38 };
  const { minima, maxima } = getSeriesBounds(rows);
  const normalizedRows = rows.map(row => ({
    t: row.t,
    z: row.z.map((value, i) => normalizeValue(value, i, minima, maxima)),
  }));
  const min = 0;
  const max = 1;
  const range = Math.max(max - min, 1e-12);
  const x = t => pad.left + (t / rows.at(-1).t) * (width - pad.left - pad.right);
  const y = value => height - pad.bottom - ((value - min) / range) * (height - pad.top - pad.bottom);
  const paths = VARIABLES.map((_, i) => normalizedRows.map((row, index) => `${index ? 'L' : 'M'} ${x(row.t).toFixed(2)} ${y(row.z[i]).toFixed(2)}`).join(' '));
  const grid = [0, .25, .5, .75, 1].map(fraction => {
    const yy = pad.top + fraction * (height - pad.top - pad.bottom);
    const value = max - fraction * range;
    return `<line x1="${pad.left}" y1="${yy}" x2="${width - pad.right}" y2="${yy}" stroke="#e7ebef"/><text x="${pad.left - 10}" y="${yy + 4}" text-anchor="end" fill="#65717d" font-size="11">${fmt(value)}</text>`;
  }).join('');
  const labelItems = normalizedRows.at(-1).z.map((value, i) => ({ index: i, y: y(value), labelY: y(value) })).sort((a, b) => a.y - b.y);
  const labelGap = 18;
  labelItems.forEach((item, index) => {
    item.labelY = Math.max(item.y, index === 0 ? pad.top : labelItems[index - 1].labelY + labelGap);
  });
  const bottomLimit = height - pad.bottom;
  const overflow = labelItems.at(-1).labelY - bottomLimit;
  if (overflow > 0) labelItems.forEach(item => { item.labelY -= overflow; });
  const labelTopOverflow = pad.top - labelItems[0].labelY;
  if (labelTopOverflow > 0) labelItems.forEach(item => { item.labelY += labelTopOverflow; });
  const labelX = width - pad.right + 12;
  const labels = labelItems.map(item => {
    const label = VARIABLE_INFO[item.index];
    const lineY = y(normalizedRows.at(-1).z[item.index]);
    return `<line x1="${width - pad.right}" y1="${lineY.toFixed(2)}" x2="${labelX - 5}" y2="${item.labelY.toFixed(2)}" stroke="${colors[item.index]}" stroke-width="1.2"/><text x="${labelX}" y="${(item.labelY + 3.5).toFixed(2)}" fill="${colors[item.index]}" font-size="10.5">${label.id} — ${SHORT_LABELS[item.index]}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Нормированный график четырнадцати переменных"><rect width="100%" height="100%" fill="#fcfdfe"/>${grid}<line x1="${pad.left}" y1="${height - pad.bottom}" x2="${width - pad.right}" y2="${height - pad.bottom}" stroke="#aab5bf"/><line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${height - pad.bottom}" stroke="#aab5bf"/>${paths.map((path, i) => `<path d="${path}" fill="none" stroke="${colors[i]}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`).join('')}${labels}<text x="${(pad.left + width - pad.right) / 2}" y="${height - 8}" text-anchor="middle" fill="#65717d" font-size="11">t</text><text x="14" y="${height / 2}" text-anchor="middle" transform="rotate(-90 14 ${height / 2})" fill="#65717d" font-size="11">нормированный масштаб</text></svg>`;
}

function svgRadar(result) {
  const width = 860;
  const height = 620;
  const centerX = 370;
  const centerY = 305;
  const radius = 205;
  const count = VARIABLE_INFO.length;
  const angleFor = index => -Math.PI / 2 + (index * Math.PI * 2) / count;
  const pointFor = (index, value) => {
    const angle = angleFor(index);
    return { x: centerX + Math.cos(angle) * radius * value, y: centerY + Math.sin(angle) * radius * value };
  };
  const polygonPoints = level => VARIABLE_INFO.map((_, i) => {
    const point = pointFor(i, level);
    return `${point.x.toFixed(2)},${point.y.toFixed(2)}`;
  }).join(' ');
  const grid = [0.25, 0.5, 0.75, 1].map(level => `<polygon points="${polygonPoints(level)}" fill="none" stroke="#d9e0e7" stroke-width="1"/>`).join('');
  const axes = VARIABLE_INFO.map((_, i) => {
    const point = pointFor(i, 1);
    return `<line x1="${centerX}" y1="${centerY}" x2="${point.x.toFixed(2)}" y2="${point.y.toFixed(2)}" stroke="#e7ebef" stroke-width="1"/>`;
  }).join('');
  const values = VARIABLE_INFO.map((_, i) => normalizeValue(result.final[i], i, result.min, result.max));
  const dataPoints = values.map((value, i) => pointFor(i, value));
  const dataPolygon = dataPoints.map(point => `${point.x.toFixed(2)},${point.y.toFixed(2)}`).join(' ');
  const labels = VARIABLE_INFO.map((item, i) => {
    const angle = angleFor(i);
    const point = { x: centerX + Math.cos(angle) * (radius + 34), y: centerY + Math.sin(angle) * (radius + 34) };
    const anchor = point.x < centerX - 8 ? 'end' : point.x > centerX + 8 ? 'start' : 'middle';
    return `<text x="${point.x.toFixed(2)}" y="${point.y.toFixed(2)}" text-anchor="${anchor}" fill="#46515c" font-size="10.5">${item.id} — ${SHORT_LABELS[i]}</text>`;
  }).join('');
  const valueDots = dataPoints.map((point, i) => `<circle cx="${point.x.toFixed(2)}" cy="${point.y.toFixed(2)}" r="4" fill="${colors[i]}" stroke="#fff" stroke-width="2"/>`).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Полярная диаграмма итогового профиля показателей"><rect width="100%" height="100%" fill="#fcfdfe"/>${grid}${axes}<polygon points="${dataPolygon}" fill="#0d6e63" fill-opacity=".18" stroke="#0d6e63" stroke-width="2.5"/>${valueDots}<circle cx="${centerX}" cy="${centerY}" r="3" fill="#0d6e63"/>${labels}<text x="${centerX}" y="${centerY + 4}" text-anchor="middle" fill="#65717d" font-size="11">0</text><text x="${centerX + 10}" y="${centerY - radius + 4}" fill="#65717d" font-size="11">1,0</text></svg>`;
}

function renderLegend() {
  legend.innerHTML = VARIABLES.map((name, i) => `<span class="legend-item"><span class="legend-dot" style="background:${colors[i]}"></span>Z${i + 1}: ${name}</span>`).join('');
}

function renderTable(result) {
  table.innerHTML = `<thead><tr><th>№</th><th>Обозначение</th><th>Полное название показателя</th><th>Начало</th><th>Минимум</th><th>Максимум</th><th>Конец</th></tr></thead><tbody>${VARIABLE_INFO.map((item, i) => `<tr><td>${i + 1}</td><td><strong>${item.id}</strong></td><td class="variable-name">${item.label}</td><td>${fmt(result.rows[0].z[i])}</td><td>${fmt(result.min[i])}</td><td>${fmt(result.max[i])}</td><td>${fmt(result.final[i])}</td></tr>`).join('')}</tbody>`;
}

function renderResult(result) {
  lastResult = result;
  chart.innerHTML = svgChart(result.rows);
  radarChart.innerHTML = svgRadar(result);
  renderLegend();
  renderTable(result);
  stepsInfo.textContent = `${result.steps} шагов · t = ${result.duration.toPrecision(5)}`;
  csvButton.disabled = false;
}

function calculate() {
  try {
    const input = readForm();
    const result = simulate(input);
    renderResult(result);
    setStatus('Расчёт выполнен. Проверьте итоговую таблицу и график.', 'success');
  } catch (error) {
    lastResult = null;
    csvButton.disabled = true;
    setStatus(error.message || 'Не удалось выполнить расчёт.', 'error');
  }
}

function setDemo() {
  durationInput.value = DEFAULT_DURATION;
  dtInput.value = DEFAULT_DT;
  DEFAULT_INITIAL.forEach((value, i) => { document.querySelector(`#z${i + 1}`).value = value; });
  FACTORS.forEach(({ key }) => { document.querySelector(`#factor-${key}`).value = DEFAULT_FACTORS[key]; });
  lastResult = null;
  csvButton.disabled = true;
  setStatus('Демонстрационные параметры загружены. Нажмите «Рассчитать», чтобы проверить их.', 'success');
}

function downloadCsv() {
  if (!lastResult) return;
  const header = ['t', ...VARIABLES.map((_, i) => `Z${i + 1}`)];
  const rows = lastResult.rows.map(row => [row.t, ...row.z].join(';'));
  const blob = new Blob([[header.join(';'), ...rows].join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'flood-calculation.csv';
  link.click();
  URL.revokeObjectURL(url);
}

document.querySelector('#calculateButton').addEventListener('click', calculate);
document.querySelector('#resetButton').addEventListener('click', () => window.location.reload());
document.querySelector('#demoButton').addEventListener('click', setDemo);
csvButton.addEventListener('click', downloadCsv);

renderLegend();
setStatus('Введите исходные данные и нажмите «Рассчитать».');
