export const VARIABLE_INFO = [
  { id: 'Z1', label: 'Погибшие люди', group: 'Социальные последствия', note: 'Число погибших людей.' },
  { id: 'Z2', label: 'Продолжительность поражающего воздействия', group: 'Временные характеристики', note: 'Длительность поражающего воздействия.' },
  { id: 'Z3', label: 'Площадь зоны чрезвычайной ситуации', group: 'Территориальные последствия', note: 'Площадь зоны чрезвычайной ситуации.' },
  { id: 'Z4', label: 'Люди, утратившие имущество первой необходимости', group: 'Социальные последствия', note: 'Число людей, потерявших имущество первой необходимости.' },
  { id: 'Z5', label: 'Ущерб коммерческой организации', group: 'Экономические последствия', note: 'Ущерб коммерческой организации в денежных единицах.' },
  { id: 'Z6', label: 'Объём загрязнённого грунта и почвы', group: 'Экологические последствия', note: 'Объём загрязнённого грунта и почвы.' },
  { id: 'Z7', label: 'Земли, исключённые из сельхозоборота', group: 'Экологические последствия', note: 'Площадь земель, исключённых из сельскохозяйственного оборота.' },
  { id: 'Z8', label: 'Снижение плодородия земель', group: 'Экологические последствия', note: 'Снижение плодородия земель.' },
  { id: 'Z9', label: 'Продолжительность аварийного периода', group: 'Временные характеристики', note: 'Длительность аварийного периода.' },
  { id: 'Z10', label: 'Продолжительность восстановительного периода', group: 'Временные характеристики', note: 'Длительность периода восстановления.' },
  { id: 'Z11', label: 'Поражённые сельскохозяйственные животные', group: 'Сельскохозяйственные последствия', note: 'Число поражённых сельскохозяйственных животных.' },
  { id: 'Z12', label: 'Погибший урожай', group: 'Сельскохозяйственные последствия', note: 'Величина погибшего урожая.' },
  { id: 'Z13', label: 'Уничтоженные или пострадавшие лесные массивы', group: 'Экологические последствия', note: 'Площадь уничтоженных или пострадавших лесных массивов.' },
  { id: 'Z14', label: 'Ущерб административно-территориальной единице', group: 'Экономические последствия', note: 'Ущерб административно-территориальной единице в денежных единицах.' },
];

export const VARIABLES = VARIABLE_INFO.map(item => item.label);

export const VARIABLE_GROUPS = [
  'Социальные последствия',
  'Территориальные последствия',
  'Экономические последствия',
  'Экологические последствия',
  'Сельскохозяйственные последствия',
  'Временные характеристики',
];

export const FACTORS = [
  { key: 'Rwl', label: 'R_wl(t)' },
  { key: 'Hr', label: 'H_r(t)' },
  { key: 'Vhr', label: 'V_hr(t)' },
  { key: 'Chr', label: 'C_hr(t)' },
  { key: 'Sem', label: 'S_em(t)' },
  { key: 'Lrb', label: 'L_rb(t)' },
];

const pow = Math.pow;
const log10 = Math.log10;
const exp = Math.exp;

const f1 = z => 0.6111 * pow(z[3], 4) + 0.7217 * pow(z[2], 3) +
  0.7446 * pow(z[1], 2) + 0.9823 * z[1] + 0.0148;
const f2 = z => 0.0000057 * pow(z[8], 4) - 0.00068 * pow(z[8], 3) -
  0.011 * pow(z[8], 2) + 1.37 * z[8] + 224.77;
const f3 = z => 0.8985 * pow(z[13], 4) + 0.176 * pow(z[13], 3) +
  0.7223 * pow(z[13], 2) + 0.9847 * z[13] + 0.927;
const f4 = z => 0.4677 * pow(z[6], 4) + 0.7069 * pow(z[6], 3) +
  0.0868 * pow(z[6], 2) + 0.1717 * z[6] + 0.9457;
const f5 = z => exp(0.8471 + 0.5422 / z[3] + 0.3951 * log10(z[3]));
const f6 = z => 0.7952 * z[10] + 0.3401;
const f7 = z => 0.0032 * pow(z[0], 4) - 1.8 * pow(z[0], 3) +
  336.03 * pow(z[0], 2) - 24105.24 * z[0] + 695052.48;
