import { useCallback, useLayoutEffect, useRef } from "react";
import { motion, type Transition, type WindowPhase } from "~/utils/motion";
import { fly } from "~/utils/genie";

export function useWindowMotion(
  id: string,
  phase: WindowPhase,
  max: boolean,
  z: number,
  mobile: boolean,
  onPhaseEnd: (id: string, phase: WindowPhase) => void
) {
  const running = useRef<Transition | null>(null);
  const bounce = useRef<Animation | null>(null);
  const beforeRect = useRef<DOMRect | null>(null);

  useLayoutEffect(() => {
    running.current?.setLayer?.(z);
  }, [z]);

  useLayoutEffect(() => {
    return () => {
      running.current?.dispose();
      running.current = null;
      bounce.current?.cancel();
    };
  }, []);

  useLayoutEffect(() => {
    const el = document.getElementById(`window-${id}`);
    const prior = running.current;

    if (phase === "open" || phase === "minimized") {
      beforeRect.current = null;
      if (el) el.inert = false;
      prior?.dispose();
      running.current = null;
      return;
    }

    if (!el) {
      beforeRect.current = null;
      onPhaseEnd(id, phase);
      return;
    }

    const media = window.matchMedia(motion.reduced);
    el.inert = phase === "closing" || phase === "minimizing" || phase === "restoring";
    bounce.current?.cancel();

    let finished = false;
    const done = () => {
      if (finished || el.dataset.phase !== phase) return;
      finished = true;
      if (media.matches) bounce.current?.cancel();
      if (phase === "closing" || phase === "minimizing") {
        const focused = document.activeElement;
        if (focused === document.body || el.contains(focused)) {
          const dockButton = document.querySelector<HTMLElement>(
            `#dock-${id} button, #dock-${id} a`
          );
          dockButton?.focus({ preventScroll: true });
        }
      }
      onPhaseEnd(id, phase);
    };

    if (phase === "restoring" && prior?.reverse && !media.matches) {
      beforeRect.current = null;
      prior.reverse(done);
    } else {
      const priorComputed = prior ? getComputedStyle(el) : null;
      const fromTransform = priorComputed?.transform;
      const fromOpacity = priorComputed?.opacity ?? "1";
      const capturedRect = beforeRect.current;
      beforeRect.current = null;

      prior?.dispose();
      running.current = null;

      if (media.matches || typeof el.animate !== "function" || !el.offsetWidth) {
        done();
        return;
      }

      const computed = getComputedStyle(el);
      const baseTransform = computed.transform === "none" ? "" : computed.transform;
      const liveTransform = baseTransform || "none";
      const currentTransform =
        fromTransform && fromTransform !== "none" ? fromTransform : liveTransform;

      const tween = (
        keys: Keyframe[],
        duration: number,
        easing = motion.easeOut
      ): Transition => {
        const animation = el.animate(keys, { duration, easing, fill: "both" });
        animation.onfinish = done;
        return {
          dispose() {
            animation.onfinish = null;
            animation.cancel();
          },
          reverse:
            phase !== "minimizing"
              ? undefined
              : (callback) => {
                  animation.onfinish = callback;
                  animation.reverse();
                }
        };
      };

      switch (phase) {
        case "opening": {
          if (!prior && !mobile) {
            const dockTarget = document.querySelector<HTMLElement>(
              `#dock-${id} img, #dock-${id} button`
            );
            bounce.current =
              dockTarget?.animate(
                [
                  { translate: "0 0" },
                  { translate: "0 -12%", offset: 0.4 },
                  { translate: "0 0" }
                ],
                { duration: motion.bounce, easing: "ease-in-out" }
              ) ?? null;
          }
          const startFrame: Keyframe = prior
            ? { transform: currentTransform, opacity: fromOpacity }
            : {
                transform: `${baseTransform} translateY(16px) scale(0.92)`.trim(),
                opacity: 0
              };
          const endFrame: Keyframe = {
            transform: `${baseTransform} translateY(0px) scale(1)`.trim(),
            opacity: 1
          };
          running.current = tween([startFrame, endFrame], motion.open);
          break;
        }
        case "maximizing": {
          if (!capturedRect) {
            done();
            break;
          }
          const box = el.getBoundingClientRect();
          if (!box.width || !box.height) {
            done();
            break;
          }
          const dx = capturedRect.x + capturedRect.width / 2 - (box.x + box.width / 2);
          const dy = capturedRect.y + capturedRect.height / 2 - (box.y + box.height / 2);
          const sx = capturedRect.width / box.width;
          const sy = capturedRect.height / box.height;
          const startFrame: Keyframe = {
            transform: `${baseTransform} translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`.trim(),
            opacity: 1
          };
          const endFrame: Keyframe = {
            transform: `${baseTransform} translate(0px, 0px) scale(1, 1)`.trim(),
            opacity: 1
          };
          running.current = tween([startFrame, endFrame], motion.maximize);
          break;
        }
        case "closing": {
          const startFrame: Keyframe = prior
            ? { transform: currentTransform, opacity: fromOpacity }
            : {
                transform: `${baseTransform} translateY(0px) scale(1)`.trim(),
                opacity: 1
              };
          // Smoothly sink down and scale inward while fading out until unmount.
          const endFrame: Keyframe = {
            transform: `${baseTransform} translateY(42px) scale(0.84)`.trim(),
            opacity: 0
          };
          running.current = tween([startFrame, endFrame], motion.close, motion.closeEase);
          break;
        }
        case "minimizing":
        case "restoring": {
          const restore = phase === "restoring";
          const box = el.getBoundingClientRect();
          const iconEl =
            document.querySelector<HTMLElement>(`#dock-${id} img`) ??
            document.querySelector<HTMLElement>(`#dock-${id}`);
          const icon = iconEl?.getBoundingClientRect();
          const sinkFrame: Keyframe =
            icon && icon.width > 0
              ? {
                  transform: `${baseTransform} translate(${
                    icon.x + icon.width / 2 - (box.x + box.width / 2)
                  }px, ${
                    icon.y + icon.height / 2 - (box.y + box.height / 2)
                  }px) scale(${icon.width / box.width}, ${icon.height / box.height})`.trim(),
                  opacity: 0
                }
              : {
                  transform: `${baseTransform} translateY(42px) scale(0.84)`.trim(),
                  opacity: 0
                };
          const restFrame: Keyframe = {
            transform: `${baseTransform} translate(0px, 0px) scale(1, 1)`.trim(),
            opacity: 1
          };
          const startFrame: Keyframe = prior
            ? { transform: currentTransform, opacity: fromOpacity }
            : restFrame;
          const fallback = () =>
            tween(restore ? [sinkFrame, restFrame] : [startFrame, sinkFrame], motion.fallback);

          running.current =
            !mobile && icon && icon.width > 0
              ? fly(el, box, icon, restore, done, fallback)
              : fallback();
          break;
        }
      }
    }

    window.addEventListener("resize", done);
    media.addEventListener("change", done);
    return () => {
      finished = true;
      el.inert = false;
      window.removeEventListener("resize", done);
      media.removeEventListener("change", done);
    };
  }, [id, phase, max, mobile, onPhaseEnd]);

  return useCallback(() => {
    beforeRect.current = document.getElementById(`window-${id}`)?.getBoundingClientRect() ?? null;
  }, [id]);
}
