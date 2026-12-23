// Recovered React components. Edit this file as normal JSX.
import React from "react";
import { styles } from "./styles.js";
let d = {
    open: "/audio/open.mp3",
    minimize: "/audio/minimize.mp3",
    close: "/audio/close.mp3",
    start: "/audio/start.mp3",
    pageFlip: "/audio/page-flip.mp3",
    woosh: "/audio/woosh.mp3",
    taDa: "/audio/tada.mp3",
    fart: "/audio/fart.mp3",
    fanfare: "/audio/fanfare.mp3",
    keyPress: "/audio/keyPress.mp3",
    submit: "/audio/submit.mp3",
    win: "/audio/win.mp3",
    lose: "/audio/lose.mp3",
    mine: "/audio/mine.mp3",
    minewin: "/audio/mine-win.mp3",
  },
  e = {};
function playSound(a) {
  try {
    let b = e[a];
    (b ? (b.currentTime = 0) : ((b = new Audio(d[a])), (e[a] = b)),
      b.play().catch(() => {}));
  } catch {}
}
let g = null;
const _exportE = playSound;
export { _exportE as E };
const _exportt = function () {
  try {
    (g
      ? (g.currentTime = 0)
      : ((g = new Audio("/audio/rollover.mp3")).volume = 0.2),
      g.play().catch(() => {}));
  } catch {}
};
export { _exportt as t };
let h = {
    welcome: {
      id: "welcome",
      title: "🌈 Hello, Isitasz!",
      isOpen: !1,
      isMinimized: !1,
      isMaximized: !1,
      zIndex: 1e3,
      position: {
        x: 550,
        y: 150,
      },
      size: {
        width: 655,
        height: 520,
      },
    },
    about: {
      id: "about",
      title: "About Me",
      isOpen: !1,
      isMinimized: !1,
      isMaximized: !1,
      zIndex: 1e3,
      position: {
        x: 100,
        y: 50,
      },
      size: {
        width: 600,
        height: 750,
      },
    },
    projects: {
      id: "projects",
      title: "My Projects",
      isOpen: !1,
      isMinimized: !1,
      isMaximized: !1,
      zIndex: 1e3,
      position: {
        x: 150,
        y: 80,
      },
      size: {
        width: 750,
        height: 750,
      },
    },
    calculator: {
      id: "calculator",
      title: "Calculator",
      isOpen: !1,
      isMinimized: !1,
      isMaximized: !1,
      zIndex: 1e3,
      position: {
        x: 150,
        y: 80,
      },
      size: {
        width: 200,
        height: 300,
      },
    },
    notepad: {
      id: "notepad",
      title: "Untitled - Notepad",
      isOpen: !1,
      isMinimized: !1,
      isMaximized: !1,
      zIndex: 1e3,
      position: {
        x: 250,
        y: 140,
      },
      size: {
        width: 400,
        height: 300,
      },
    },
    paint: {
      id: "paint",
      title: "Untitled - Paint",
      isOpen: !1,
      isMinimized: !1,
      isMaximized: !1,
      zIndex: 1e3,
      position: {
        x: 180,
        y: 100,
      },
      size: {
        width: 600,
        height: 450,
      },
    },
    browser: {
      id: "browser",
      title: "Browser",
      isOpen: !1,
      isMinimized: !1,
      isMaximized: !1,
      zIndex: 1e3,
      position: { x: 540, y: 105 },
      size: { width: 520, height: 500 },
    },
    music: {
      id: "music",
      title: "Music Player",
      isOpen: !1,
      isMinimized: !1,
      isMaximized: !1,
      position: {
        x: 1e3,
        y: 525,
      },
      size: {
        width: 360,
        height: 280,
      },
      zIndex: 1e3,
    },
    minesweeper: {
      id: "minesweeper",
      title: "Minesweeper",
      isOpen: !1,
      isMinimized: !1,
      isMaximized: !1,
      position: {
        x: 250,
        y: 125,
      },
      size: {
        width: 250,
        height: 290,
      },
      zIndex: 1e3,
    },
    faq: {
      id: "faq",
      title: "Frequently Asked Questions",
      isOpen: !1,
      isMinimized: !1,
      isMaximized: !1,
      position: {
        x: 140,
        y: 80,
      },
      size: {
        width: 480,
        height: 440,
      },
      zIndex: 1e3,
    },
    wordle: {
      id: "wordle",
      title: "Termo",
      isOpen: !1,
      isMinimized: !1,
      isMaximized: !1,
      position: {
        x: 180,
        y: 90,
      },
      size: {
        width: 450,
        height: 750,
      },
      zIndex: 1e3,
    },
    contact: {
      id: "contact",
      title: "Contact Me",
      isOpen: !1,
      isMinimized: !1,
      isMaximized: !1,
      position: {
        x: 150,
        y: 100,
      },
      size: {
        width: 380,
        height: 380,
      },
      zIndex: 1e3,
    },
    mobileNotice: {
      id: "mobileNotice",
      title: "Notice",
      isOpen: !1,
      isMinimized: !1,
      isMaximized: !1,
      zIndex: 1010,
      position: {
        x: 40,
        y: 120,
      },
      size: {
        width: 300,
        height: 160,
      },
    },
  },
  i = React.createContext(void 0);
