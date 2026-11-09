'use client';
// The chosen finish, shared by the stage, the radios and every "Register interest" link (header, hero, closing
// band). It lives in the URL (`?body=…&wood=…`): read on load and after navigation, written with replaceState.
import { usePathname } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_FINISH, finishQuery, parseFinish, type Finish } from '@/content/finishes';

type Ctx = { finish: Finish; setFinish: (f: Finish) => void };
const FinishContext = createContext<Ctx>({ finish: DEFAULT_FINISH, setFinish: () => {} });

export function FinishProvider({ children }: { children: ReactNode }) {
  const [finish, set] = useState<Finish>(DEFAULT_FINISH);
  const pathname = usePathname();

  // A link without a query (/brew/) keeps the finish chosen earlier in this visit.
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    if (q.has('body') || q.has('wood')) set(parseFinish(location.search));
  }, [pathname]);

  const setFinish = useCallback((f: Finish) => {
    set(f);
    history.replaceState(history.state, '', `${location.pathname}${finishQuery(f)}${location.hash}`);
  }, []);

  const value = useMemo(() => ({ finish, setFinish }), [finish, setFinish]);
  return <FinishContext.Provider value={value}>{children}</FinishContext.Provider>;
}

export const useFinish = () => useContext(FinishContext);

export const registerHref = (f: Finish) => `/register/${finishQuery(f)}`;
