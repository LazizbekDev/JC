import { useEffect } from "react";

export default function MusicController({ audioRef }) {
  useEffect(() => {
    let v = 0;
    const fade = setInterval(() => {
      v += 0.01;
      audioRef.current.volume = Math.min(v, 0.25);
      if (v >= 0.25) clearInterval(fade);
    }, 40);
  }, []);

  return (
    <button
      onClick={() =>
        audioRef.current.paused
          ? audioRef.current.play()
          : audioRef.current.pause()
      }
      className="fixed bottom-6 right-6 z-50"
    >
      🎵
    </button>
  );
}