/**
 * Synchronous in-flight guard. React state updates after the first click,
 * so a second click in the same turn must be rejected before the request starts.
 */
export interface SubmissionLock {
  acquire(): boolean;
  release(): void;
}

export function createSubmissionLock(): SubmissionLock {
  let locked = false;
  return {
    acquire() {
      if (locked) return false;
      locked = true;
      return true;
    },
    release() {
      locked = false;
    },
  };
}
