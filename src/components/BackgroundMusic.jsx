import { useEffect, useRef, useState } from "react";

export default function BackgroundMusic({ play }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!play || !audioRef.current) return;

    audioRef.current.volume = 0;
    audioRef.current.loop = true;

    audioRef.current.play().then(() => {
      setPlaying(true);

      // smooth fade in
      let v = 0;
      const fade = setInterval(() => {
        v += 0.01;
        audioRef.current.volume = Math.min(v, 0.25);
        if (v >= 0.25) clearInterval(fade);
      }, 40);
    });
  }, [play]);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setPlaying(!playing);
  };

  return (
    <>
      <audio ref={audioRef} src="/bg.mp3" />

      {play && (
        <button
          onClick={toggleMusic}
          className="fixed bottom-6 right-6 z-50 opacity-70 hover:opacity-100"
        >
          {playing ? "🔊 Music On" : "🔇 Music Off"}
        </button>
      )}
    </>
  );
}