import { useEffect } from "react";
import { useLocation } from "react-router";

const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return;
    }

    const rawId = hash.slice(1);
    let targetId = rawId;
    try {
      targetId = decodeURIComponent(rawId);
    } catch {
      targetId = rawId;
    }
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";

    // Wait two frames so the incoming route's full layout settles before scrolling to the anchor.
    let innerFrameId = 0;
    const frameId = window.requestAnimationFrame(() => {
      innerFrameId = window.requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({
          behavior,
          block: "start",
        });
      });
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      window.cancelAnimationFrame(innerFrameId);
    };
  }, [pathname, hash, key]);

  return null;
};

export default ScrollManager;
