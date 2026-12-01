// Feedback (GP-30): events and match changes play their sound cues, M and the Sound toggle mute
// them, and the sea ambience loops only while the match is played. In test mode nothing is heard;
// the bridge lists what the game asked for.
import { expect, test } from '../fixtures/test';
import { holdKeys, sounds, startDeterministicMatch } from '../support/test-bridge';

const played = async (page: Parameters<typeof sounds>[0]) =>
  (await sounds(page)).map(
    (record) => `${record.kind} ${record.sound}${record.muted ? ' (muted)' : ''}`,
  );

test.describe('feedback', () => {
  test('cues follow the match: start, a shot, pause, resume (GP-30)', async ({ page }) => {
    await startDeterministicMatch(page, 6);
    await holdKeys(page, ['Space'], 50);
    await page.keyboard.press('Escape');
    await expect(page.locator('main')).toHaveAttribute('data-match-state', 'paused');
    await page.getByRole('button', { name: 'Resume' }).click();
    await expect(page.locator('main')).toHaveAttribute('data-match-state', 'running');

    expect(await played(page)).toEqual([
      // The menu's Play button clicks before the match starts.
      'play ui_click',
      'play game_start',
      'loop-start ocean_ambience_loop',
      'play cannon_fire_1',
      'play game_pause',
      'loop-stop ocean_ambience_loop',
      // The dialog's Resume button clicks too.
      'play ui_click',
      'play game_resume',
      'loop-start ocean_ambience_loop',
    ]);
  });

  test('M and the Sound toggle mute every later cue', async ({ page }) => {
    await startDeterministicMatch(page, 6);

    await page.keyboard.press('KeyM');
    await holdKeys(page, ['Space'], 50);
    expect(await played(page)).toContain('play cannon_fire_1 (muted)');

    // The toggle sits in the pause dialog, where touch players reach it too.
    await page.getByRole('button', { name: 'Pause' }).click();
    const toggle = page.getByRole('button', { name: /^Sound (on|off)$/ });
    await expect(toggle).toHaveText('Sound off');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await toggle.click();
    await expect(toggle).toHaveText('Sound on');
  });
});
