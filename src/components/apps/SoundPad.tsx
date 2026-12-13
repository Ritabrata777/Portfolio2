import { useEffect, useRef, useState } from "react";
import "./sound-pad.css";
import { hits } from "./sound-pad-hits";

const keys = "qwerasdfzxcv";
const names = ["Kick", "Snare", "Hat", "Tom", "C", "E♭", "G", "B♭", "Zap", "Bubble", "Boing", "Chime"];

function strike(ctx: AudioContext, index: number, volume: number) {
  const now = ctx.currentTime;
  function voice(from: number, to: number, duration: number, level: number, delay = 0) {
    const start = now + delay;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(level * volume, start + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    gain.connect(ctx.destination);
    if (!from) {
      const noise = ctx.createBufferSource();
      noise.buffer = ctx.createBuffer(1, Math.ceil(duration * ctx.sampleRate), ctx.sampleRate);
      const samples = noise.buffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = to;
      noise.connect(filter).connect(gain);
      noise.start(start);
      return;
    }
    const osc = ctx.createOscillator();
    osc.type = index >= 4 && index <= 7 ? "triangle" : "sine";
    osc.frequency.setValueAtTime(from, start);
    osc.frequency.exponentialRampToValueAtTime(to, start + duration * 0.38);
    osc.connect(gain);
    osc.start(start);
    osc.stop(start + duration);
  }

  switch (index) {
    case 0: return voice(160, 44, .48, .42);
    case 1: voice(190, 130, .16, .15); return voice(0, 900, .29, .32);
    case 2: return voice(0, 6500, .11, .28);
    case 3: return voice(240, 105, .55, .32);
    case 8: return voice(1550, 80, .38, .19);
    case 9: return voice(340, 1050, .22, .2);
    case 10:
      voice(130, 530, .32, .23);
      return voice(530, 180, .46, .14, .12);
    case 11:
      return [659, 988, 1318].forEach((hz, i) => voice(hz, hz, 1.3, .12, i * .09));
    default: {
      const hz = [261.63, 311.13, 392, 466.16][index - 4];
      voice(hz, hz, 1, .22);
      voice(hz * 2, hz * 2, .45, .055);
    }
  }
}

const recordings = [
  { file: "afterglow", title: "Afterglow", bpm: 84 },
  { file: "bubble-tea", title: "Bubble Tea", bpm: 108 },
  { file: "night-train", title: "Night Train", bpm: 132 }
];

export default function SoundPad() {
  const player = useRef<HTMLAudioElement>(null);
  const [track, setTrack] = useState(recordings[0]);
  const audio = useRef<AudioContext | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [level, setLevel] = useState(70);
  const [error, setError] = useState(false);
  const volume = useStore((state) => state.volume);

  useEffect(() => () => { void audio.current?.close(); }, []);
  useEffect(() => {
    if (player.current) player.current.volume = level * volume / 10000;
  }, [level, volume]);

  function tap(index: number) {
    const pad = grid.current?.children[index];
    if (!pad) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    pad.animate([
      {
        transform: reduced ? "none" : "translateY(3px) scale(.92)",
        filter: "brightness(1.35)",
        boxShadow: "var(--pad-glow)"
      },
      { transform: "none", filter: "brightness(1)" }
    ], { duration: 165, easing: "ease-in-out" });
  }

  useEffect(() => {
    const audio = player.current;
    if (!audio) return;
    const events = hits[track.file];
    let frame = 0;
    let cursor = 0;

    function update() {
      if (!audio || audio.paused || audio.seeking || audio.ended) return;
      const now = audio.currentTime * 1000;
      while (cursor < events.length && events[cursor][0] <= now) {
        const [time, chord] = events[cursor++];
        // Skip stale beats after a background tab resumes.
        if (now - time < 90) {
          for (const key of chord) tap(keys.indexOf(key));
        }
      }
      frame = requestAnimationFrame(update);
    }

    function stop() {
      cancelAnimationFrame(frame);
    }
    function start() {
      stop();
      cursor = 0;
      update();
    }
    audio.addEventListener("playing", start);
    audio.addEventListener("seeked", start);
    audio.addEventListener("pause", stop);
    audio.addEventListener("waiting", stop);
    return () => {
      stop();
      audio.removeEventListener("playing", start);
      audio.removeEventListener("seeked", start);
      audio.removeEventListener("pause", stop);
      audio.removeEventListener("waiting", stop);
    };
  }, [track]);

  function play(index: number) {
    tap(index);
    if (!level || !volume) return;
    try {
      const ctx = audio.current ??= new AudioContext();
      setError(false);
      if (ctx.state !== "running") void ctx.resume().catch(() => setError(true));
      strike(ctx, index, level * volume / 10000);
    } catch {
      setError(true);
    }
  }

  return (
    <div className="sound-pad" onKeyDown={(event) => {
      if (event.ctrlKey || event.altKey || event.metaKey ||
          event.target instanceof HTMLSelectElement) return;
      const index = keys.indexOf(event.key.toLowerCase());
      if (index >= 0 && !event.repeat) play(index);
    }}>
      <header>
        <strong>Sound Pad</strong>
        <label>Vol <input type="range" aria-label="Pad volume" value={level}
          onChange={(event) => setLevel(event.target.valueAsNumber)} /> {level}%</label>
      </header>
      <div className="sound-grid" ref={grid}>
        {names.map((name, i) => (
          <button key={name} type="button" autoFocus={i === 0} aria-keyshortcuts={keys[i]}
            onPointerDown={(event) => {
              if (event.button === 0) play(i);
            }}
            onClick={(event) => { if (event.detail === 0) play(i); }}>
            <kbd>{keys[i].toUpperCase()}</kbd>
            {name}
          </button>
        ))}
      </div>
      <section className="pad-recordings">
        <label>
          Made with these pads
          <select aria-label="Recording" value={track.file} onChange={(event) => {
            const next = recordings.find((item) => item.file === event.target.value);
            if (!next) return;
            setTrack(next);
            setError(false);
          }}>
            {recordings.map(({ file, title, bpm }) => (
              <option key={file} value={file}>{title} · {bpm} BPM</option>
            ))}
          </select>
        </label>
        <audio ref={player} controls preload="metadata" aria-label={track.title}
          src={`/soundpad/${track.file}.mp3`} onError={() => setError(true)}
          onPlaying={() => setError(false)} />
      </section>
      <footer role="status">{error ? "Audio unavailable" : !volume ? "Unmute in Control Center" :
        !level ? "Pad volume muted" : "Tap a pad or press its key"}</footer>
    </div>
  );
}
