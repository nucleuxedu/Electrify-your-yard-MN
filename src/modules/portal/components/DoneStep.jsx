import { Button, Card, CardContent, Typography } from "@mui/material";
import { money } from "@/shared/lib/format";
import { usePortal } from "@/modules/portal/context/PortalContext";

export default function DoneStep() {
  const { sale, resetSale } = usePortal();

  return (
    <Card role="status">
      <CardContent sx={{ p: 3, display: "flex", flexDirection: "column", gap: 2 }}>
        <Typography
          sx={{
            fontFamily: '"Space Grotesk", "Inter", sans-serif',
            fontWeight: 700,
            fontSize: "1.375rem",
            color: "primary.main",
          }}
        >
          Purchase recorded
        </Typography>
        <Typography sx={{
          color: "text.secondary"
        }}>
          {sale.customer_name}, coupon {sale.code}. Grant share{" "}
          {money(sale.grant_share)}.
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={resetSale}
          sx={{ alignSelf: "flex-start" }}
        >
          Next customer
        </Button>
      </CardContent>
    </Card>
  );
}
