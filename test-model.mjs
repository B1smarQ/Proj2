import assert from 'node:assert/strict';
import { DEFAULT_FACTORS, DEFAULT_INITIAL, FUNCTIONS, VARIABLE_INFO, derivatives, rk4Step, simulate } from './model.js';

assert.equal(FUNCTIONS.length, 66, 'В модели должно быть 66 функций.');
assert.equal(VARIABLE_INFO.length, 14, 'В модели должно быть 14 переменных.');
assert.ok(VARIABLE_INFO.every(item => item.id.startsWith('Z') && item.group), 'У каждой переменной должна быть группа и идентификатор.');
assert.equal(derivatives(0, DEFAULT_INITIAL, DEFAULT_FACTORS).length, 14, 'Система должна возвращать 14 производных.');
assert.ok(derivatives(0, DEFAULT_INITIAL, DEFAULT_FACTORS).every(Number.isFinite), 'Производные должны быть конечными для положительного состояния.');
assert.ok(rk4Step(0, DEFAULT_INITIAL, 1e-12, DEFAULT_FACTORS).every(Number.isFinite), 'Один шаг RK4 должен возвращать конечное состояние.');
assert.equal(simulate({ initial: DEFAULT_INITIAL, duration: 0.001, dt: 0.00001, factors: DEFAULT_FACTORS }).steps, 100, 'Демо-сценарий должен рассчитываться за 100 шагов.');

assert.throws(() => derivatives(0, [0, ...DEFAULT_INITIAL.slice(1)], DEFAULT_FACTORS), /positive|положительным/i);
console.log('model checks passed');
