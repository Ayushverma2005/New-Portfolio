import { useEffect, useState, useRef, useCallback } from "react";

interface ScrollAnimationOptions {
  threshold?: number;
  blur?: boolean;
  once?: boolean; // latch visibility so elements don't re-hide
}

const useScrollAnimation = (options: ScrollAnimationOptions = {}) => {
  const { threshold = 0.1, blur = true, once = true } = options;
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const hasBeenVisible = useRef(false);

  const handleIntersection = useCallback(
    ([entry]: IntersectionObserverEntry[]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        hasBeenVisible.current = true;
      } else if (!once) {
        setIsVisible(false);
      }
    },
    [once]
  );

  useEffect(() => {
    // If already latched, skip observer
    if (once && hasBeenVisible.current) return;

    const observer = new IntersectionObserver(handleIntersection, { threshold });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold, handleIntersection, once]);

  const blurClass = blur
    ? isVisible
      ? "blur-0 opacity-100 translate-y-0"
      : "blur-sm opacity-0 translate-y-8"
    : isVisible
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-8";

  return { ref, isVisible, blurClass };
};

export default useScrollAnimation;
