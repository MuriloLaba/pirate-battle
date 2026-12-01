// The SoundPlayer port on the Web Audio API (GP-30, D46). Sounds are fetched and decoded once and
// reused. Browsers keep audio locked until the player interacts with the page, so the context is
// resumed on the first key press or pointer press; until then, and whenever a sound fails to load,
// play is a silent no-op: sound is feedback, never a reason to stop the game or log an error.
import type { SoundLoop, SoundPlayer } from '../../application/ports/sound-player';

type SoundId = Parameters<SoundPlayer['play']>[0];

export interface WebAudioSoundPlayerOptions {
  readonly window: Window & typeof globalThis;
  /** URL of a sound file. */
  readonly urlOf: (sound: SoundId) => string;
}

/** Interactions that let a page start audio (autoplay policy). */
const UNLOCK_EVENTS = ['pointerdown', 'keydown', 'touchstart'] as const;

export function createWebAudioSoundPlayer({
  window: target,
  urlOf,
}: WebAudioSoundPlayerOptions): SoundPlayer {
  let context: AudioContext | undefined;
  let master: GainNode | undefined;
  let muted = false;
  const buffers = new Map<SoundId, Promise<AudioBuffer | undefined>>();
  const decoded = new Map<SoundId, AudioBuffer>();

  const audio = (): { context: AudioContext; master: GainNode } | undefined => {
    if (context && master) return { context, master };
    // Some browsers and test environments have no Web Audio at all: stay silent.
    if (!('AudioContext' in target)) return undefined;
    const created = new target.AudioContext();
    const gain = created.createGain();
    gain.gain.value = muted ? 0 : 1;
    gain.connect(created.destination);
    context = created;
    master = gain;
    return { context: created, master: gain };
  };

  const unlock = () => {
    const ready = audio();
    if (ready?.context.state === 'suspended') ready.context.resume().catch(() => undefined);
  };
  for (const type of UNLOCK_EVENTS) {
    target.addEventListener(type, unlock, { capture: true, passive: true });
  }

  const load = (sound: SoundId): Promise<AudioBuffer | undefined> => {
    let pending = buffers.get(sound);
    if (!pending) {
      const ready = audio();
      pending = !ready
        ? Promise.resolve(undefined)
        : target
            .fetch(urlOf(sound))
            .then((response) =>
              response.ok ? response.arrayBuffer() : Promise.reject(new Error()),
            )
            .then((data) => ready.context.decodeAudioData(data))
            .then((buffer) => {
              decoded.set(sound, buffer);
              return buffer;
            })
            .catch(() => undefined);
      buffers.set(sound, pending);
    }
    return pending;
  };

  /** Starts a decoded sound now; a sound still loading or a locked context plays nothing. */
  const start = (sound: SoundId, volume: number, looping: boolean) => {
    const ready = audio();
    const buffer = decoded.get(sound);
    if (!ready || !buffer || ready.context.state !== 'running') return undefined;
    const gain = ready.context.createGain();
    gain.gain.value = volume;
    gain.connect(ready.master);
    const source = ready.context.createBufferSource();
    source.buffer = buffer;
    source.loop = looping;
    source.connect(gain);
    source.addEventListener('ended', () => {
      source.disconnect();
      gain.disconnect();
    });
    source.start();
    return source;
  };

  return {
    preload(sounds) {
      for (const sound of sounds) void load(sound);
    },
    play(sound, volume) {
      if (muted) return;
      if (!decoded.has(sound)) void load(sound);
      start(sound, volume, false);
    },
    loop(sound, volume): SoundLoop {
      let stopped = false;
      let source: AudioBufferSourceNode | undefined;
      const begin = () => {
        if (!stopped && !source) source = start(sound, volume, true);
      };
      // The loop may be asked for before the player's first interaction or before it is decoded:
      // it starts as soon as both are ready.
      void load(sound).then(begin);
      context?.addEventListener('statechange', begin);
      begin();
      return {
        stop() {
          stopped = true;
          context?.removeEventListener('statechange', begin);
          source?.stop();
          source = undefined;
        },
      };
    },
    setMuted(value) {
      muted = value;
      if (master) master.gain.value = value ? 0 : 1;
    },
  };
}
