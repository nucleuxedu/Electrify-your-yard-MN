import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Divider,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { api } from "@/shared/api/client";
import { money } from "@/shared/lib/format";
import { DEMO_SALES, isDemoToken } from "@/modules/portal/demo";
import { usePortal } from "@/modules/portal/context/PortalContext";

function SaleCard({ sale, onUpload }) {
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
          {sale.customer_name}
        </Typography>
        <Typography variant="body2">
          {new Date(sale.created_at).toLocaleDateString()}
        </Typography>
      </Stack>
      <Typography variant="body2">Coupon {sale.code}</Typography>
      <Typography sx={{ color: "text.secondary" }}>
        {sale.items.map((i) => i.description).join("; ")}
      </Typography>
      <Typography sx={{ fontWeight: 600 }}>
        Grant share {money(sale.grant_share)}
      </Typography>
      <Divider sx={{ my: 0.5 }} />
      {sale.status === "approved" ? (
        <Button
          onClick={() => onUpload(sale)}
          sx={{
            alignSelf: "flex-start",
            textDecoration: "underline",
            p: 0,
            minWidth: 0,
          }}
        >
          Needs invoice: upload
        </Button>
      ) : (
        <Typography variant="body2">
          {sale.status === "purchased" ? "Purchased" : "Cancelled"}
        </Typography>
      )}
    </Box>
  );
}

export default function HistoryList() {
  const router = useRouter();
  const { token, setSale, setCoupon } = usePortal();
  const [sales, setSales] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let live = true;
    if (isDemoToken(token)) {
      setSales(DEMO_SALES);
      return () => {
        live = false;
      };
    }
    api("retailer/sales/", { token })
      .then((data) => live && setSales(data))
      .catch((err) => live && setError(err.message));
    return () => {
      live = false;
    };
  }, [token]);

  function uploadInvoice(row) {
    setCoupon(null);
    setSale(row);
    router.push("/portal/sale");
  }

  if (error) return <Alert severity="error">{error}</Alert>;
  if (!sales) {
    return (
      <Stack sx={{display: "flex", alignItems: "center", justifyContent: "center", height: "100vh" }}>
        <CircularProgress
          size={24}
          sx={{
            color: "text.primary",
          }}
        />
        
      </Stack>
    )
  }
  if (sales.length === 0) {
    return (
      <Card>
        <CardContent>
          <Typography sx={{ color: "text.muted" }}>
            No sales recorded yet.
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
        <Typography
          variant="h2"
          sx={{
            color: "text.primary",
            fontSize: { xs: "1.125rem", sm: "1.25rem" },
            mb: 2,
          }}
        >
          Your store&apos;s sales
        </Typography>

        {/* Mobile / narrow: stacked cards */}
        <Stack
          spacing={1.5}
          sx={{ display: { xs: "flex", md: "none" } }}
        >
          {sales.map((sale) => (
            <SaleCard key={sale.id} sale={sale} onUpload={uploadInvoice} />
          ))}
        </Stack>

        {/* Desktop: table */}
        <Box
          sx={{
            display: { xs: "none", md: "block" },
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <Table size="small" sx={{ minWidth: 640 }}>
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Coupon</TableCell>
                <TableCell>Equipment</TableCell>
                <TableCell align="right">Grant share</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sales.map((sale) => (
                <TableRow key={sale.id}>
                  <TableCell>
                    {new Date(sale.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell>{sale.customer_name}</TableCell>
                  <TableCell>{sale.code}</TableCell>
                  <TableCell>
                    {sale.items.map((i) => i.description).join("; ")}
                  </TableCell>
                  <TableCell align="right">
                    {money(sale.grant_share)}
                  </TableCell>
                  <TableCell>
                    {sale.status === "approved" ? (
                      <Button
                        onClick={() => uploadInvoice(sale)}
                        sx={{
                          textDecoration: "underline",
                          p: 0,
                          minWidth: 0,
                        }}
                      >
                        Needs invoice: upload
                      </Button>
                    ) : sale.status === "purchased" ? (
                      "Purchased"
                    ) : (
                      "Cancelled"
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </CardContent>
    </Card>
  );
}
