import { compactScreenQuery, isCompactScreen } from "~/utils/screen";

export function useWindowSize() {
  const [state, setState] = useState({
    winWidth: window.innerWidth,
    winHeight: window.visualViewport?.height ?? window.innerHeight,
    isMobile: isCompactScreen()
  });

  useEffect(() => {
    const handler = () => {
      setState({
        winWidth: window.innerWidth,
        winHeight: window.visualViewport?.height ?? window.innerHeight,
        isMobile: isCompactScreen()
      });
    };

    window.addEventListener("resize", handler);
    window.visualViewport?.addEventListener("resize", handler);
    const query = window.matchMedia(compactScreenQuery);
    query.addEventListener("change", handler);

    return () => {
      window.removeEventListener("resize", handler);
      window.visualViewport?.removeEventListener("resize", handler);
      query.removeEventListener("change", handler);
    };
  }, []);

  return state;
}
