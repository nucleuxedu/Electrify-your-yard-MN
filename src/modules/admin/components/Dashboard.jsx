import { useEffect, useMemo, useState } from "react";
import { Stack, Typography } from "@mui/material";
import { useSnackbar } from "@/shared/components/SnackbarAlert";
import { PAGE_SIZE } from "@/modules/admin/constants";
import { useAdmin } from "@/modules/admin/context/AdminContext";
import RegistrationStats from "@/modules/admin/components/RegistrationStats";
import RegistrationFilters from "@/modules/admin/components/RegistrationFilters";
import RegistrationList from "@/modules/admin/components/RegistrationList";
import ReviewDialog from "@/modules/admin/components/ReviewDialog";
import { formatAddress, fullName } from "@/modules/admin/lib/format";

const EMPTY_FILTERS = {
  search: "",
  status: "all",
  from: "",
  to: "",
};

function matchesFilters(row, filters) {
  const q = filters.search.trim().toLowerCase();
  if (q) {
    const haystack = [
      fullName(row),
      row.email,
      row.phone,
      formatAddress(row),
    ]
      .join(" ")
      .toLowerCase();
    if (!haystack.includes(q)) return false;
  }

  if (filters.status !== "all" && row.status !== filters.status) return false;

  const submitted = new Date(row.submitted_at);
  if (filters.from) {
    const from = new Date(`${filters.from}T00:00:00`);
    if (submitted < from) return false;
  }
  if (filters.to) {
    const to = new Date(`${filters.to}T23:59:59`);
    if (submitted > to) return false;
  }
  return true;
}

export default function Dashboard() {
  const {
    me,
    registrations,
    loading,
    stats,
    reviewRegistration,
  } = useAdmin();
  const { showSnackbar } = useSnackbar();
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(
    () =>
      [...registrations]
        .filter((row) => matchesFilters(row, filters))
        .sort(
          (a, b) =>
            new Date(b.submitted_at).getTime() -
            new Date(a.submitted_at).getTime()
        ),
    [registrations, filters]
  );

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageRows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  useEffect(() => {
    if (page > pageCount) setPage(pageCount);
  }, [page, pageCount]);

  function approve(id, note) {
    reviewRegistration(id, "approved", note || "Approved after document review.");
    showSnackbar("Registration approved.", "success");
  }

  function reject(id, note) {
    reviewRegistration(
      id,
      "rejected",
      note || "Rejected after document review."
    );
    showSnackbar("Registration rejected.", "success");
  }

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
          Welcome{me?.full_name ? `, ${me.full_name}` : ""}. Review ID and proof
          of address for households that signed up on the public form.
        </Typography>
      </Stack>

      <RegistrationStats stats={stats} loading={loading} />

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
          onChange={setFilters}
          onReset={() => setFilters(EMPTY_FILTERS)}
        />
      </Stack>

      <RegistrationList
        rows={pageRows}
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
        onApprove={approve}
        onReject={reject}
      />
    </Stack>
  );
}
