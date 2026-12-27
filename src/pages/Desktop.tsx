import React from "react";
import { apps, wallpapers } from "~/configs";
import { minMarginY, isCompactScreen } from "~/utils";
import { motion, type WindowPhase } from "~/utils/motion";
import type { MacActions } from "~/types";

interface DesktopState {
  appPhases: {
    [key: string]: WindowPhase | undefined;
  };
  appsZ: {
    [key: string]: number;
  };
  maxApps: {
    [key: string]: boolean;
  };
  maxZ: number;
  showLaunchpad: boolean;
  currentTitle: string;
  hideDockAndTopbar: boolean;
  spotlight: boolean;
}

const desktopShortcuts = [
  {
    id: "certificates",
    title: "Certificates",
    img: "img/icons/certificates-folder.svg"
  }
];

const DesktopShortcut = ({
  id,
  title,
  img,
  openApp
}: {
  id: string;
  title: string;
  img: string;
  openApp: (id: string) => void;
}) => {
  return (
    <button
      type="button"
      className="absolute right-5 top-12 z-0 flex w-22 flex-col items-center rounded-2xl px-2 py-2 text-white/95 transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40 cursor-pointer"
      onClick={(e) => {
        e.stopPropagation();
        openApp(id);
      }}
      onDoubleClick={() => openApp(id)}
      aria-label={`Open ${title}`}
    >
      <img src={img} alt="" className="w-16 object-contain drop-shadow-[0_10px_16px_rgba(0,0,0,0.28)]" />
      <span className="mt-1.5 text-center text-xs font-medium leading-4 [text-shadow:0_2px_8px_rgba(0,0,0,0.65)]">
        {title}
      </span>
    </button>
  );
};

