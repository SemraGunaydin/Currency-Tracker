import { FC } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import type { CurrencyPairRate } from "../types/currency";

interface Props {
  tableData: CurrencyPairRate[];
  onRemove: (code: string) => void;
}

const CurrencyTable: FC<Props> = ({ tableData, onRemove }) => {
  if (!tableData || tableData.length === 0) {
    return (
      <Typography variant="body1" sx={{ mt: 3 }}>
        No data available for the selected date.
      </Typography>
    );
  }

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Currency</TableCell>
            <TableCell>Rate</TableCell>
            <TableCell>Change (%)</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tableData.map((rate, index) => {
            const code = rate?.target ? rate.target.toUpperCase() : "N/A";

            // Safe checks: ensure the value is a number before calling toFixed
            const rateValue =
              typeof rate?.rate === "number" ? rate.rate.toFixed(4) : "—";

            const changeValue =
              typeof rate?.change === "number"
                ? `${rate.change.toFixed(2)}%`
                : "—";

            const changeColor =
              typeof rate?.change === "number"
                ? rate.change > 0
                  ? "green"
                  : rate.change < 0
                  ? "red"
                  : "inherit"
                : "inherit";

            return (
              <TableRow key={rate.target ?? index}>
                <TableCell>{code}</TableCell>
                <TableCell data-testid={`rate-${rate.target}`}>{rateValue}</TableCell>
                <TableCell sx={{ color: changeColor }} data-testid={`change-${rate.target}`}>
                  {changeValue}
                </TableCell>
                <TableCell>
                  {rate?.target && (
                    <IconButton
                      onClick={() => onRemove(rate.target)}
                      size="small"
                      color="error"
                    >
                      <DeleteIcon />
                    </IconButton>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default CurrencyTable;