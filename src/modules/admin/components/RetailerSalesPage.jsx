import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  MenuItem,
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
import { money } from "@/shared/lib/format";
import { SALE_STATUS_OPTIONS } from "@/modules/admin/constants";
import { fetchRetailerSales } from "@/modules/admin/api/retailerSales";
import { useAdmin } from "@/modules/admin/context/AdminContext";
import StatusChip from "@/modules/admin/components/StatusChip";
import RetailerSaleDetailDialog from "@/modules/admin/components/RetailerSaleDetailDialog";
import {
  formatAddress,
  formatDateTime,
  formatPhone,
} from "@/modules/admin/lib/format";

const EMPTY_FILTERS = {
  status: "all",
  retailer_id: "",
  coupon_code: "",
  household: "",
};

function Stat({ label, value }) {
  return (
    <Box
      sx={{
        p: 2,
        border: 1,
        borderColor: "divider",
        borderRadius: 1.5,
        bgcolor: "#fff",
      }}
    >
      <Typography variant="body2" sx={{ color: "text.muted" }}>
        {label}
      </Typography>
      <Typography sx={{ fontWeight: 700, color: "text.primary", mt: 0.5 }}>
        {value}
      </Typography>
    </Box>
  );
}

function SaleCard({ sale, onOpen }) {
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
          {sale.coupon_code || "Sale"}
        </Typography>
        <StatusChip status={sale.status} />
      </Stack>
      <Typography>{sale.household?.full_name || "—"}</Typography>
      <Typography variant="body2">
        Grant {money(sale.grant_share)} · {formatDateTime(sale.created_at)}
      </Typography>
      <Button
        variant="contained"
        size="small"
        onClick={() => onOpen(sale)}
        sx={{ alignSelf: "flex-start" }}
      >
        View details
      </Button>
    </Box>
  );
}

