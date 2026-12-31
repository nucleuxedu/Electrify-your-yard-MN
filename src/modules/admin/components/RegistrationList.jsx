import {
  Box,
  Button,
  Card,
  CardContent,
  Pagination,
  Skeleton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import StatusChip from "@/modules/admin/components/StatusChip";
import {
  isDuplicateAddress,
  registrationStatusLabel,
} from "@/modules/admin/constants";
import {
  formatAddress,
  formatDate,
  formatPhone,
  fullName,
} from "@/modules/admin/lib/format";

function RegistrationCard({ row, onReview }) {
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
        bgcolor: "#fff",
      }}
    >
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", gap: 1, flexWrap: "wrap" }}
      >
        <Typography sx={{ fontWeight: 700, color: "text.primary" }}>
          {fullName(row)}
        </Typography>
        <StatusChip
          status={isDuplicateAddress(row) ? "duplicate" : row.status}
          label={registrationStatusLabel(row)}
        />
      </Stack>
      <Typography variant="body2">{formatAddress(row)}</Typography>
      <Typography variant="body2">
        {formatPhone(row.phone)}
        {row.email ? ` · ${row.email}` : ""}
      </Typography>
      <Typography variant="body2">
        Submitted {formatDate(row.created_at || row.submitted_at)}
      </Typography>
      
        <Button
          variant="contained"
          size="small"
          onClick={() => onReview(row)}
          sx={{ alignSelf: "flex-start", mt: 0.5 }}
        >
          View details
        </Button>
   
    </Box>
  );
}

function LoadingState() {
  return (
    <Stack spacing={1.5}>
      {Array.from({ length: 4 }).map((_, index) => (
        <Skeleton
          key={index}
          variant="rounded"
          height={88}
          sx={{ borderRadius: 2 }}
        />
      ))}
    </Stack>
  );
}

export default function RegistrationList({
  rows,
  loading,
  page,
  pageCount,
  onPageChange,
  onReview,
}) {
  if (loading) {
    return (
      <Card>
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <LoadingState />
        </CardContent>
      </Card>
    );
  }

  if (rows.length === 0) {
    return (
      <Card>
        <CardContent>
          <Typography sx={{ color: "text.muted" }}>
            No registrations match these filters.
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
          Public registrations
        </Typography>

        <Stack spacing={1.5} sx={{ display: { xs: "flex", md: "none" } }}>
          {rows.map((row) => (
            <RegistrationCard key={row.id} row={row} onReview={onReview} />
          ))}
        </Stack>

        <Box
          sx={{
            display: { xs: "none", md: "block" },
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <Table size="small" sx={{ minWidth: 860 }}>
            <TableHead>
              <TableRow>
                <TableCell>Submitted</TableCell>
                <TableCell>Applicant</TableCell>
                <TableCell>Address</TableCell>
                <TableCell>Contact</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell>
                    {formatDate(row.created_at || row.submitted_at)}
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontWeight: 700, color: "text.primary" }}>
                      {fullName(row)}
                    </Typography>
                    <Typography variant="body2">
                      {row.source_label || "Website"}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ maxWidth: 260 }}>
                    {formatAddress(row)}
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {formatPhone(row.phone)}
                    </Typography>
                    <Typography variant="body2">{row.email || "—"}</Typography>
                  </TableCell>
                  <Tooltip
                    title={registrationStatusLabel(row)}
                    placement="top"
                    arrow={true}
                  >
                    <TableCell sx={{ maxWidth: 160 }}>
                      <StatusChip
                        status={isDuplicateAddress(row) ? "duplicate" : row.status}
                        label={registrationStatusLabel(row)}
                      />
                    </TableCell>
                  </Tooltip>
                  <TableCell align="right">
                    
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => onReview(row)}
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
              onChange={(_, next) => onPageChange(next)}
              color="primary"
              shape="rounded"
            />
          </Stack>
        )}
      </CardContent>
    </Card>
  );
}
