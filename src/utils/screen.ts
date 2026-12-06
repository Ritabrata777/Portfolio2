interface FsDocumentElement extends HTMLElement {
  msRequestFullscreen?: () => void;
  mozRequestFullScreen?: () => void;
  webkitRequestFullscreen?: () => void;
}

// A phone remains a touch layout after rotating to landscape.
export const compactScreenQuery = "(max-width: 767px), (pointer: coarse) and (max-width: 1023px)";
export const isCompactScreen = () => window.matchMedia(compactScreenQuery).matches;

interface FsDocument extends Document {
  webkitIsFullScreen?: boolean;
  mozFullScreen?: boolean;
  msFullscreenElement?: Element;
}

export const enterFullScreen = (): void => {
  if (!isFullScreen()) {
    const element = document.documentElement as FsDocumentElement;
    if (element.requestFullscreen) element.requestFullscreen();
    else if (element.msRequestFullscreen) element.msRequestFullscreen();
    else if (element.mozRequestFullScreen) element.mozRequestFullScreen();
    else if (element.webkitRequestFullscreen) element.webkitRequestFullscreen();
  }
};

export const exitFullScreen = (): void => {
  if (isFullScreen()) document.exitFullscreen();
};

export const isFullScreen = (): boolean => {
  const fsDoc = document as FsDocument;
  return !!(
    fsDoc.fullscreenElement ||
    fsDoc.webkitIsFullScreen ||
    fsDoc.mozFullScreen ||
    fsDoc.msFullscreenElement
  );
};