// Keep windows inside the viewport on smaller screens.
function fitWindows(windows) {
  if (typeof window === "undefined") return windows;
  const width = window.innerWidth;
  const height = window.innerHeight - 42;
  return Object.fromEntries(
    Object.entries(windows).map(([id, win]) => {
      const size = {
        width: Math.min(win.size.width, Math.max(200, width - 16)),
        height: Math.min(win.size.height, Math.max(130, height - 16)),
      };
      const position = {
        x:
          win.position.x + size.width > width - 8
            ? Math.max(8, Math.round((width - size.width) / 2))
            : win.position.x,
        y:
          win.position.y + size.height > height - 8
            ? Math.max(8, Math.round((height - size.height) / 2))
            : win.position.y,
      };
      return [id, { ...win, size, position }];
    }),
  );
}
const _exportDesktopProvider = function ({ children: a }) {
  let [d, e] = React.useState(() => fitWindows(h)),
    [g, j] = React.useState(null),
    [k, l] = React.useState(null),
    [m, n] = React.useState(!1),
    o = React.useRef(1e3),
    p = React.useCallback(() => ((o.current += 1), o.current), []),
    q = React.useCallback(
      (a) => {
        let b = p();
        (e((c) => {
          let d = c[a];
          return d
            ? {
                ...c,
                [a]: {
                  ...d,
                  isMinimized: !1,
                  zIndex: b,
                },
              }
            : c;
        }),
          j(a));
      },
      [p],
    ),
    r = React.useCallback(
      (a) => {
        let b = p();
        (e((c) => {
          let d = c[a];
          return d
            ? {
                ...c,
                [a]: {
                  ...d,
                  isOpen: !0,
                  isMinimized: !1,
                  zIndex: b,
                },
              }
            : c;
        }),
          j(a),
          n(!1),
          l(null),
          playSound("open"));
      },
      [p],
    ),
    s = React.useCallback((a) => {
      (e((b) => {
        let c = b[a];
        if (!c) return b;
        let d = {
            ...b,
            [a]: {
              ...c,
              isOpen: !1,
              isMinimized: !1,
              isMaximized: !1,
              position: c.restoreBounds?.position ?? c.position,
              size: c.restoreBounds?.size ?? c.size,
              restoreBounds: void 0,
            },
          },
          e = Object.values(d)
            .filter((a) => a.isOpen && !a.isMinimized)
            .sort((a, b) => b.zIndex - a.zIndex);
        return (j(e[0]?.id ?? null), d);
      }),
        playSound("close"));
    }, []),
    t = React.useCallback(
      (a) => {
        (e((b) => {
          let c = b[a];
          if (!c) return b;
          let d = {
            ...b,
            [a]: {
              ...c,
              isMinimized: !0,
            },
          };
          if (g === a) {
            let a = Object.values(d)
              .filter((a) => a.isOpen && !a.isMinimized)
              .sort((a, b) => b.zIndex - a.zIndex);
            j(a[0]?.id ?? null);
          }
          return d;
        }),
          playSound("minimize"));
      },
      [g],
    ),
    u = React.useCallback(
      (a) => {
        let b = p();
        (e((c) => {
          let d = c[a];
          if (!d) return c;
          if (d.isMaximized)
            return {
              ...c,
              [a]: {
                ...d,
                isMaximized: !1,
                isMinimized: !1,
                position: d.restoreBounds?.position ?? d.position,
                size: d.restoreBounds?.size ?? d.size,
                restoreBounds: void 0,
                zIndex: b,
              },
            };
          let e = window.innerWidth,
            f = window.innerHeight - 28;
          return {
            ...c,
            [a]: {
              ...d,
              isMaximized: !0,
              isMinimized: !1,
              restoreBounds: {
                position: d.position,
                size: d.size,
              },
              position: {
                x: 0,
                y: 0,
              },
              size: {
                width: e,
                height: Math.max(200, f),
              },
              zIndex: b,
            },
          };
        }),
          j(a),
          playSound("minimize"));
      },
      [p],
    ),
    v = React.useCallback(
      (a) => {
        let b = d[a];
        b &&
          b.isOpen &&
          (b.isMinimized || g !== a ? q(a) : t(a), playSound("minimize"));
      },
      [g, q, t, d],
    ),
    w = React.useCallback((a, b) => {
      e((c) => {
        let d = c[a];
        return !d || d.isMaximized
          ? c
          : {
              ...c,
              [a]: {
                ...d,
                position: b,
              },
            };
      });
    }, []),
    x = React.useCallback((a, b) => {
      e((c) => {
        let d = c[a];
        return !d || d.isMaximized
          ? c
          : {
              ...c,
              [a]: {
                ...d,
                size: b,
              },
            };
      });
    }, []),
    y = React.useCallback((a) => {
      l(a);
    }, []),
    z = React.useCallback((a) => {
      (n((b) => ("boolean" == typeof a ? a : !b)), playSound("start"));
    }, []),
    A = React.useCallback(() => {
      (n(!1), l(null));
    }, []),
    B = React.useRef(!1);
  React.useEffect(() => {
    if (!B.current)
      if (((B.current = !0), window.innerWidth <= 768))
        (e((a) => ({
          ...a,
          mobileNotice: {
            ...a.mobileNotice,
            isOpen: !0,
            isMinimized: !1,
            zIndex: p(),
          },
        })),
          j("mobileNotice"));
      else {
        let a = p(),
          b = p();
        (e((c) => ({
          ...c,
          welcome: c.welcome
            ? {
                ...c.welcome,
                isOpen: !0,
                isMinimized: !1,
                zIndex: a,
              }
            : c.welcome,
          music: c.music
            ? {
                ...c.music,
                isOpen: !0,
                isMinimized: window.innerWidth < 1150,
                zIndex: b,
              }
            : c.music,
        })),
          j(window.innerWidth < 1150 ? "welcome" : "music"));
      }
  }, [p]);
  let C = React.useMemo(
    () => ({
      windows: d,
      activeWindowId: g,
      selectedIconId: k,
      isStartMenuOpen: m,
      openWindow: r,
      closeWindow: s,
      minimizeWindow: t,
      maximizeWindow: u,
      toggleWindowFromTaskbar: v,
      focusWindow: q,
      updateWindowPosition: w,
      updateWindowSize: x,
      selectIcon: y,
      toggleStartMenu: z,
      closeAllMenusAndSelection: A,
    }),
    [d, g, k, m, r, s, t, u, v, q, w, x, y, z, A],
  );
  return <i.Provider value={C}>{a}</i.Provider>;
};
export { _exportDesktopProvider as DesktopProvider };
const _exportuseDesktop = function () {
  let a = React.useContext(i);
  if (!a) throw Error("useDesktop must be used within a DesktopProvider");
  return a;
};
export { _exportuseDesktop as useDesktop };
