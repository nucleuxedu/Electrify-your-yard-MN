import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  MenuItem,
  Pagination,
  Skeleton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { getSelectSlotProps } from "@/shared/lib/select-menu";
import { COUPON_STATUS_OPTIONS, PAGE_SIZE } from "@/modules/admin/constants";
import { fetchCoupons } from "@/modules/admin/api/coupons";
import { useAdmin } from "@/modules/admin/context/AdminContext";
import StatusChip from "@/modules/admin/components/StatusChip";
import CouponDetailDialog from "@/modules/admin/components/CouponDetailDialog";
import { formatDate } from "@/modules/admin/lib/format";

const EMPTY_FILTERS = { search: "", status: "all" };

function CouponCard({ row, onOpen }) {
  return (
    <Box
      sx={{
        border: 1,
        borderColor: "divider",
        borderRadius: 1.5,
        p: 2,
        display: "flex",
        flexDirection: "column",
        gap: 1,
      }}
    >
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", gap: 1, flexWrap: "wrap" }}
      >
        <Typography sx={{ fontWeight: 700, color: "text.primary" }}>
          {row.code}
        </Typography>
        <StatusChip status={row.status} label={row.status_label} />
      </Stack>
      <Typography>{row.household_name || "—"}</Typography>
      <Typography variant="body2">
        Issued {formatDate(row.issued_at)}
      </Typography>
      <Button
        variant="contained"
        size="small"
        onClick={() => onOpen(row.id)}
        sx={{ alignSelf: "flex-start" }}
      >
        View details
      </Button>
    </Box>
  );
}

export default function CouponsPage() {
  const { token } = useAdmin();
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);
  const [pageSize, setPageSize] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const selectSlots = { select: getSelectSlotProps() };

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const list = await fetchCoupons(token, {
        status: filters.status,
        search: filters.search,
        page,
      });
      setRows(list.results);
      setCount(list.count);
      if (page === 1 && list.results.length > 0) {
        setPageSize(list.results.length);
      }
    } catch (err) {
      setError(err.message || "Could not load coupons.");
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
          Coupons
        </Typography>
        <Typography sx={{ color: "text.muted" }}>
          Search issued coupons, review sales, record delivery, or cancel a
          coupon.
        </Typography>
      </Stack>

      {error && <Alert severity="error">{error}</Alert>}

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
        <Box
          component="form"
          onSubmit={(event) => {
            event.preventDefault();
            setPage(1);
            setFilters((prev) => ({ ...prev, search: search.trim() }));
          }}
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: { xs: "1fr", md: "1.4fr 0.9fr auto" },
            alignItems: "end",
          }}
        >
          <TextField
            label="Search"
            placeholder="Code or household name"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <TextField
            select
            label="Status"
            value={filters.status}
            onChange={(event) => {
              setPage(1);
              setFilters((prev) => ({ ...prev, status: event.target.value }));
            }}
            slotProps={selectSlots}
          >
            {COUPON_STATUS_OPTIONS.map(([value, label]) => (
              <MenuItem key={value} value={value}>
                {label}
              </MenuItem>
            ))}
          </TextField>
          <Stack direction="row" spacing={1}>
            <Button type="submit" variant="contained">
              Search
            </Button>
            <Button
              type="button"
              variant="outlined"
              onClick={() => {
                setSearch("");
                setPage(1);
                setFilters(EMPTY_FILTERS);
              }}
            >
              Reset
            </Button>
          </Stack>
        </Box>
      </Stack>

      <Card>
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          {loading ? (
            <Stack spacing={1.5}>
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton
                  key={index}
                  variant="rounded"
                  height={72}
                  sx={{ borderRadius: 2 }}
                />
              ))}
            </Stack>
          ) : rows.length === 0 ? (
            <Typography sx={{ color: "text.muted" }}>
              No coupons match these filters.
            </Typography>
          ) : (
            <>
              <Stack spacing={1.5} sx={{ display: { xs: "flex", md: "none" } }}>
                {rows.map((row) => (
                  <CouponCard
                    key={row.id}
                    row={row}
                    onOpen={setSelectedId}
                  />
                ))}
              </Stack>

              <Box
                sx={{
                  display: { xs: "none", md: "block" },
                  overflowX: "auto",
                }}
              >
                <Table size="small" sx={{ minWidth: 720 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Code</TableCell>
                      <TableCell>Household</TableCell>
                      <TableCell>Issued</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell align="right">Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {rows.map((row) => (
                      <TableRow key={row.id} hover>
                        <TableCell sx={{ fontWeight: 700 }}>{row.code}</TableCell>
                        <TableCell>{row.household_name || "—"}</TableCell>
                        <TableCell>{formatDate(row.issued_at)}</TableCell>
                        <TableCell>
                          <StatusChip
                            status={row.status}
                            label={row.status_label}
                          />
                        </TableCell>
                        <TableCell align="right">
                          <Button
                            size="small"
                            variant="outlined"
                            onClick={() => setSelectedId(row.id)}
                          >
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Box>

              {pageCount > 1 && (
                <Stack sx={{ mt: 3, alignItems: "center" }}>
                  <Pagination
                    count={pageCount}
                    page={page}
                    onChange={(_, next) => setPage(next)}
                    color="primary"
                    shape="rounded"
                  />
                </Stack>
              )}
            </>
          )}
        </CardContent>
      </Card>

      <CouponDetailDialog
        open={Boolean(selectedId)}
        couponId={selectedId}
        onClose={() => setSelectedId(null)}
        onUpdated={load}
      />
    </Stack>
  );
}
