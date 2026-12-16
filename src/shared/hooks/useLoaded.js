import { useEffect, useState } from "react";
import { api } from "@/shared/api/client";

export default function useLoaded(path, fallback) {
  const [state, setState] = useState({
    data: fallback,
    loading: true,
    failed: false,
  });

  useEffect(() => {
    let live = true;
    api(path)
      .then((data) => live && setState({ data, loading: false, failed: false }))
      .catch(
        () =>
          live && setState({ data: fallback, loading: false, failed: true })
      );
    return () => {
      live = false;
    };
    // fallback is treated as an initial/static value for this path
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);

  return state;
}
