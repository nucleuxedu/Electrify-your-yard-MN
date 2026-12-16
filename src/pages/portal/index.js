import { useEffect } from "react";
import { useRouter } from "next/router";
import { usePortal } from "@/modules/portal/context/PortalContext";

export default function PortalIndex() {
  const router = useRouter();
  const { token, ready } = usePortal();

  useEffect(() => {
    if (!ready) return;
    router.replace(token ? "/portal/sale" : "/portal/signin");
  }, [ready, token, router]);

  return null;
}
