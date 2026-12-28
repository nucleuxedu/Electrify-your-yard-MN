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
import { endSession } from "@/shared/api/client";
import { onSessionExpired } from "@/shared/api/session";
import { readAdminToken, saveAdminLogin } from "@/modules/admin/api/session";
import { ADMIN_TOKEN_KEY } from "@/modules/admin/constants";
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

  const leave = useCallback(() => {
    setToken("");
    setMe(null);
    router.replace("/admin/signin");
  }, [router]);

  const signOut = useCallback(() => {
    endSession(ADMIN_TOKEN_KEY);
    leave();
  }, [leave]);

  useEffect(() => onSessionExpired(ADMIN_TOKEN_KEY, leave), [leave]);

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
      .catch(() => {
        // An ended session is handled by onSessionExpired.
        if (live) setMe(null);
      });

    return () => {
      live = false;
    };
  }, [token, signOut]);

  const login = useCallback(
    (reply) => {
      setToken(saveAdminLogin(reply));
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
