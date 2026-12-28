/* Shapes of the saved data, for VS Code autocomplete and hover only. The build ignores this folder.
   Everything is stored on the phone in localStorage. Keys:
     firstfridays-data        AppState (below)
     firstfridays-pin         { salt, hash } of the 4-digit PIN
     firstfridays-theme       "auto" | "light" | "dark"
     firstfridays-data-lang   "en" | "la"   (the prayer sheet's language)
     firstfridays-data-size   0–6           (the a / A text size step)
     firstfridays-data-beads  today's icon-row counts (BeadState)
     firstfridays-data-drafts reflections being written: { "<nine id>:<friday>": text } */

/** What's marked for one First Friday. Everything is the moment it was marked (ISO time), except
 *  confession, which is the day it was made ("2027-01-02"). Absent = not marked. */
interface FridayRecord {
  confession?: string;
  hour?: string;
  mass?: string;
  communion?: string;
  prayers?: string;
}

/** Nine First Fridays in a row. Fridays are numbered 0–8; Friday i is the First Friday i months after `first`. */
interface Nine {
  id: string;
  intention: string;
  /** the month of the first Friday, "2027-01" */
  first: string;
  createdAt: number;
  fridays: Record<number, FridayRecord>;
  reflections: Record<number, { text: string; updatedAt: string }>;
  /** when the ninth Friday was marked kept (ISO time), or null */
  completedAt: string | null;
}

interface JournalEntry {
  id: string;
  text: string;
  createdAt: number;
  /** the id of the nine it was used for, once begun */
  usedIn?: string;
  usedAt?: string;
}

interface AppState {
  nines: Nine[];
  /** the id of the nine on show */
  current: string | null;
  journal: JournalEntry[];
  /** one line for each set of prayers said, at most one per set per day */
  log: { d: string; s: 'rep' | 'before' | 'after' | 'hour' | 'conf' }[];
  /** achievement id → when it was first earned (ISO time) */
  ach?: Record<string, string>;
  /** true once the first achievement has been given */
  achInit?: boolean;
  /** things done that history can't show */
  flags?: { latin?: boolean; promises?: boolean; calendar?: boolean };
  updatedAt: number;
}

/** Today's place in the prayers: c[set][step] = how many icons of that row are lit. */
interface BeadState {
  day: string;
  c: Record<string, Record<number, number>>;
}