export default function RetailerSalesPage() {
  const { token } = useAdmin();
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [couponCode, setCouponCode] = useState("");
  const [household, setHousehold] = useState("");
  const [retailers, setRetailers] = useState([]);
  const [retailerOptions, setRetailerOptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const selectSlots = { select: getSelectSlotProps() };

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const list = await fetchRetailerSales(token, filters);
      setRetailers(list.results);
    } catch (err) {
      setError(err.message || "Could not load retailer sales.");
    } finally {
      setLoading(false);
    }
  }, [token, filters]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!token) return undefined;
    let live = true;
    fetchRetailerSales(token)
      .then((list) => {
        if (!live) return;
        setRetailerOptions(
          (list.results || []).map((row) => ({
            id: String(row.id),
            name: row.name,
          }))
        );
      })
      .catch(() => {
        if (live) setRetailerOptions([]);
      });
    return () => {
      live = false;
    };
  }, [token]);

  const saleCount = retailers.reduce(
    (sum, row) => sum + Number(row.total_sales || row.sales?.length || 0),
    0
  );
  const grantTotal = retailers.reduce(
    (sum, row) => sum + Number(row.total_grant_share || 0),
    0
  );
  const customerTotal = retailers.reduce(
    (sum, row) => sum + Number(row.total_customer_share || 0),
    0
  );

  return (
    <Stack spacing={3}>
      <Stack spacing={0.75}>
        <Typography
          variant="h1"
          sx={{ color: "text.primary", fontSize: { xs: "1.75rem", sm: "2rem" } }}
        >
          Retailer sales
        </Typography>
        <Typography sx={{ color: "text.muted" }}>
          Review sales recorded by enrolled stores, including equipment,
          household, and invoice status.
        </Typography>
      </Stack>

      {error && <Alert severity="error">{error}</Alert>}

      <Box
        sx={{
          display: "grid",
          gap: 1.5,
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "repeat(4, 1fr)",
          },
        }}
      >
        <Stat label="Retailers" value={loading ? "—" : retailers.length} />
        <Stat label="Sales" value={loading ? "—" : saleCount} />
        <Stat label="Grant share" value={loading ? "—" : money(grantTotal)} />
        <Stat
          label="Customer share"
          value={loading ? "—" : money(customerTotal)}
        />
      </Box>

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
            setFilters((prev) => ({
              ...prev,
              coupon_code: couponCode.trim(),
              household: household.trim(),
            }));
          }}
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr 1fr 1fr auto",
            },
            alignItems: "end",
          }}
        >
          <TextField
            select
            label="Status"
            value={filters.status}
            onChange={(event) =>
              setFilters((prev) => ({ ...prev, status: event.target.value }))
            }
            slotProps={selectSlots}
          >
            {SALE_STATUS_OPTIONS.map(([value, label]) => (
              <MenuItem key={value} value={value}>
                {label}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Retailer"
            value={filters.retailer_id}
            onChange={(event) =>
              setFilters((prev) => ({
                ...prev,
                retailer_id: event.target.value,
              }))
            }
            slotProps={selectSlots}
          >
            <MenuItem value="">All retailers</MenuItem>
            {retailerOptions.map((row) => (
              <MenuItem key={row.id} value={row.id}>
                {row.name}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Coupon code"
            value={couponCode}
            onChange={(event) => setCouponCode(event.target.value)}
          />
          <TextField
            label="Household"
            value={household}
            onChange={(event) => setHousehold(event.target.value)}
          />
          <Stack direction="row" spacing={1}>
            <Button type="submit" variant="contained">
              Search
            </Button>
            <Button
              type="button"
              variant="outlined"
              onClick={() => {
                setCouponCode("");
                setHousehold("");
                setFilters(EMPTY_FILTERS);
              }}
            >
              Reset
            </Button>
          </Stack>
        </Box>
      </Stack>

      {loading ? (
        <Stack spacing={1.5}>
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton
              key={index}
              variant="rounded"
              height={160}
              sx={{ borderRadius: 2 }}
            />
          ))}
        </Stack>
      ) : retailers.length === 0 ? (
        <Typography sx={{ color: "text.muted" }}>
          No retailer sales match these filters.
        </Typography>
      ) : (
        <Stack spacing={2}>
          {retailers.map((row) => (
            <Card key={row.id}>
              <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                <Stack spacing={2}>
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    sx={{
                      justifyContent: "space-between",
                      gap: 1.5,
                      alignItems: { sm: "flex-start" },
                    }}
                  >
                    <Box>
                      <Typography
                        variant="h2"
                        sx={{
                          color: "text.primary",
                          fontSize: { xs: "1.25rem", sm: "1.4rem" },
                        }}
                      >
                        {row.name}
                      </Typography>
                      <Typography sx={{ color: "text.muted" }}>
                        {formatAddress(row)}
                      </Typography>
                      <Typography variant="body2">
                        {formatPhone(row.phone)}
                      </Typography>
                    </Box>
                    <Stack
                      direction="row"
                      spacing={1}
                      useFlexGap
                      sx={{ flexWrap: "wrap" }}
                    >
                      <StatusChip
                        status="purchased"
                        label={`${row.purchased_sales || 0} purchased`}
                      />
                      <StatusChip
                        status="approved"
                        label={`${row.approved_sales || 0} approved`}
                      />
                      <StatusChip
                        status="void"
                        label={`${row.void_sales || 0} cancelled`}
                      />
                    </Stack>
                  </Stack>

                  <Box
                    sx={{
                      display: "grid",
                      gap: 1.5,
                      gridTemplateColumns: {
                        xs: "1fr 1fr",
                        md: "repeat(4, 1fr)",
                      },
                    }}
                  >
                    <Stat label="Total sales" value={row.total_sales || 0} />
                    <Stat
                      label="Grant share"
                      value={money(row.total_grant_share)}
                    />
                    <Stat
                      label="Customer share"
                      value={money(row.total_customer_share)}
                    />
                    <Stat
                      label="Sales listed"
                      value={(row.sales || []).length}
                    />
                  </Box>

                  {(row.sales || []).length === 0 ? (
                    <Typography sx={{ color: "text.muted" }}>
                      No sales recorded for this retailer.
                    </Typography>
                  ) : (
                    <>
                      <Stack
                        spacing={1.5}
                        sx={{ display: { xs: "flex", md: "none" } }}
                      >
                        {row.sales.map((sale) => (
                          <SaleCard
                            key={sale.id}
                            sale={sale}
                            onOpen={(next) =>
                              setSelected({ sale: next, retailerName: row.name })
                            }
                          />
                        ))}
                      </Stack>
                      <Box
                        sx={{
                          display: { xs: "none", md: "block" },
                          overflowX: "auto",
                        }}
                      >
                        <Table size="small" sx={{ minWidth: 760 }}>
                          <TableHead>
                            <TableRow>
                              <TableCell>Coupon</TableCell>
                              <TableCell>Household</TableCell>
                              <TableCell>Recorded</TableCell>
                              <TableCell>Grant</TableCell>
                              <TableCell>Status</TableCell>
                              <TableCell align="right">Action</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {row.sales.map((sale) => (
                              <TableRow key={sale.id} hover>
                                <TableCell sx={{ fontWeight: 700 }}>
                                  {sale.coupon_code || "—"}
                                </TableCell>
                                <TableCell>
                                  {sale.household?.full_name || "—"}
                                </TableCell>
                                <TableCell>
                                  {formatDateTime(sale.created_at)}
                                </TableCell>
                                <TableCell>{money(sale.grant_share)}</TableCell>
                                <TableCell>
                                  <StatusChip status={sale.status} />
                                </TableCell>
                                <TableCell align="right">
                                  <Button
                                    size="small"
                                    variant="outlined"
                                    onClick={() =>
                                      setSelected({
                                        sale,
                                        retailerName: row.name,
                                      })
                                    }
                                  >
                                    View
                                  </Button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </Box>
                    </>
                  )}
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}

      <RetailerSaleDetailDialog
        open={Boolean(selected)}
        sale={selected?.sale}
        retailerName={selected?.retailerName}
        onClose={() => setSelected(null)}
      />
    </Stack>
  );
}
