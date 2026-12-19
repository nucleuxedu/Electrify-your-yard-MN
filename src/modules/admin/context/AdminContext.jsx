import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/router";
import { fetchMe } from "@/shared/api/auth";
import { readAdminToken, saveAdminToken } from "@/modules/admin/api/session";
import { ADMIN_DEMO_ME, isAdminDemoToken } from "@/modules/admin/demo";

const AdminContext = createContext(null);

export function isAdminAccount(me) {
  if (!me) return false;
  if (me.retailer) return false;
  return me.role === "admin" || me.is_staff === true || me.role !== "retailer";
}

export function AdminProvider({ children }) {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [ready, setReady] = useState(false);
  const [me, setMe] = useState(null);

  useEffect(() => {
    setToken(readAdminToken());
    setReady(true);
  }, []);

  const signOut = useCallback(() => {
    saveAdminToken("");
    setToken("");
    setMe(null);
    router.replace("/admin/signin");
  }, [router]);

  useEffect(() => {
    if (!token) {
      setMe(null);
      return undefined;
    }

    let live = true;

    if (isAdminDemoToken(token)) {
      setMe(ADMIN_DEMO_ME);
      return () => {
        live = false;
      };
    }

    fetchMe(token)
      .then((data) => {
        if (!live) return;
        if (!isAdminAccount(data)) {
          signOut();
          return;
        }
        setMe(data);
      })
      .catch((err) => {
        if (!live) return;
        if (err.status === 401) signOut();
        else setMe(null);
      });

    return () => {
      live = false;
    };
  }, [token, signOut]);

  const login = useCallback(
    (value, profile) => {
      saveAdminToken(value);
      setToken(value);
      if (profile) setMe(profile);
      router.replace("/admin/dashboard");
    },
    [router]
  );

  const updateMe = useCallback((next) => {
    setMe((prev) => ({ ...(prev || {}), ...next }));
  }, []);

  const value = useMemo(
    () => ({
      token,
      ready,
      me,
      login,
      signOut,
      updateMe,
    }),
    [token, ready, me, login, signOut, updateMe]
  );

  return (
    <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error("useAdmin must be used within AdminProvider");
  }
  return ctx;
}
