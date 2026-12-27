import wallpapers from "~/configs/wallpapers";
import { preloadAllApps } from "~/configs/apps";

let started = false;

export function preloadPortfolio(): void {
  if (started) return;
  started = true;

  // Fetch and compile Login, Desktop, and all lazy app chunks as soon as boot begins.
  void import("~/pages/Login");
  void import("~/pages/Desktop");
  preloadAllApps();

  if (typeof Image !== "undefined") {
    for (const src of [wallpapers.day, wallpapers.night]) {
      const img = new Image();
      img.src = src;
    }
  }
}