const f8 = z => 0.0077 * pow(z[6], 2) + 0.9946 * z[6] + 0.1374;
const f9 = z => -0.064 * pow(z[8], 4) + 15.23 * pow(z[8], 3) -
  1140.77 * pow(z[8], 2) + 24335.32 * z[8] + 403947.48;
const f10 = z => 0.4986 * pow(z[1], 2) + 0.0854 * z[1] + 0.492;
const f11 = z => 0.9716 * pow(z[9], 4) + 0.7811 * pow(z[9], 3) +
  0.5336 * pow(z[9], 2) + 0.6221 * z[9] + 0.3907;
const f12 = z => -0.14 * pow(z[0], 3) + 48.83 * pow(z[0], 2) -
  4402.026 * z[0] + 283563.063;
const f13 = z => 11707.78 * pow(z[2], 1 / 8) - 1950.012 * pow(z[2], 1 / 4) -
  63.8 * Math.sqrt(z[2]) - 0.11 * z[2] + 554.5;
const f14 = z => exp(0.762 + 0.114 / z[4] + 0.3895 * log10(z[4]));
const f15 = z => 0.0217 * pow(z[6], 2) + 0.7927 * z[6] + 0.4721;
const f16 = z => 0.8302 * pow(z[13], 2) + 0.4483 * z[13] + 0.3633;
const f17 = z => 0.5845 * pow(z[5], 4) + 0.8868 * pow(z[5], 3) +
  0.8836 * pow(z[5], 2) + 0.6114 * z[5] + 0.865;
const f18 = z => exp(0.6776 + 0.9149 / z[7] + 0.5615 * log10(z[7]));
const f19 = z => exp(0.4224 + 0.9753 / z[11] + 0.1117 * log10(z[11]));
const f20 = z => exp(0.9321 + 0.17 / z[1] + 0.347 * log10(z[1]));
const f21 = z => exp(0.3229 + 0.7388 / z[11] + 0.2312 * log10(z[11]));
const f22 = z => 0.9833 * pow(z[3], 4) + 0.0954 * pow(z[3], 3) +
  0.841 * pow(z[3], 2) + 0.0554 * z[3] + 0.1397;
const f23 = z => exp(0.2076 + 0.1655 / z[6] + 0.6113 * log10(z[6]));
const f24 = z => 0.4161 * pow(z[8], 4) + 0.8724 * pow(z[8], 3) +
  0.9778 * pow(z[8], 2) + 0.2006 * z[8] + 0.3202;
const f25 = z => 0.5896 * pow(z[12], 2) + 0.8183 * z[12] + 0.1977;
const f26 = z => 0.283 * pow(z[9], 2) + 0.9196 * z[9] + 0.1487;
const f27 = z => 0.8713 * pow(z[10], 4) + 0.5895 * pow(z[10], 3) +
  0.0583 * pow(z[10], 2) + 0.6532 * z[10] + 0.4761;
const f28 = z => 0.3343 * pow(z[11], 2) + 0.0034 * z[11] + 0.5951;
const f29 = z => exp(0.3608 + 0.0292 / z[8] + 0.4383 * log10(z[8]));
const f30 = z => 0.5193 * pow(z[5], 4) + 0.1307 * pow(z[5], 3) +
  0.9083 * pow(z[5], 2) + 0.4975 * z[5] + 0.8935;
const f31 = z => exp(0.5722 + 0.2981 / z[10] + 0.714 * log10(z[10]));
const f32 = z => 0.0741 * pow(z[3], 4) + 0.2611 * pow(z[3], 3) +
  0.4477 * pow(z[3], 2) + 0.4958 * z[3] + 0.8284;
const f33 = z => 0.5528 * pow(z[9], 2) + 0.5976 * z[9] + 0.7432;
const f34 = z => 0.3872 * pow(z[12], 2) + 0.6341 * z[12] + 0.489;
const f35 = z => 0.9601 * pow(z[3], 2) + 0.27 * z[3] + 0.1453;
const f36 = z => exp(0.5809 + 0.2149 / z[1] + 0.8216 * log10(z[1]));
const f37 = z => 0.5853 * pow(z[4], 2) + 0.7931 * z[4] + 0.0132;
const f38 = z => 0.6748 * pow(z[9], 4) + 0.1345 * pow(z[9], 3) +
  0.8504 * pow(z[9], 2) + 0.9407 * z[9] + 0.8215;
