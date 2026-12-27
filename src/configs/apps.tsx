import React, { lazy } from "react";
import { appBarHeight } from "~/utils";
import type { AppsData } from "~/types";
import { soundPad } from "./launchpad";

function preloadableLazy<T extends React.ComponentType<any>>(
  loader: () => Promise<{ default: T }>
) {
  let Loaded: T | null = null;
  let promise: Promise<{ default: T }> | null = null;
  const load = () => {
    if (!promise) {
      promise = loader().then((mod) => {
        Loaded = mod.default;
        return mod;
      });
    }
    return promise;
  };
  const LazyComp = lazy(load);
  const Component = (props: React.ComponentProps<T>) =>
    Loaded ? <Loaded {...props} /> : <LazyComp {...props} />;
  return { Component, preload: load };
}

const bearApp = preloadableLazy(() => import("~/components/apps/Bear"));
const typoraApp = preloadableLazy(() => import("~/components/apps/Typora"));
const safariApp = preloadableLazy(() => import("~/components/apps/Safari"));
const vscodeApp = preloadableLazy(() => import("~/components/apps/VSCode"));
const facetimeApp = preloadableLazy(() => import("~/components/apps/FaceTime"));
const terminalApp = preloadableLazy(() => import("~/components/apps/Terminal"));
const certificatesApp = preloadableLazy(() => import("~/components/apps/Certificates"));
const soundPadApp = preloadableLazy(() => import("~/components/apps/SoundPad"));
const githubApp = preloadableLazy(() => import("~/components/apps/GitHub"));

const appPreloaders = [
  bearApp.preload,
  typoraApp.preload,
  safariApp.preload,
  vscodeApp.preload,
  facetimeApp.preload,
  terminalApp.preload,
  certificatesApp.preload,
  soundPadApp.preload,
  githubApp.preload
];

let appsPreloaded = false;

export function preloadAllApps(): void {
  if (appsPreloaded) return;
  appsPreloaded = true;
  void Promise.allSettled(appPreloaders.map((load) => load()));
}

const Bear = bearApp.Component;
const Typora = typoraApp.Component;
const Safari = safariApp.Component;
const VSCode = vscodeApp.Component;
const FaceTime = facetimeApp.Component;
const Terminal = terminalApp.Component;
const Certificates = certificatesApp.Component;
const SoundPad = soundPadApp.Component;
const GitHub = githubApp.Component;

const apps: AppsData[] = [
  {
    id: "launchpad",
    title: "Launchpad",
    desktop: false,
    img: "img/icons/launchpad.png"
  },
  {
    id: "bear",
    title: "Bear",
    desktop: true,
    width: 860,
    height: 500,
    y: -40,
    img: "img/icons/bear.png",
    content: <Bear />
  },
  {
    id: "typora",
    title: "Typora",
    desktop: true,
    width: 600,
    height: 580,
    y: -20,
    img: "img/icons/typora.png",
    content: <Typora />
  },
  {
    id: "safari",
    title: "Safari",
    desktop: true,
    width: 1024,
    minWidth: 375,
    minHeight: 200,
    x: -20,
    img: "img/icons/safari.png",
    content: <Safari />
  },
  {
    id: "vscode",
    title: "VSCode",
    desktop: true,
    width: 1040,
    height: 660,
    minWidth: 720,
    minHeight: 420,
    x: 40,
    y: -20,
    img: "img/icons/vscode.png",
    content: <VSCode />
  },
  {
    id: "facetime",
    title: "FaceTime",
    desktop: true,
    img: "img/icons/facetime.png",
    width: 500 * 1.7,
    height: 500 + appBarHeight,
    minWidth: 350 * 1.7,
    minHeight: 350 + appBarHeight,
    aspectRatio: 1.7,
    x: -80,
    y: 20,
    content: <FaceTime />
  },
  {
    id: "terminal",
    title: "Terminal",
    desktop: true,
    img: "img/icons/terminal.png",
    content: <Terminal />
  },
  {
    id: "certificates",
    title: "Certificates",
    desktop: true,
    showInDock: false,
    width: 920,
    height: 620,
    x: 60,
    y: -10,
    img: "img/icons/certificates-folder.svg",
    content: <Certificates />
  },
  {
    ...soundPad,
    desktop: true,
    showInDock: false,
    width: 570,
    height: 550,
    minWidth: 320,
    minHeight: 320,
    content: <SoundPad />
  },
  {
    id: "github",
    title: "GitHub",
    desktop: true,
    width: 860,
    height: 560,
    x: 40,
    y: -20,
    img: "img/icons/github.png",
    content: <GitHub />
  }
];

export default apps;
