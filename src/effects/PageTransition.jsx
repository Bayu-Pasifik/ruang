import { createContext, forwardRef, useCallback, useContext, useEffect, useLayoutEffect, useRef } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { gsap, ScrollTrigger, reduced } from './gsap.js';
import { setReady } from './ready.js';
import { preloadRoute } from '@/pages/lazy.js';
import { lockScroll, scrollToTop } from './smoothScroll.js';

// page-transition-curtain + route-transition-react:
// tirai --night menutup, rute berganti, scroll direset, tirai terbuka ke atas.
const Ctx = createContext(() => {});
export const useGo = () => useContext(Ctx);

export function PageTransition({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const curtain = useRef(null);
  const pending = useRef(null); // resolver saat menunggu rute baru terpasang
  const busy = useRef(false);
  const firstRender = useRef(true);
  const current = useRef(location.pathname);
  current.current = location.pathname;

  const cover = useCallback(
    () =>
      new Promise((resolve) => {
        gsap.fromTo(
          curtain.current,
          { yPercent: 100 },
          { yPercent: 0, duration: 0.8, ease: 'power4.inOut', onComplete: resolve },
        );
      }),
    [],
  );

  const open = useCallback(() => {
    scrollToTop();
    const main = document.getElementById('main');
    if (main) {
      main.setAttribute('tabindex', '-1');
      main.focus({ preventScroll: true });
    }
    ScrollTrigger.refresh();
    if (reduced()) {
      gsap.set(curtain.current, { yPercent: 100 });
      setReady(true);
      lockScroll(false);
      busy.current = false;
      return;
    }
    gsap.to(curtain.current, {
      yPercent: -100,
      duration: 0.8,
      ease: 'power4.inOut',
      onComplete: () => {
        gsap.set(curtain.current, { yPercent: 100 });
        lockScroll(false);
        busy.current = false;
      },
    });
    gsap.delayedCall(0.35, () => setReady(true));
  }, []);

  const go = useCallback(
    async (to) => {
      const path = to.split(/[?#]/)[0];
      if (busy.current) return;
      if (path === current.current) {
        scrollToTop();
        return;
      }
      busy.current = true;
      setReady(false);
      lockScroll(true);
      const loading = preloadRoute(to).catch(() => {});
      if (!reduced()) await cover();
      await loading;
      await new Promise((resolve) => {
        pending.current = resolve;
        navigate(to);
      });
      open();
    },
    [cover, navigate, open],
  );

  // Rute berganti lewat tombol back/forward: tutup tirai seketika lalu buka.
  useLayoutEffect(() => {
    if (firstRender.current) return;
    if (!pending.current && !reduced()) {
      busy.current = true;
      setReady(false);
      gsap.set(curtain.current, { yPercent: 0 });
    }
  }, [location.key]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (pending.current) {
      const resolve = pending.current;
      pending.current = null;
      resolve();
    } else {
      open();
    }
  }, [location.key, open]);

  return (
    <Ctx.Provider value={go}>
      {children}
      <div ref={curtain} className="curtain section--night" aria-hidden="true">
        <span className="curtain__logo">Ruang</span>
      </div>
    </Ctx.Provider>
  );
}

// Tautan yang memicu tirai. Memakai NavLink agar aria-current tetap benar.
export const TLink = forwardRef(function TLink({ to, onClick, children, ...rest }, ref) {
  const go = useGo();
  const handle = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target) return;
    e.preventDefault();
    go(to);
  };
  return (
    <NavLink ref={ref} to={to} onClick={handle} {...rest}>
      {children}
    </NavLink>
  );
});
