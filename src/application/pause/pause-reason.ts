// Why a match is paused (GP-26): the player asked, the window lost focus, or the tab was hidden.
// Only a player action resumes it, whatever the reason (GP-28).
export type PauseReason = 'manual' | 'blur' | 'hidden';
