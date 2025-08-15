import { useEffect, useState } from "react";
import LocomotiveScroll from "locomotive-scroll";

export function useLocomotiveScroll(containerRef: React.RefObject<HTMLElement>) {
  const [scroll, setScroll] = useState<LocomotiveScroll | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const locoScroll = new LocomotiveScroll({
      el: containerRef.current,
      smooth: true,
      multiplier: 1,
      // add more options if needed
    });

    setScroll(locoScroll);

    return () => {
      locoScroll.destroy();
      setScroll(null);
    };
  }, [containerRef]);

  return scroll;
}
