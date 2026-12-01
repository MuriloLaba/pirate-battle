// Text kept on this device between visits (ARCHITECTURE §7). The localStorage adapter lives in
// infrastructure/storage and is injected by app/ (D22). Storage may be missing or full: reads then
// find nothing and writes are dropped, and the game goes on with its defaults.
export interface KeyValueStorage {
  read(key: string): string | null;
  write(key: string, value: string): void;
  remove(key: string): void;
}
