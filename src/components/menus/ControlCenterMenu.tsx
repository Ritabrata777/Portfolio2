import React from "react";
import Slider from "react-rangeslider";
import "react-rangeslider/lib/index.css";
import type { MusicTrackData } from "~/types";

interface SliderProps {
  iconClass: string;
  value: number;
  setValue: (value: number) => void;
}

const SliderComponent = ({ iconClass, value, setValue }: SliderProps) => (
  <div className="slider flex">
    <div className="size-7 flex-center bg-c-100" border="t l b c-300 rounded-l-full">
      <span className={iconClass} text="xs c-500" />
    </div>
    <Slider
      min={1}
      max={100}
      value={value}
      tooltip={false}
      orientation="horizontal"
      onChange={(v: number) => setValue(v)}
    />
  </div>
);

const TrackButtonIcon = ({
  children,
  className = "size-4"
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const PreviousIcon = () => (
  <TrackButtonIcon>
    <path
      d="M11 3.5 5.5 8l5.5 4.5V3.5Zm-6 0h1v9H5v-9Z"
      fill="currentColor"
    />
  </TrackButtonIcon>
);

const NextIcon = () => (
  <TrackButtonIcon>
    <path
      d="M5 12.5 10.5 8 5 3.5v9Zm6 0h-1v-9h1v9Z"
      fill="currentColor"
    />
  </TrackButtonIcon>
);

const PlayIcon = () => (
  <TrackButtonIcon className="size-4.5">
    <path d="M5 3.5 12 8l-7 4.5v-9Z" fill="currentColor" />
  </TrackButtonIcon>
);

const PauseIcon = () => (
  <TrackButtonIcon className="size-4.5">
    <path d="M4.5 3.5h2.5v9H4.5v-9Zm4.5 0h2.5v9H9v-9Z" fill="currentColor" />
  </TrackButtonIcon>
);

interface CCMProps {
  toggleControlCenter: () => void;
  toggleAudio: (target?: boolean) => void;
  setBrightness: (value: number) => void;
  setKeyboardBrightness: (value: number) => void;
  setVolume: (value: number) => void;
  track: MusicTrackData;
  changeTrack: (direction: "prev" | "next") => void;
  playing: boolean;
  btnRef: React.RefObject<HTMLDivElement>;
}

export default function ControlCenterMenu({
  toggleControlCenter,
  toggleAudio,
  setBrightness,
  setKeyboardBrightness,
  setVolume,
  track,
  changeTrack,
  playing,
  btnRef
}: CCMProps) {
  const controlCenterRef = useRef<HTMLDivElement>(null);
  const { dark, wifi, brightness, keyboardBrightness, bluetooth, airdrop, fullscreen, volume } = useStore(
    (state) => ({
      dark: state.dark,
      wifi: state.wifi,
      brightness: state.brightness,
      keyboardBrightness: state.keyboardBrightness,
      bluetooth: state.bluetooth,
      airdrop: state.airdrop,
      fullscreen: state.fullscreen,
      volume: state.volume
    })
  );
  const { toggleWIFI, toggleBluetooth, toggleAirdrop, toggleDark, toggleFullScreen } =
    useStore((state) => ({
      toggleWIFI: state.toggleWIFI,
      toggleBluetooth: state.toggleBluetooth,
      toggleAirdrop: state.toggleAirdrop,
      toggleDark: state.toggleDark,
      toggleFullScreen: state.toggleFullScreen
    }));

  useClickOutside(controlCenterRef, toggleControlCenter, [btnRef]);

  const toggleKeyboardBrightness = () => {
    const nextValue = keyboardBrightness >= 95 ? 0 : Math.min(keyboardBrightness + 25, 100);
    setKeyboardBrightness(nextValue);
  };

  const keyboardLevel =
    keyboardBrightness === 0 ? "Off" : `${Math.round(keyboardBrightness)}%`;

  return (
    <div
      className="control-center w-80 h-[29rem] max-w-full shadow-menu p-2.5 text-c-black bg-c-100/70"
      pos="fixed top-9.5 right-0 sm:right-1.5"
      border="~ menu rounded-2xl"
      grid="~ cols-4 rows-6 gap-2"
      ref={controlCenterRef}
    >
      <div className="cc-grid row-span-2 col-span-2 p-2 flex flex-col justify-around">
        <div className="hstack space-x-2">
          <div className={`${wifi ? "cc-btn" : "cc-btn-active"}`} onClick={toggleWIFI}>
            <span className="i-material-symbols:wifi text-base" />
          </div>
          <div p="t-0.5">
            <div className="font-medium leading-4">Wi-Fi</div>
            <div className="cc-text">{wifi ? "Home" : "Off"}</div>
          </div>
        </div>
        <div className="hstack space-x-2">
          <div
            className={`${bluetooth ? "cc-btn" : "cc-btn-active"}`}
            onClick={toggleBluetooth}
          >
            <span className="i-charm:bluetooth text-base" />
          </div>
          <div p="t-0.5">
            <div className="font-medium leading-4">Bluetooth</div>
            <div className="cc-text">{bluetooth ? "On" : "Off"}</div>
          </div>
        </div>
        <div className="hstack space-x-2">
          <div
            className={`${airdrop ? "cc-btn" : "cc-btn-active"}`}
            onClick={toggleAirdrop}
          >
            <span className="i-material-symbols:rss-feed-rounded text-base" />
          </div>
          <div p="t-0.5">
            <div className="font-medium leading-4">AirDrop</div>
            <div className="cc-text">{airdrop ? "Contacts Only" : "Off"}</div>
          </div>
        </div>
      </div>
      <div className="cc-grid col-span-2 p-2 hstack space-x-3">
        <div className={`${dark ? "cc-btn" : "cc-btn-active"}`} onClick={toggleDark}>
          {dark ? (
            <span className="i-ion:moon text-base" />
          ) : (
            <span className="i-ion:sunny text-base" />
          )}
        </div>
        <div font-medium>{dark ? "Dark Mode" : "Light Mode"}</div>
      </div>
      <div
        className="cc-grid flex-center flex-col cursor-default"
        onClick={toggleKeyboardBrightness}
      >
        <span className="i-bi:brightness-alt-high text-xl" />
        <span text="xs center" font="leading-3.5">
          Keyboard Glow
        </span>
        <span className="mt-1" text="xs c-500 center">
          UI only · {keyboardLevel}
        </span>
      </div>
      <div
        className="cc-grid flex-center flex-col cursor-default"
        onClick={() => toggleFullScreen(!fullscreen)}
      >
        {fullscreen ? (
          <span className="i-bi:fullscreen-exit text-base" />
        ) : (
          <span className="i-bi:fullscreen text-base" />
        )}
        <span text="xs center" font="leading-3.5" m="t-1.5">
          {fullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
        </span>
      </div>
      <div className="cc-grid col-span-4 px-2.5 py-2 space-y-1 flex flex-col justify-around">
        <span className="font-medium ml-0.5">Keyboard Glow</span>
        <SliderComponent
          iconClass="i-bi:brightness-alt-high"
          value={keyboardBrightness}
          setValue={setKeyboardBrightness}
        />
      </div>
      <div className="cc-grid col-span-4 px-2.5 py-2 space-y-1 flex flex-col justify-around">
        <span className="font-medium ml-0.5">Display</span>
        <SliderComponent iconClass="i-ion:sunny" value={brightness} setValue={setBrightness} />
      </div>
      <div className="cc-grid col-span-4 px-2.5 py-2 space-y-1 flex flex-col justify-around">
        <span className="font-medium ml-0.5">Sound</span>
        <SliderComponent iconClass="i-ion:volume-high" value={volume} setValue={setVolume} />
      </div>
      <div className="cc-grid col-span-4 hstack space-x-2.5" p="y-2 l-2 r-4">
        <img className="w-12 rounded-lg" src={track.cover} alt={`${track.title} cover art`} />
        <div flex-1>
          <div className="font-medium">{track.title}</div>
          <div className="cc-text">{track.artist}</div>
        </div>
        <div className="hstack space-x-1.5">
          <button
            type="button"
            className="size-8 flex-center rounded-full text-lg text-c-black/70 transition hover:bg-c-black/8 hover:text-c-black"
            onClick={() => changeTrack("prev")}
            aria-label="Previous song"
          >
            <PreviousIcon />
          </button>
          <button
            type="button"
            className="size-9 flex-center rounded-full text-2xl text-c-black transition hover:bg-c-black/8"
            onClick={() => toggleAudio(!playing)}
            aria-label={playing ? "Pause song" : "Play song"}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button
            type="button"
            className="size-8 flex-center rounded-full text-lg text-c-black/70 transition hover:bg-c-black/8 hover:text-c-black"
            onClick={() => changeTrack("next")}
            aria-label="Next song"
          >
            <NextIcon />
          </button>
        </div>
      </div>
    </div>
  );
}