export default function Desktop(props: MacActions) {
  const { winHeight, isMobile } = useWindowSize();
  const [state, setState] = useState({
    appPhases: {},
    appsZ: {},
    maxApps: {},
    maxZ: 2,
    showLaunchpad: false,
    currentTitle: "Finder",
    hideDockAndTopbar: false,
    spotlight: false
  } as DesktopState);

  const [spotlightBtnRef, setSpotlightBtnRef] =
    useState<React.RefObject<HTMLDivElement> | null>(null);

  const { dark, brightness, keyboardBrightness } = useStore((state) => ({
    dark: state.dark,
    brightness: state.brightness,
    keyboardBrightness: state.keyboardBrightness
  }));

  const getAppsData = (): void => {
    const appPhases: DesktopState["appPhases"] = {};
    const appsZ: DesktopState["appsZ"] = {};
    const maxApps: DesktopState["maxApps"] = {};

    apps.forEach((app) => {
      if (app.show) appPhases[app.id] = "open";
      appsZ[app.id] = 2;
      maxApps[app.id] = false;
    });

    setState((previous) => ({
      ...previous,
      appPhases,
      appsZ,
      maxApps
    }));
  };

  useEffect(() => {
    getAppsData();
  }, []);

  const toggleLaunchpad = (target: boolean): void => {
    if (isCompactScreen()) {
      setState((previous) => ({ ...previous, showLaunchpad: target }));
      return;
    }
    const r = document.querySelector(`#launchpad`) as HTMLElement;
    if (target) {
      r.style.transform = "scale(1)";
      r.style.transition = "ease-in 0.2s";
    } else {
      r.style.transform = "scale(1.1)";
      r.style.transition = "ease-out 0.2s";
    }

    setState({ ...state, showLaunchpad: target });
  };

  const toggleSpotlight = (): void => {
    setState({ ...state, spotlight: !state.spotlight });
  };

  const setAppMax = (id: string, target?: boolean): void => {
    setState((previous) => {
      const phase = previous.appPhases[id];
      if (!phase || phase === "closing" || phase === "minimizing" || phase === "restoring") {
        return previous;
      }
      const nextValue = target === undefined ? !previous.maxApps[id] : target;
      if (nextValue === Boolean(previous.maxApps[id])) return previous;
      const maxApps = { ...previous.maxApps, [id]: nextValue };
      const hideDockAndTopbar = Object.keys(maxApps).some(
        (appId) => Boolean(previous.appPhases[appId]) && maxApps[appId]
      );
      return {
        ...previous,
        appPhases: {
          ...previous.appPhases,
          [id]: isCompactScreen() ? phase : "maximizing"
        },
        maxApps,
        hideDockAndTopbar
      };
    });
  };

  const minimizeApp = (id: string): void => {
    setState((previous) => {
      const phase = previous.appPhases[id];
      if (!phase || phase === "closing" || phase === "minimizing" || phase === "minimized") {
        return previous;
      }
      return {
        ...previous,
        appPhases: { ...previous.appPhases, [id]: "minimizing" }
      };
    });
  };

  const commitClosedApp = (previous: DesktopState, id: string): DesktopState => {
    const appPhases = { ...previous.appPhases };
    delete appPhases[id];
    const maxApps = { ...previous.maxApps, [id]: false };
    const hideDockAndTopbar = Object.keys(maxApps).some(
      (appId) => Boolean(appPhases[appId]) && maxApps[appId]
    );
    return {
      ...previous,
      appPhases,
      maxApps,
      hideDockAndTopbar
    };
  };

  const onPhaseEnd = useCallback((id: string, expectedPhase: WindowPhase): void => {
    setState((previous) => {
      if (previous.appPhases[id] !== expectedPhase) return previous;
      if (expectedPhase === "closing") {
        return commitClosedApp(previous, id);
      }
      if (expectedPhase === "minimizing") {
        return {
          ...previous,
          appPhases: { ...previous.appPhases, [id]: "minimized" }
        };
      }
      if (expectedPhase === "opening" || expectedPhase === "restoring" || expectedPhase === "maximizing") {
        return {
          ...previous,
          appPhases: { ...previous.appPhases, [id]: "open" }
        };
      }
      return previous;
    });
  }, []);

  const closeApp = (id: string): void => {
    setState((previous) => {
      const phase = previous.appPhases[id];
      if (!phase || phase === "closing") return previous;

      const reducedMotion =
        typeof window !== "undefined" && window.matchMedia(motion.reduced).matches;

      if (phase === "minimized" || reducedMotion) {
        return commitClosedApp(previous, id);
      }

      return {
        ...previous,
        appPhases: { ...previous.appPhases, [id]: "closing" }
      };
    });
  };

  const openApp = (id: string): void => {
    const currentApp = apps.find((app) => app.id === id);
    if (currentApp === undefined) {
      throw new TypeError(`App ${id} is undefined.`);
    }

    setState((previous) => {
      const currentPhase = previous.appPhases[id];
      const nextPhase: WindowPhase =
        !currentPhase || currentPhase === "closing"
          ? "opening"
          : currentPhase === "minimized" || currentPhase === "minimizing"
            ? "restoring"
            : currentPhase;
      const maxZ = previous.maxZ + 1;
      return {
        ...previous,
        appPhases: { ...previous.appPhases, [id]: nextPhase },
        appsZ: { ...previous.appsZ, [id]: maxZ },
        maxZ,
        currentTitle: currentApp.title,
        showLaunchpad: false
      };
    });
  };

  const showApps = apps.reduce<{ [key: string]: boolean }>((acc, app) => {
    acc[app.id] = Boolean(state.appPhases[app.id]);
    return acc;
  }, {});

  const minimizedApps = apps.reduce<{ [key: string]: boolean }>((acc, app) => {
    acc[app.id] = state.appPhases[app.id] === "minimized";
    return acc;
  }, {});

  const renderAppWindows = () => {
    return apps.map((app) => {
      const phase = state.appPhases[app.id];
      if (app.desktop && phase) {
        const props = {
          id: app.id,
          title: app.title,
          width: app.width,
          height: app.height,
          minWidth: app.minWidth,
          minHeight: app.minHeight,
          aspectRatio: app.aspectRatio,
          x: app.x,
          y: app.y,
          z: state.appsZ[app.id],
          max: state.maxApps[app.id],
          phase,
          close: closeApp,
          onPhaseEnd,
          setMax: setAppMax,
          setMin: minimizeApp,
          focus: openApp
        };

        return (
          <AppWindow key={`desktop-app-${app.id}`} {...props}>
            {app.content}
          </AppWindow>
        );
      } else {
        return <div key={`desktop-app-${app.id}`} />;
      }
    });
  };

  return (
    <div
      className="portfolio-desktop size-full overflow-hidden bg-center bg-cover"
      style={{
        height: isMobile ? winHeight : "100%",
        backgroundImage: `url(${dark ? wallpapers.night : wallpapers.day})`,
        filter: `brightness( ${(brightness as number) * 0.7 + 50}% )`
      }}
    >
      {/* Top Menu Bar */}
      <TopBar
        title={state.currentTitle}
        setLogin={props.setLogin}
        shutMac={props.shutMac}
        sleepMac={props.sleepMac}
        restartMac={props.restartMac}
        toggleSpotlight={toggleSpotlight}
        hide={state.hideDockAndTopbar}
        setSpotlightBtnRef={setSpotlightBtnRef}
      />

      {/* Desktop Apps */}
      <div className="window-bound z-10 absolute" style={{ top: minMarginY }}>
        {renderAppWindows()}
      </div>

      {desktopShortcuts.map((shortcut) => (
        <DesktopShortcut
          key={`desktop-shortcut-${shortcut.id}`}
          id={shortcut.id}
          title={shortcut.title}
          img={shortcut.img}
          openApp={openApp}
        />
      ))}

      {/* Spotlight */}
      {state.spotlight && (
        <Spotlight
          openApp={openApp}
          toggleLaunchpad={toggleLaunchpad}
          toggleSpotlight={toggleSpotlight}
          btnRef={spotlightBtnRef as React.RefObject<HTMLDivElement>}
        />
      )}

      {/* Launchpad */}
      <Launchpad show={state.showLaunchpad} toggleLaunchpad={toggleLaunchpad} openApp={openApp} />

      {/* Simulated keyboard backlight */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center">
        <div
          className="transition-all duration-200 ease-out"
          style={{
            width: "min(56rem, 92vw)",
            height: `${40 + keyboardBrightness * 0.4}px`,
            marginBottom: "3.25rem",
            opacity: Math.max(keyboardBrightness / 100, 0.05),
            borderRadius: "999px",
            background:
              "radial-gradient(ellipse at center, rgba(245, 248, 255, 0.38) 0%, rgba(235, 242, 255, 0.22) 28%, rgba(235, 242, 255, 0.08) 55%, rgba(235, 242, 255, 0) 100%)",
            filter: `blur(${18 + keyboardBrightness * 0.18}px)`
          }}
        />
      </div>

      {/* Dock */}
      <Dock
        open={openApp}
        showApps={showApps}
        minimizedApps={minimizedApps}
        showLaunchpad={state.showLaunchpad}
        toggleLaunchpad={toggleLaunchpad}
        hide={state.hideDockAndTopbar}
      />
    </div>
  );
}
