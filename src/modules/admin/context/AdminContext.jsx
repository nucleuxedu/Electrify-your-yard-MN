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
import {
  ADMIN_DEMO_ME,
  DEMO_REGISTRATIONS,
  isAdminDemoToken,
} from "@/modules/admin/demo";

const AdminContext = createContext(null);

function cloneRegistrations() {
  return DEMO_REGISTRATIONS.map((row) => ({ ...row }));
}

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
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setToken(readAdminToken());
    setReady(true);
  }, []);

  const loadRegistrations = useCallback(async () => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
      setRegistrations(cloneRegistrations());
    } finally {
      setLoading(false);
    }
  }, []);

  const signOut = useCallback(() => {
    saveAdminToken("");
    setToken("");
    setMe(null);
    setRegistrations([]);
    router.replace("/admin/signin");
  }, [router]);

  useEffect(() => {
    if (!token) {
      setMe(null);
      setRegistrations([]);
      return undefined;
    }

    let live = true;

    if (isAdminDemoToken(token)) {
      setMe(ADMIN_DEMO_ME);
      loadRegistrations();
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
        loadRegistrations();
      })
      .catch((err) => {
        if (!live) return;
        if (err.status === 401) signOut();
        else setMe(null);
      });

    return () => {
      live = false;
    };
  }, [token, loadRegistrations, signOut]);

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

  const reviewRegistration = useCallback((id, status, reviewNote = "") => {
    setRegistrations((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              status,
              review_note: reviewNote,
              reviewed_at: new Date().toISOString(),
            }
          : row
      )
    );
  }, []);

  const stats = useMemo(() => {
    return registrations.reduce(
      (acc, row) => {
        if (row.status === "pending") acc.pending += 1;
        if (row.status === "approved") acc.approved += 1;
        if (row.status === "rejected") acc.rejected += 1;
        return acc;
      },
      { pending: 0, approved: 0, rejected: 0, total: registrations.length }
    );
  }, [registrations]);

  const value = useMemo(
    () => ({
      token,
      ready,
      me,
      registrations,
      loading,
      stats,
      login,
      signOut,
      updateMe,
      reviewRegistration,
      reloadRegistrations: loadRegistrations,
    }),
    [
      token,
      ready,
      me,
      registrations,
      loading,
      stats,
      login,
      signOut,
      updateMe,
      reviewRegistration,
      loadRegistrations,
    ]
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
