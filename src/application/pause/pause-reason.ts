// Why a match is paused (GP-26): the player asked, the window lost focus, the tab was hidden, or a
// touch screen was turned upright, which the match does not support (UI-03, D15). Only a player
// action resumes it, whatever the reason (GP-28).
export type PauseReason = 'manual' | 'blur' | 'hidden' | 'portrait';
