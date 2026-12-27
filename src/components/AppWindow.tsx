import React, { Suspense } from "react";
import { Rnd } from "react-rnd";
import { minMarginX, minMarginY, appBarHeight } from "~/utils";
import type { WindowPhase } from "~/utils/motion";
import { useWindowMotion } from "~/hooks/useWindowMotion";

const FullIcon = ({ size }: { size: number }) => (
  <svg
    className="icon"
    viewBox="0 0 13 13"
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    fillRule="evenodd"
    clipRule="evenodd"
    strokeLinejoin="round"
    strokeMiterlimit={2}
  >
    <path d="M9.26 12.03L.006 2.73v9.3H9.26zM2.735.012l9.3 9.3v-9.3h-9.3z" />
  </svg>
);

const ExitFullIcon = ({ size }: { size: number }) => (
  <svg
    className="icon"
    viewBox="0 0 19 19"
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    fillRule="evenodd"
    clipRule="evenodd"
    strokeLinejoin="round"
    strokeMiterlimit={2}
  >
    <path d="M18.373 9.23L9.75.606V9.23h8.624zM.6 9.742l8.623 8.624V9.742H.599z" />
  </svg>
);

interface TrafficProps {
  id: string;
  max: boolean;
  aspectRatio?: number;
  setMax: (id: string, target?: boolean) => void;
  setMin: (id: string) => void;
  close: (id: string) => void;
}

interface WindowProps extends TrafficProps {
  title: string;
  phase: WindowPhase;
  width?: number;
  height?: number;
  minWidth?: number;
  minHeight?: number;
  x?: number;
  y?: number;
  z: number;
  focus: (id: string) => void;
  onPhaseEnd: (id: string, phase: WindowPhase) => void;
  children: React.ReactNode;
}

interface WindowState {
  width: number;
  height: number;
  x: number;
  y: number;
}

const TrafficLights = ({ id, close, aspectRatio, max, setMax, setMin }: TrafficProps) => {
  const disableMax = aspectRatio !== undefined;

  const closeWindow = (e: React.MouseEvent | React.TouchEvent): void => {
    e.stopPropagation();
    close(id);
  };

  return (
    <div className="traffic-lights flex flex-row absolute left-0 space-x-2 pl-2 mt-1.5">
      <button
        className="window-btn bg-red-500 dark:bg-red-400"
        aria-label="Close window"
        onClick={closeWindow}
      >
        <span className="icon i-gg:close text-[9px]" />
      </button>
      <button
        className={`window-btn ${max ? "bg-c-400" : "bg-yellow-500 dark:bg-yellow-400"}`}
        onClick={() => setMin(id)}
        aria-label="Minimize window"
        disabled={max}
      >
        <span className={`icon i-fe:minus text-[10px] ${max ? "invisible" : ""}`} />
      </button>
      <button
        className={`window-btn ${
          disableMax ? "bg-c-400" : "bg-green-500 dark:bg-green-400"
        }`}
        onClick={() => setMax(id)}
        aria-label="Toggle fullscreen"
        disabled={disableMax}
      >
        {!disableMax && (max ? <ExitFullIcon size={9} /> : <FullIcon size={6} />)}
      </button>
    </div>
  );
};