const f39 = z => 0.0503 * z[1] + 0.8566;
const f40 = z => 0.4528 * z[3] + 0.2391;
const f41 = z => exp(0.5853 + 0.8867 / z[10] + 0.0981 * log10(z[10]));
const f42 = z => 0.8644 * pow(z[11], 2) + 0.4174 * z[11] + 0.1021;
const f43 = z => 0.6815 * z[13] + 0.3011;
const f44 = z => 0.521 * pow(z[2], 2) + 0.0578 * z[2] + 0.9765;
const f45 = z => exp(0.7846 + 0.0503 / z[6] + 0.4584 * log10(z[6]));
const f46 = z => exp(0.2664 + 0.6038 / z[8] + 0.5652 * log10(z[8]));
const f47 = z => 0.4522 * pow(z[3], 2) + 0.8492 * z[3] + 0.2404;
const f48 = z => 0.2115 * pow(z[12], 2) + 0.3728 * z[12] + 0.7422;
const f49 = z => exp(0.0096 + 0.6482 / z[5] + 0.0958 * log10(z[5]));
const f50 = z => 0.8223 * pow(z[7], 2) + 0.584 * z[7] + 0.2215;
const f51 = z => 0.6571 * pow(z[12], 2) + 0.1468 * z[12] + 0.7845;
const f52 = z => 0.466 * pow(z[0], 2) + 0.5152 * z[0] + 0.1969;
const f53 = z => 0.9482 * pow(z[6], 4) + 0.5353 * pow(z[6], 3) +
  0.52 * pow(z[6], 2) + 0.2103 * z[6] + 0.5825;
const f54 = z => 0.5398 * pow(z[10], 2) + 0.3594 * z[10] + 0.7191;
const f55 = z => 0.2407 * pow(z[6], 4) + 0.0158 * pow(z[6], 3) +
  0.6595 * pow(z[6], 2) + 0.6349 * z[6] + 0.6759;
const f56 = z => exp(0.0963 + 0.4879 / z[2] + 0.8474 * log10(z[2]));
const f57 = z => exp(0.0107 + 0.9191 / z[8] + 0.9822 * log10(z[8]));
const f58 = z => 0.692 * pow(z[1], 2) + 0.2629 * z[1] + 0.1879;
const f59 = z => 0.4349 * z[2] + 0.6437;
const f60 = z => 0.0623 * pow(z[4], 4) + 0.526 * pow(z[4], 3) +
  0.7183 * pow(z[4], 2) + 0.9025 * z[4] + 0.447;
const f61 = z => 0.8509 * pow(z[7], 2) + 0.7456 * z[7] + 0.0468;
const f62 = z => 0.8446 * pow(z[10], 4) + 0.9258 * pow(z[10], 3) +
  0.6296 * pow(z[10], 2) + 0.5082 * z[10] + 0.3431;
const f63 = z => exp(0.4367 + 0.82 / z[11] + 0.803 * log10(z[11]));
const f64 = z => 0.9985 * pow(z[12], 2) + 0.8721 * z[12] + 0.8347;
const f65 = z => 0.3843 * z[6] + 0.3849;
const f66 = z => 0.7881 * z[8] + 0.8325;

export const FUNCTIONS = [f1, f2, f3, f4, f5, f6, f7, f8, f9, f10, f11, f12, f13,
  f14, f15, f16, f17, f18, f19, f20, f21, f22, f23, f24, f25, f26, f27, f28,
  f29, f30, f31, f32, f33, f34, f35, f36, f37, f38, f39, f40, f41, f42, f43,
  f44, f45, f46, f47, f48, f49, f50, f51, f52, f53, f54, f55, f56, f57, f58,
  f59, f60, f61, f62, f63, f64, f65, f66];

function factorsOf(input = {}) {
  return {
    Rwl: Number(input.Rwl ?? 1),
    Hr: Number(input.Hr ?? 1),
    Vhr: Number(input.Vhr ?? 1),
    Chr: Number(input.Chr ?? 1),
    Sem: Number(input.Sem ?? 1),
    Lrb: Number(input.Lrb ?? 1),
  };
}

