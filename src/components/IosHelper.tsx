import { useContext, useEffect, useRef } from 'react';

import { MetronomeContext } from '../context/MetronomeContext';
import silence from '../utils/silence';

export default function IosHelper() {
  const { isPlaying, setIsPlaying } = useContext(MetronomeContext);
  const ref = useRef<HTMLAudioElement>(null);
  
  useEffect(() => {
    const onVisChange = () => {
      if (document.visibilityState === "hidden") setIsPlaying(false);
    };
    if (window.navigator.userAgent.includes("iPhone")) {
      document.addEventListener("visibilitychange", onVisChange);
    }
    return () => {
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, [isPlaying, setIsPlaying]);

  useEffect(() => {
    if (ref.current === null) return;
    if (isPlaying) ref.current.play();
    else ref.current.pause();
  }, [isPlaying]);

  return (
    <audio
      ref={ref}
      className="hidden"
      x-webkit-airplay="deny"
      src={isPlaying ? silence : "."}
      preload="auto"
      loop
    />
  );
}