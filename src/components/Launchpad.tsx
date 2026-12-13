import { wallpapers, launchpadApps, apps } from "~/configs";

interface LaunchpadProps {
  show: boolean;
  toggleLaunchpad: (target: boolean) => void;
  openApp: (id: string) => void;
}

const placeholderText = "Search";

export default function Launchpad({ show, toggleLaunchpad, openApp }: LaunchpadProps) {
  const dark = useStore((state) => state.dark);
  const { isMobile } = useWindowSize();

  const [searchText, setSearchText] = useState("");
  const [focus, setFocus] = useState(false);

  const search = () => {
    if (searchText === "") return launchpadApps;
    const text = searchText.toLowerCase();
    const list = launchpadApps.filter((item) => {
      return (
        item.title.toLowerCase().includes(text) || item.id.toLowerCase().includes(text)
      );
    });
    return list;
  };

  const close = show ? "" : "opacity-0 invisible transition-opacity duration-200";
  const results = search();

  if (isMobile) {
    const mobileApps = apps.filter((app) => app.desktop && app.title.toLowerCase().includes(searchText.toLowerCase()));
    return (
      <div id="launchpad" className={`mobile-launchpad ${close}`} role="dialog" aria-label="Apps" aria-hidden={!show}>
        <header><h2>Apps</h2><button type="button" aria-label="Close Apps" onClick={() => toggleLaunchpad(false)}>✕</button></header>
        <input aria-label="Search apps" placeholder="Search apps" value={searchText} onChange={(event) => setSearchText(event.target.value)} />
        <div className="mobile-app-grid">
          {mobileApps.map((app) => (
            <button key={app.id} type="button" aria-label={`Open ${app.title}`} onClick={() => { toggleLaunchpad(false); openApp(app.id); }}>
              <img src={app.img} alt="" /><span>{app.title}</span>
            </button>
          ))}
        </div>
        {mobileApps.length === 0 && <p>No apps match your search.</p>}
      </div>
    );
  }

  return (
    <div
      className={`${close} z-30 transform scale-110 size-full fixed overflow-hidden bg-center bg-cover`}
      id="launchpad"
      style={{
        backgroundImage: `url(${dark ? wallpapers.night : wallpapers.day})`
      }}
      onClick={() => toggleLaunchpad(false)}
    >
      <div className="size-full absolute bg-gray-900/20 backdrop-blur-2xl">
        <div
          className="mx-auto flex h-7 w-64 mt-5 bg-gray-200/10"
          border="1 rounded-md gray-200/30"
          onClick={(e) => e.stopPropagation()}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
        >
          <div
            className={`${
              focus ? "w-6 duration-200" : "w-26 delay-250"
            } hstack justify-end`}
          >
            <span className="i-bx:search ml-1 text-white" />
          </div>
          <input
            className="flex-1 min-w-0 no-outline bg-transparent px-1 text-sm text-white"
            placeholder={placeholderText}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>

        {results.length > 0 ? (
          <div
            className="max-w-[1100px] mx-auto mt-8 w-full px-4 sm:px-10"
            grid="~ flow-row cols-4 sm:cols-7"
          >
            {results.map((app) => app.link ? (
              <div key={`launchpad-${app.id}`} h="32 sm:36" flex="~ col">
                <a
                  className="w-14 sm:w-20 mx-auto"
                  href={app.link}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img src={app.img} alt={app.title} title={app.title} />
                </a>
                <span m="t-2 x-auto" text="white xs sm:sm">
                  {app.title}
                </span>
              </div>
            ) : (
              <button
                key={app.id}
                type="button"
                className="flex flex-col items-center gap-2 text-white text-sm h-36"
                onClick={(event) => {
                  event.stopPropagation();
                  toggleLaunchpad(false);
                  openApp(app.id);
                }}
              >
                <img className="w-20" src={app.img} alt="" />
                {app.title}
              </button>
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-20 flex max-w-xl flex-col items-center px-6 text-center text-white">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/15 bg-white/10 backdrop-blur-md">
              <span className="i-mdi:grid-off text-4xl" />
            </div>
            <div className="mt-6 text-sm uppercase tracking-[0.28em] text-white/60">
              Launchpad
            </div>
            <div className="mt-3 text-xl font-semibold">No apps match your search.</div>
          </div>
        )}
      </div>
    </div>
  );
}
