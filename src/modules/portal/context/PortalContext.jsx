import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/router";
import { fetchMe } from "@/shared/api/auth";
import { endSession } from "@/shared/api/client";
import { onSessionExpired } from "@/shared/api/session";
import { readToken, saveLogin } from "@/modules/portal/api/session";
import { TOKEN_KEY } from "@/modules/portal/constants";
import {
  clearEquipmentCache,
  fetchBrands,
  fetchModelsForBrand,
} from "@/modules/portal/api/equipment";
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
  const [brandsLoading, setBrandsLoading] = useState(false);
  const [modelsByBrand, setModelsByBrand] = useState({});
  const modelsByBrandRef = useRef({});
  const modelsInFlight = useRef({});

  useEffect(() => {
    setToken(readToken());
    setReady(true);
  }, []);

  useEffect(() => {
    modelsByBrandRef.current = modelsByBrand;
  }, [modelsByBrand]);

  const leave = useCallback(() => {
    clearEquipmentCache();
    setToken("");
    setMe(null);
    setCoupon(null);
    setSale(null);
    setProblem("");
    setBrands([]);
    setModelsByBrand({});
    modelsByBrandRef.current = {};
    modelsInFlight.current = {};
    router.replace("/portal/signin");
  }, [router]);

  const signOut = useCallback(() => {
    endSession(TOKEN_KEY);
    leave();
  }, [leave]);

  useEffect(() => onSessionExpired(TOKEN_KEY, leave), [leave]);

  const login = useCallback(
    (reply) => {
      setToken(saveLogin(reply));
      router.replace("/portal/sale");
    },
    [router]
  );

  const resetSale = useCallback(() => {
    setCoupon(null);
    setSale(null);
  }, []);

  const updateMe = useCallback((next) => {
    setMe((prev) => ({ ...(prev || {}), ...next }));
  }, []);

  const loadModelsForBrand = useCallback(async (brandId) => {
    const id = String(brandId || "");
    if (!id) return [];

    if (Array.isArray(modelsByBrandRef.current[id])) {
      return modelsByBrandRef.current[id];
    }
    if (modelsInFlight.current[id]) return modelsInFlight.current[id];

    const request = (async () => {
      const models = isDemoToken(token)
        ? DEMO_MODELS.filter((model) => String(model.brand_id) === id)
        : await fetchModelsForBrand(id);

      setModelsByBrand((prev) => {
        const next = { ...prev, [id]: models };
        modelsByBrandRef.current = next;
        return next;
      });
      return models;
    })();

    modelsInFlight.current[id] = request;
    try {
      return await request;
    } finally {
      delete modelsInFlight.current[id];
    }
  }, [token]);

  useEffect(() => {
    if (!token) return;
    let live = true;
    setProblem("");
    setBrandsLoading(true);

    if (isDemoToken(token)) {
      setMe(DEMO_ME);
      setBrands(DEMO_BRANDS);
      setBrandsLoading(false);
      return () => {
        live = false;
      };
    }

    fetchMe(token)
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
        // An ended session is handled by onSessionExpired.
        if (live && err.status !== 401) setProblem(err.message);
      });

    fetchBrands()
      .then((data) => {
        if (live) setBrands(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (live) setProblem(err.message || "Could not load brands.");
      })
      .finally(() => {
        if (live) setBrandsLoading(false);
      });

    return () => {
      live = false;
    };
  }, [token]);

  const models = useMemo(
    () => Object.values(modelsByBrand).flat(),
    [modelsByBrand]
  );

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
      brandsLoading,
      models,
      modelsByBrand,
      loadModelsForBrand,
      login,
      signOut,
      resetSale,
      updateMe,
    }),
    [
      token,
      ready,
      me,
      problem,
      coupon,
      sale,
      brands,
      brandsLoading,
      models,
      modelsByBrand,
      loadModelsForBrand,
      login,
      signOut,
      resetSale,
      updateMe,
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
