// Skid marks: while the car drifts, dark streaks are stamped onto the
// road surface at the rear wheels and stay for the rest of the race,
// fading slowly. A corner covered in rubber is the visible receipt of
// how the lap was driven.

const MAX_MARKS = 1400;

export function makeSkidmarks() {
  return { marks: [] };
}

export function stampSkid(sys, segmentIndex, lateral, strength) {
  sys.marks.push({ segmentIndex, lateral, strength });
  if (sys.marks.length > MAX_MARKS) sys.marks.splice(0, sys.marks.length - MAX_MARKS);
}

export function marksOnSegment(sys, segmentIndex) {
  return sys.marks.filter((m) => m.segmentIndex === segmentIndex);
}

export function drawSkidsOnSegment(ctx, sys, segment) {
  const list = marksOnSegment(sys, segment.index);
  if (list.length === 0) return;
  const p1 = segment.p1.screen;
  const p2 = segment.p2.screen;
  for (const m of list) {
    for (const wheel of [-0.21, 0.21]) {
      const lx = m.lateral + wheel;
      const x1 = p1.x + p1.w * lx;
      const x2 = p2.x + p2.w * lx;
      ctx.strokeStyle = `rgba(12, 12, 16, ${0.42 * m.strength})`;
      ctx.lineWidth = Math.max(1.5, p1.w * 0.016);
      ctx.beginPath();
      ctx.moveTo(x1, p1.y);
      ctx.lineTo(x2, p2.y);
      ctx.stroke();
    }
  }
}

export function clearSkids(sys) {
  sys.marks.length = 0;
}
