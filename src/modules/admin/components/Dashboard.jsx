import { useCallback, useEffect, useState } from "react";
import { Alert, Stack, Typography } from "@mui/material";
import { PAGE_SIZE } from "@/modules/admin/constants";
import { useAdmin } from "@/modules/admin/context/AdminContext";
import {
  fetchDashboardSummary,
  fetchHouseholds,
} from "@/modules/admin/api/households";
import RegistrationStats from "@/modules/admin/components/RegistrationStats";
import RegistrationFilters from "@/modules/admin/components/RegistrationFilters";
import RegistrationList from "@/modules/admin/components/RegistrationList";
import ReviewDialog from "@/modules/admin/components/ReviewDialog";

const EMPTY_FILTERS = {
  search: "",
  status: "all",
  from: "",
  to: "",
};

export default function Dashboard() {
  const { me, token } = useAdmin();
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [stats, setStats] = useState(null);
  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);
  const [pageSize, setPageSize] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const [summary, list] = await Promise.all([
        fetchDashboardSummary(token),
        fetchHouseholds(token, {
          status: filters.status,
          search: filters.search,
          from_date: filters.from,
          to_date: filters.to,
          page,
        }),
      ]);
      setStats(summary);
      setRows(list.results);
      setCount(list.count);
      if (page === 1 && list.results.length > 0) {
        setPageSize(list.results.length);
      }
    } catch (err) {
      setError(err.message || "Could not load registrations.");
    } finally {
      setLoading(false);
    }
  }, [token, filters, page]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  const pageCount = Math.max(1, Math.ceil(count / Math.max(pageSize, 1)));

  return (
    <Stack spacing={3}>
      <Stack spacing={0.75}>
        <Typography
          variant="h1"
          sx={{ color: "text.primary", fontSize: { xs: "1.75rem", sm: "2rem" } }}
        >
          Registration dashboard
        </Typography>
        <Typography sx={{ color: "text.muted" }}>
          Welcome{me?.full_name ? `, ${me.full_name}` : ""}. Review household
          registrations from the public form.
        </Typography>
      </Stack>

      {error && <Alert severity="error">{error}</Alert>}

      <RegistrationStats stats={stats || {}} loading={loading && !stats} />

      <Stack
        spacing={2}
        sx={{
          p: { xs: 2, sm: 2.5 },
          border: 1,
          borderColor: "divider",
          borderRadius: 2,
          bgcolor: "#fff",
        }}
      >
        <Typography sx={{ fontWeight: 700, color: "text.primary" }}>
          Filters
        </Typography>
        <RegistrationFilters
          filters={filters}
          search={search}
          onSearchChange={setSearch}
          onSearchSubmit={() => {
            setPage(1);
            setFilters((prev) => ({ ...prev, search: search.trim() }));
          }}
          onChange={(next) => {
            setPage(1);
            setFilters((prev) => ({
              ...prev,
              status: next.status,
              from: next.from,
              to: next.to,
            }));
          }}
          onReset={() => {
            setSearch("");
            setPage(1);
            setFilters(EMPTY_FILTERS);
          }}
        />
      </Stack>

      <RegistrationList
        rows={rows}
        loading={loading}
        page={page}
        pageCount={pageCount}
        onPageChange={setPage}
        onReview={setSelected}
      />

      <ReviewDialog
        open={Boolean(selected)}
        row={selected}
        onClose={() => setSelected(null)}
        onUpdated={load}
      />
    </Stack>
  );
}
