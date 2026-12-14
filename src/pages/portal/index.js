import { useEffect } from "react";
import { useRouter } from "next/router";
import { usePortal } from "@/components/portal/PortalContext";

export default function PortalIndex() {
  const router = useRouter();
  const { token, ready } = usePortal();

  useEffect(() => {
    if (!ready) return;
    router.replace(token ? "/portal/sale" : "/portal/login");
  }, [ready, token, router]);

  return null;
}
