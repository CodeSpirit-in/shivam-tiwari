import { useEffect, useRef } from "react";

const CARD = ".fx-card";
const PRESSABLE = ".fx-card, .fx-btn";

/**
 * One set of delegated pointer listeners that drives every `.fx-card` / `.fx-btn`:
 * mouse -> spotlight, tilt and a soft page glow; touch -> spotlight, press and ripple.
 */
export function InteractiveEffects() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active: HTMLElement | null = null;
    let pressed: HTMLElement | null = null;
    let frame = 0;
    let lastMove: PointerEvent | null = null;

    const closest = (event: PointerEvent, selector: string) =>
      event.target instanceof Element ? event.target.closest<HTMLElement>(selector) : null;

    const deactivate = () => {
      if (!active) return;
      delete active.dataset.active;
      active.style.removeProperty("--rx");
      active.style.removeProperty("--ry");
      active = null;
    };

    const activate = (card: HTMLElement | null, event: PointerEvent) => {
      if (card !== active) deactivate();
      if (!card) return;
      active = card;

      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.dataset.active = "";
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);

      const canTilt =
        event.pointerType === "mouse" &&
        !reducedMotion.matches &&
        !card.classList.contains("fx-flat");
      if (canTilt) {
        // Wide cards tilt less, so their edges never swing too far.
        const max = Math.min(10, 4200 / rect.width);
        card.style.setProperty("--rx", `${(0.5 - y / rect.height) * max}deg`);
        card.style.setProperty("--ry", `${(x / rect.width - 0.5) * max}deg`);
      }
    };

    const moveGlow = (event: PointerEvent) => {
      glow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      glow.dataset.visible = "";
    };

    const ripple = (element: HTMLElement, event: PointerEvent) => {
      if (reducedMotion.matches) return;
      const rect = element.getBoundingClientRect();
      const at = `${event.clientX - rect.left}px ${event.clientY - rect.top}px`;
      const radius = Math.hypot(rect.width, rect.height);
      element.animate(
        [
          { clipPath: `circle(0px at ${at})`, opacity: 0.55 },
          { clipPath: `circle(${radius}px at ${at})`, opacity: 0 },
        ],
        { duration: 700, easing: "ease-out", pseudoElement: "::after" },
      );
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      lastMove = event;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!lastMove) return;
        moveGlow(lastMove);
        activate(closest(lastMove, CARD), lastMove);
      });
    };

    const onDown = (event: PointerEvent) => {
      const target = closest(event, PRESSABLE);
      if (target) ripple(target, event);
      if (event.pointerType === "mouse") return;
      moveGlow(event);
      activate(closest(event, CARD), event);
      if (target) {
        pressed = target;
        target.dataset.pressed = "";
      }
    };

    // Also runs on pointercancel, which is how a touch turns into a scroll.
    const onRelease = (event: PointerEvent) => {
      if (pressed) delete pressed.dataset.pressed;
      pressed = null;
      if (event.pointerType === "mouse") return;
      delete glow.dataset.visible;
      deactivate();
    };

    const onLeave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      delete glow.dataset.visible;
      deactivate();
    };

    const root = document.documentElement;
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onRelease);
    window.addEventListener("pointercancel", onRelease);
    root.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onRelease);
      window.removeEventListener("pointercancel", onRelease);
      root.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div className="fx-ambient" />
      <div className="scroll-progress" />
      <div ref={glowRef} className="fx-glow" />
    </div>
  );
}
