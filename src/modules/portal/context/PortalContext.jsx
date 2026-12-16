import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import { api } from "@/shared/api/client";
import { readToken, saveToken } from "@/modules/portal/api/session";
import {
  DEMO_BRANDS,
  DEMO_ME,
  DEMO_MODELS,
  isDemoToken,
} from "@/modules/portal/demo";

const PortalContext = createContext(null);

export function PortalProvider({ children }) {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [ready, setReady] = useState(false);
  const [me, setMe] = useState(null);
  const [problem, setProblem] = useState("");
  const [coupon, setCoupon] = useState(null);
  const [sale, setSale] = useState(null);
  const [brands, setBrands] = useState([]);
  const [models, setModels] = useState([]);

  useEffect(() => {
    setToken(readToken());
    setReady(true);
  }, []);

  const signOut = useCallback(() => {
    saveToken("");
    setToken("");
    setMe(null);
    setCoupon(null);
    setSale(null);
    setProblem("");
    router.replace("/portal/signin");
  }, [router]);

  const login = useCallback(
    (value) => {
      saveToken(value);
      setToken(value);
      router.replace("/portal/sale");
    },
    [router]
  );

  const resetSale = useCallback(() => {
    setCoupon(null);
    setSale(null);
  }, []);

  useEffect(() => {
    if (!token) return;
    let live = true;
    setProblem("");

    if (isDemoToken(token)) {
      setMe(DEMO_ME);
      setBrands(DEMO_BRANDS);
      setModels(DEMO_MODELS);
      return () => {
        live = false;
      };
    }

    api("auth/me/", { token })
      .then((data) => {
        if (!live) return;
        if (!data.retailer) {
          setProblem(
            "This login is not linked to a retailer. Call FRBCA to have it set up."
          );
        }
        setMe(data);
      })
      .catch((err) => {
        if (!live) return;
        if (err.status === 401) signOut();
        else setProblem(err.message);
      });
    Promise.all([api("public/brands/"), api("public/models/")])
      .then(([b, m]) => {
        if (live) {
          setBrands(b);
          setModels(m);
        }
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [token, signOut]);

  const value = useMemo(
    () => ({
      token,
      ready,
      me,
      problem,
      coupon,
      setCoupon,
      sale,
      setSale,
      brands,
      models,
      login,
      signOut,
      resetSale,
    }),
    [
      token,
      ready,
      me,
      problem,
      coupon,
      sale,
      brands,
      models,
      login,
      signOut,
      resetSale,
    ]
  );

  return (
    <PortalContext.Provider value={value}>{children}</PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error("usePortal must be used within PortalProvider");
  }
  return ctx;
}