const Window = (props: WindowProps) => {
  const dockSize = useStore((state) => state.dockSize);
  const { winWidth, winHeight, isMobile: mobile } = useWindowSize();
  const { id, phase, onPhaseEnd } = props;
  const inert = phase === "closing" || phase === "minimizing" || phase === "restoring";
  const isMin = phase === "minimized";

  const initWidth = Math.min(winWidth, props.width || 640);
  const initHeight = Math.min(winHeight, props.height || 400);

  const [state, setState] = useState<WindowState>({
    width: initWidth,
    height: initHeight,
    // "+ winWidth" because of the boundary for windows
    x: winWidth + (winWidth - initWidth) / 2 + (props.x || 0),
    // "- minMarginY" because of the boundary for windows
    y: (winHeight - initHeight - dockSize - minMarginY) / 2 + (props.y || 0)
  });

  useEffect(() => {
    setState((previous) => {
      const width = Math.min(winWidth, previous.width);
      const height = Math.min(winHeight, previous.height);
      return {
        ...previous,
        width,
        height,
        x: Math.max(winWidth, Math.min(previous.x, winWidth * 2 - width)),
        y: Math.max(0, Math.min(previous.y, winHeight - height - minMarginY))
      };
    });
  }, [winWidth, winHeight]);

  const measureBeforeZoom = useWindowMotion(id, phase, props.max, props.z, mobile, onPhaseEnd);

  const toggleMaximize = () => {
    if (disableMax || inert) return;
    if (!mobile) measureBeforeZoom();
    props.setMax(id);
  };

  const round = props.max ? "rounded-none" : "rounded-lg";
  const minimized = isMin ? "opacity-0 invisible pointer-events-none" : "";
  const border = props.max ? "" : "border border-gray-500/30";
  const width = mobile ? winWidth - 16 : props.max ? winWidth : state.width;
  const height = props.max ? winHeight : state.height;
  const disableMax = props.aspectRatio !== undefined;

  const children = React.cloneElement(props.children as React.ReactElement, {
    width: width
  });
  const body = (
    <Suspense fallback={<div className="size-full flex-center text-sm text-c-500">Loading…</div>}>
      {children}
    </Suspense>
  );

  if (mobile) {
    return (
      <section
        id={`window-${props.id}`}
        data-phase={phase}
        data-inert={inert ? "true" : undefined}
        className={`mobile-window bg-c-200 rounded-lg shadow-lg ${minimized}`}
        style={{ zIndex: props.z }}
        aria-label={props.title}
        onPointerDown={() => !inert && props.focus(props.id)}
      >
        <div className="mobile-window-bar text-c-700">
          <button type="button" aria-label={`Close ${props.title}`} onClick={(e) => { e.stopPropagation(); if (!inert) props.close(props.id); }}>✕</button>
          <span className="truncate font-semibold">{props.title}</span>
          <button type="button" aria-label={`Minimize ${props.title}`} onClick={(e) => { e.stopPropagation(); if (!inert) props.setMin(props.id); }}>−</button>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden">{body}</div>
      </section>
    );
  }

  return (
    <Rnd
      bounds="parent"
      size={{
        width: width,
        height: height
      }}
      position={{
        x: props.max
          ? winWidth // because of boundary
          : Math.min(
              // "winWidth * 2" because of the boundary for windows
              winWidth * 2 - minMarginX,
              Math.max(
                // "+ winWidth" because we add a boundary for windows
                winWidth - state.width + minMarginX,
                state.x
              )
            ),
        y: props.max
          ? -minMarginY // because of boundary
          : Math.min(
              // "- minMarginY" because of the boundary for windows
              winHeight - minMarginY - (dockSize + 15 + minMarginY),
              Math.max(0, state.y)
            )
      }}
      onDragStop={(e, d) => {
        setState({ ...state, x: d.x, y: d.y });
      }}
      onResizeStop={(e, direction, ref, delta, position) => {
        setState({
          ...state,
          width: parseInt(ref.style.width),
          height: parseInt(ref.style.height),
          ...position
        });
      }}
      minWidth={props.minWidth ? props.minWidth : 200}
      minHeight={props.minHeight ? props.minHeight : 150}
      dragHandleClassName="window-bar"
      disableDragging={props.max || inert}
      enableResizing={!props.max && !inert}
      lockAspectRatio={props.aspectRatio}
      lockAspectRatioExtraHeight={props.aspectRatio ? appBarHeight : undefined}
      style={{ zIndex: props.z }}
      onMouseDown={() => !inert && props.focus(props.id)}
      className={`overflow-hidden ${round} ${border} shadow-lg shadow-black/30 ${minimized}`}
      id={`window-${props.id}`}
      data-phase={phase}
      data-inert={inert ? "true" : undefined}
    >
      <div
        className="window-bar relative h-6 text-center bg-c-200"
        onDoubleClick={toggleMaximize}
      >
        <TrafficLights
          id={props.id}
          max={props.max}
          aspectRatio={props.aspectRatio}
          setMax={() => toggleMaximize()}
          setMin={props.setMin}
          close={props.close}
        />
        <span className="font-semibold text-c-700">{props.title}</span>
      </div>
      <div className="innner-window w-full overflow-y-hidden">{body}</div>
    </Rnd>
  );
};

export default Window;