export function derivatives(t, z, inputFactors = {}) {
  void t;
  validateState(z);
  const { Rwl, Hr, Vhr, Chr, Sem, Lrb } = factorsOf(inputFactors);
  const F = FUNCTIONS;
  const common = (i, value) => value / z[i];
  return [
    common(0, F[0](z) * F[1](z) * Rwl - F[2](z) * Vhr * Chr * Sem),
    common(1, F[3](z) * Rwl * Hr - F[4](z) * F[5](z)),
    common(2, F[6](z) * F[7](z) * F[8](z) * Sem - F[9](z) * F[10](z) * Rwl * Lrb),
    common(3, F[11](z) * F[12](z) * F[13](z) * F[14](z) * F[15](z) - Rwl),
    common(4, F[16](z) * F[17](z) * F[18](z) - F[19](z) * F[20](z)),
    common(5, F[21](z) * F[22](z) * F[23](z) * F[24](z) * Sem -
      F[25](z) * F[26](z) * F[27](z) * Chr * Hr * Vhr),
    common(6, F[28](z) * Chr * Hr * Vhr - Rwl * Sem * Lrb),
    common(7, F[29](z) * F[30](z) * Sem - F[31](z) * F[32](z) * F[33](z)),
    common(8, F[34](z) - F[35](z) * F[36](z) * F[37](z)),
    common(9, F[38](z) * F[39](z) * F[40](z) * F[41](z) * F[42](z) * Rwl - Chr * Hr * Vhr),
    common(10, F[43](z) * F[44](z) * F[45](z) - F[46](z) * F[47](z)),
    common(11, F[48](z) * F[49](z) * F[50](z) * Sem - F[51](z) * F[52](z) * F[53](z)),
    common(12, F[54](z) * Rwl * Sem - F[55](z) * F[56](z)),
    common(13, F[57](z) * F[58](z) * F[59](z) * F[60](z) * F[61](z) * F[62](z) * F[63](z) -
      F[64](z) * F[65](z)),
  ];
}

export function validateState(z) {
  if (!Array.isArray(z) || z.length !== 14) throw new Error('Ожидаются 14 начальных значений Z1…Z14.');
  for (let i = 0; i < z.length; i++) {
    if (!Number.isFinite(z[i]) || z[i] <= 0) {
      throw new Error(`Z${i + 1} должно быть положительным числом: используются log, корни и деление.`);
    }
  }
}

function addScaled(a, b, scale) {
  return a.map((value, i) => value + b[i] * scale);
}

export function rk4Step(t, z, dt, factors) {
  validateState(z);
  const k1 = derivatives(t, z, factors);
  const k2 = derivatives(t + dt / 2, addScaled(z, k1, dt / 2), factors);
  const k3 = derivatives(t + dt / 2, addScaled(z, k2, dt / 2), factors);
  const k4 = derivatives(t + dt, addScaled(z, k3, dt), factors);
  const next = z.map((value, i) => value + dt * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]) / 6);
  validateState(next);
  return next;
}

export function simulate({ initial, duration, dt, factors, maxPoints = 1000 }) {
  validateState(initial);
  if (!Number.isFinite(duration) || duration <= 0) throw new Error('Длительность должна быть больше нуля.');
  if (!Number.isFinite(dt) || dt <= 0) throw new Error('Шаг расчёта должен быть больше нуля.');
  if (dt > duration) throw new Error('Шаг расчёта не может быть больше длительности.');

  const steps = Math.ceil(duration / dt);
  const sampleEvery = Math.max(1, Math.ceil(steps / maxPoints));
  let t = 0;
  let z = [...initial];
  const rows = [{ t, z: [...z] }];
  const min = [...z];
  const max = [...z];

  for (let step = 1; step <= steps; step++) {
    const h = Math.min(dt, duration - t);
    z = rk4Step(t, z, h, factors);
    t += h;
    for (let i = 0; i < z.length; i++) {
      min[i] = Math.min(min[i], z[i]);
      max[i] = Math.max(max[i], z[i]);
    }
    if (step % sampleEvery === 0 || step === steps) rows.push({ t, z: [...z] });
  }

  return { rows, final: z, min, max, steps, duration: t };
}

export const DEFAULT_INITIAL = [257.13783497485906, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1000000, 1, 1];
export const DEFAULT_FACTORS = Object.fromEntries(FACTORS.map(({ key }) => [key, 0]));
export const DEFAULT_DURATION = 0.01;
export const DEFAULT_DT = 0.00001;
