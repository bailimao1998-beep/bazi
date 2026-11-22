import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveUiMenuPlacement } from '../../js/ui/product/components/compositions.js';

test('a menu opens above its trigger when bottom navigation blocks the lower area', () => {
  const placement = resolveUiMenuPlacement({ anchor: { right: 370, top: 270, bottom: 314 }, viewport: { left: 12, right: 378, top: 76, bottom: 343 }, height: 168 });
  assert.equal(placement.side, 'above');
  assert.ok(placement.top >= 76);
  assert.ok(placement.top + 168 <= 343);
  assert.ok(placement.left >= 12 && placement.left + placement.width <= 378);
});

test('an oversized menu remains in a narrow visible viewport and can scroll internally', () => {
  const placement = resolveUiMenuPlacement({ anchor: { right: 42, top: 100, bottom: 144 }, viewport: { left: 12, right: 248, top: 76, bottom: 240 }, height: 420, width: 300 });
  assert.equal(placement.maxHeight, 164);
  assert.equal(placement.top, 76);
  assert.equal(placement.width, 236);
  assert.equal(placement.left, 12);
});

test('the placement follows visual viewport coordinates without covering its boundaries', () => {
  const placement = resolveUiMenuPlacement({ anchor: { right: 400, top: 220, bottom: 264 }, viewport: { left: 100, right: 420, top: 160, bottom: 520 }, height: 120 });
  assert.equal(placement.side, 'below');
  assert.equal(placement.top, 272);
  assert.ok(placement.left >= 100);
  assert.ok(placement.top + 120 <= 520);
});
