import React from "react";
import styles from "../styles/Home.module.css";

// Silent preview that plays only while on screen, and can always be paused.
export default function Clip({ src, poster, label }) {
  const ref = React.useRef(null);
  const wanted = React.useRef(true);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => {
    const video = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) wanted.current = false;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && wanted.current) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 }
    );
    watcher.observe(video);
    return () => watcher.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    wanted.current = video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className={styles.clip}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        width={540}
        height={960}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" onClick={toggle}>
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}
