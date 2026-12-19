export function withQuery(path, params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "" || value === "all") {
      return;
    }
    search.set(key, String(value));
  });
  const query = search.toString();
  return query ? `${path}?${query}` : path;
}

export function unwrapList(data) {
  if (Array.isArray(data)) {
    return { count: data.length, results: data, paginated: false };
  }
  const results = Array.isArray(data?.results) ? data.results : [];
  return {
    count: typeof data?.count === "number" ? data.count : results.length,
    results,
    paginated: true,
  };
}
