// Every key the game stores (ARCHITECTURE §7). The version is part of the key: a new shape gets a
// new key, and its record migrates from the old one.
const PREFIX = 'pirate-battle';

export const storageKeys = {
  options: `${PREFIX}/v1/options`,
  sound: `${PREFIX}/v1/sound`,
} as const;
