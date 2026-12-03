// Ordered checkpoint chain. Three gates per lap (the two sector lines and
// the start line) must be crossed in order for a lap to count; cutting
// across the harbour apron and rejoining past a gate simply never closes
// the lap, so the shortcut is worthless by construction.

export function makeCheckpoints(trackLength) {
  return {
    gates: [trackLength / 3, (2 * trackLength) / 3, trackLength],
    next: 0,
    lapOpen: true,
  };
}

export function updateCheckpoints(cp, race) {
  const pos = race.position;
  const gate = cp.gates[cp.next];
  const crossed = cp.next === 2 ? pos < race.prevPosition && race.prevPosition > gate - 4000 : pos >= gate && race.prevPosition < gate;
  if (crossed) {
    cp.next += 1;
    if (cp.next >= cp.gates.length) {
      cp.next = 0;
      return 'lap';
    }
    return 'gate';
  }
  return null;
}
