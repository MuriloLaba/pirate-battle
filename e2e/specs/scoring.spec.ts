// E2E 4: player shots damage enemies, and every destroyed enemy scores at most once (GP-14, GP-16,
// GP-20). Destroyed enemies leave the world in the step they sink, so the test counts enemies that
// disappear and checks the score never runs ahead of them.
import { expect, test } from '../fixtures/test';
import { fightBack } from '../support/fight-back';
import { probe, startDeterministicMatch } from '../support/test-bridge';

test('shots damage enemies and each sinking scores once (GP-14, GP-16, GP-20)', async ({
  page,
}) => {
  test.setTimeout(120_000);
  await startDeterministicMatch(page, 6);

  const seen = new Set<number>();
  const gone = new Set<number>();
  let damaged = false;
  let score = 0;
  for (let chunk = 0; chunk < 240 && score < 3; chunk += 1) {
    await fightBack(page, 250);
    const match = await probe(page);
    if (!match || match.phase === 'ended') break;
    const enemies = match.entities.filter(
      (entity) => entity.kind === 'ship' && entity.faction === 'enemy',
    );
    const present = new Set(enemies.map((enemy) => enemy.id));
    for (const id of seen) if (!present.has(id)) gone.add(id);
    for (const enemy of enemies) {
      expect(gone.has(enemy.id), 'a destroyed enemy never comes back').toBe(false);
      seen.add(enemy.id);
      if ((enemy.health ?? 0) < (enemy.maxHealth ?? 0)) damaged = true;
    }
    expect(match.score, 'never more points than enemies destroyed').toBeLessThanOrEqual(gone.size);
    expect(match.score).toBeGreaterThanOrEqual(score);
    score = match.score;
  }

  expect(damaged, 'a shot took health from an enemy').toBe(true);
  expect(score).toBeGreaterThan(0);
  await expect(page.getByTestId('hud-score')).toHaveText(String(score));
});
