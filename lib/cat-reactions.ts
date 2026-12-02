import gsap from "gsap";

export const CAT_REACTIONS = [
  "MEOW!",
  "*BOOP*",
  "PURR ~",
  "MROW ♥",
  "HI THERE!",
  "TASTE!",
];

/** Plays a brief, soft synthesized Web Audio chirp on user click. */
export function playCatChirp(
  audioCtxRef: React.MutableRefObject<AudioContext | null>,
  variantIdx = 1
) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const baseFreq = variantIdx === 0 ? 700 : variantIdx === 1 ? 580 : 780;
    osc.type = "sine";
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.38, now + 0.06);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.92, now + 0.16);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.065, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  } catch {
    // Ignore blocked or unavailable audio contexts
  }
}

/** Runs a squash-and-stretch elastic hop on the clicked cat element. */
export function triggerCatBounce(
  el: HTMLElement | null,
  clickCount: number,
  options?: { tiltDeg?: number; hopY?: number }
) {
  if (!el) return;
  const tilt = options?.tiltDeg ?? (clickCount % 2 === 0 ? -12 : 12);
  const hopY = options?.hopY ?? -24;
  const isFlip = clickCount % 5 === 0;

  gsap.killTweensOf(el);
  gsap
    .timeline({ defaults: { overwrite: "auto" } })
    .to(el, {
      scaleX: 1.24,
      scaleY: 0.76,
      y: Math.abs(hopY) * 0.16,
      duration: 0.08,
      ease: "power2.out",
    })
    .to(el, {
      scaleX: 0.9,
      scaleY: 1.18,
      y: hopY,
      rotation: isFlip ? 360 : tilt,
      duration: 0.22,
      ease: "power2.out",
    })
    .to(el, {
      scaleX: 1,
      scaleY: 1,
      y: 0,
      rotation: isFlip ? 360 : 0,
      duration: 0.65,
      ease: "elastic.out(1.2, 0.45)",
      onComplete: () => {
        if (isFlip) gsap.set(el, { rotation: 0 });
      },
    });
}
