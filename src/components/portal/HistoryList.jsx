import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { api, money } from "@/lib/portal-api";
import { DEMO_SALES, isDemoToken } from "@/lib/portal-demo";
import { usePortal } from "@/components/portal/PortalContext";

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
      <Typography sx={{
        color: "text.muted"
      }}>Loading…</Typography>
    );
  }
  if (sales.length === 0) {
    return (
      <Card>
        <CardContent>
          <Typography sx={{
            color: "text.muted"
          }}>No sales recorded yet.</Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent sx={{ p: 3 }}>
        <Typography
          variant="h2"
          sx={{
            color: "text.primary",
            fontSize: "1.25rem",
            mb: 2
          }}>
          Your store&apos;s sales
        </Typography>
        <Box sx={{ overflowX: "auto" }}>
          <Table size="small">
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
                        sx={{ textDecoration: "underline", p: 0, minWidth: 0 }}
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
