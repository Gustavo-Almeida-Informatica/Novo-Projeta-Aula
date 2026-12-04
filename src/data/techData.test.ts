import test from 'node:test';
import assert from 'node:assert/strict';
import { TIMELINE_ERAS, HARDWARE_PARTS, PC_BUILD_STEPS, OPERATING_SYSTEMS, TECH_QUIZ_QUESTIONS } from './techData';

test('TIMELINE_ERAS contains 6 eras from 1940s to Quantum future', () => {
  assert.equal(TIMELINE_ERAS.length, 6);
  assert.equal(TIMELINE_ERAS[0].id, 'era-1');
  assert.equal(TIMELINE_ERAS[5].id, 'era-6');
  assert.ok(TIMELINE_ERAS[5].title.includes('Quântica') || TIMELINE_ERAS[5].badge.includes('QUÂNTICA'));
});

test('HARDWARE_PARTS has vintage and modern specs for all key components', () => {
  assert.ok(HARDWARE_PARTS.length >= 6);
  const cpu = HARDWARE_PARTS.find(p => p.id === 'cpu');
  assert.ok(cpu);
  assert.ok(cpu?.vintage.name.includes('Intel 4004') || cpu?.vintage.name.includes('Válvulas'));
  assert.ok(cpu?.modern.name.includes('Ryzen') || cpu?.modern.name.includes('Intel Core'));

  const gpu = HARDWARE_PARTS.find(p => p.id === 'gpu');
  assert.ok(gpu);
  assert.ok(gpu?.modern.name.includes('RTX'));
});

test('PC_BUILD_STEPS has 8 sequential steps', () => {
  assert.equal(PC_BUILD_STEPS.length, 8);
  assert.equal(PC_BUILD_STEPS[0].stepNumber, 1);
  assert.equal(PC_BUILD_STEPS[7].stepNumber, 8);
  // Verify critical warnings are present
  assert.ok(PC_BUILD_STEPS.some(s => s.keyWarning.toLowerCase().includes('cooler')));
  assert.ok(PC_BUILD_STEPS.some(s => s.keyWarning.toLowerCase().includes('espaçadores') || s.keyWarning.toLowerCase().includes('curto-circuito')));
});

test('OPERATING_SYSTEMS contains Windows, Linux and macOS with distinct profiles', () => {
  assert.equal(OPERATING_SYSTEMS.length, 3);
  const ids = OPERATING_SYSTEMS.map(os => os.id);
  assert.ok(ids.includes('windows'));
  assert.ok(ids.includes('linux'));
  assert.ok(ids.includes('macos'));

  const win = OPERATING_SYSTEMS.find(os => os.id === 'windows');
  assert.ok(win?.kernel.includes('NT'));

  const lin = OPERATING_SYSTEMS.find(os => os.id === 'linux');
  assert.ok(lin?.kernel.toLowerCase().includes('monolítico') || lin?.kernel.includes('Linux'));

  const mac = OPERATING_SYSTEMS.find(os => os.id === 'macos');
  assert.ok(mac?.kernel.includes('Darwin') || mac?.kernel.includes('XNU'));
});

test('Logic Gate Simulation logic evaluates accurately', () => {
  const calc = (gate: string, a: boolean, b: boolean) => {
    switch (gate) {
      case 'AND': return a && b;
      case 'OR': return a || b;
      case 'NOT': return !a;
      case 'XOR': return (a || b) && !(a && b);
      default: return false;
    }
  };

  assert.equal(calc('AND', true, true), true);
  assert.equal(calc('AND', true, false), false);
  assert.equal(calc('OR', false, true), true);
  assert.equal(calc('NOT', true, false), false);
  assert.equal(calc('NOT', false, false), true);
  assert.equal(calc('XOR', true, true), false);
  assert.equal(calc('XOR', true, false), true);
});

test('Quiz contains 5 valid questions with correct answers', () => {
  assert.equal(TECH_QUIZ_QUESTIONS.length, 5);
  TECH_QUIZ_QUESTIONS.forEach(q => {
    assert.ok(q.options.length >= 2);
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
    assert.ok(q.explanation.length > 10);
  });
});
