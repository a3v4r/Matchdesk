// Warmup state from the CS2 log (logaddress_add_http): there is no cvar that tells it.
// Warmup start logs Match_Start then Warmup_Start; warmup end and a live restart log only Match_Start.

const g = globalThis as unknown as { warmup?: Map<number, boolean> };
const state = (g.warmup ??= new Map<number, boolean>());

export function ingestWarmupLines(serverId: number, lines: string[]) {
  for (const line of lines) {
    if (line.includes('World triggered "Warmup_Start"')) state.set(serverId, true);
    else if (line.includes('World triggered "Match_Start"')) state.set(serverId, false);
  }
}

// null: no log lines since the panel started
export const warmupState = (serverId: number): boolean | null => state.get(serverId) ?? null;

export function clearWarmup(serverId: number) {
  state.delete(serverId);
}
