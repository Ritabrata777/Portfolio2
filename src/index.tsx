import React, { Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";

import Boot from "~/pages/Boot";
const Desktop = lazy(() => import("~/pages/Desktop"));
const Login = lazy(() => import("~/pages/Login"));

import "@unocss/reset/tailwind.css";
import "uno.css";
import "katex/dist/katex.min.css";
import "~/styles/index.css";

export default function App() {
  const [login, setLogin] = useState<boolean>(false);
  const [booting, setBooting] = useState<boolean>(true);
  const [initialBoot, setInitialBoot] = useState<boolean>(true);
  const [restart, setRestart] = useState<boolean>(false);
  const [sleep, setSleep] = useState<boolean>(false);

  const shutMac = (e: React.MouseEvent): void => {
    e.stopPropagation();
    setInitialBoot(false);
    setRestart(false);
    setSleep(false);
    setLogin(false);
    setBooting(true);
  };

  const restartMac = (e: React.MouseEvent): void => {
    e.stopPropagation();
    setInitialBoot(false);
    setRestart(true);
    setSleep(false);
    setLogin(false);
    setBooting(true);
  };

  const sleepMac = (e: React.MouseEvent): void => {
    e.stopPropagation();
    setInitialBoot(false);
    setRestart(false);
    setSleep(true);
    setLogin(false);
    setBooting(true);
  };

  if (booting) {
    return (
      <Boot
        restart={restart}
        sleep={sleep}
        autoStart={initialBoot}
        onFinish={() => setInitialBoot(false)}
        setBooting={setBooting}
      />
    );
  } else if (login) {
    return (
      <Suspense fallback={<div className="size-full bg-black" />}>
        <Desktop
          setLogin={setLogin}
          shutMac={shutMac}
          sleepMac={sleepMac}
          restartMac={restartMac}
        />
      </Suspense>
    );
  } else {
    return (
      <Suspense fallback={<div className="size-full bg-black" />}>
        <Login
          setLogin={setLogin}
          shutMac={shutMac}
          sleepMac={sleepMac}
          restartMac={restartMac}
        />
      </Suspense>
    );
  }
}

const rootElement = document.getElementById("root") as HTMLElement;
const root = createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
