import { subDays } from "date-fns";
import type { FC } from "react";
import { LocalizationProvider, DatePicker as MuiDatePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

interface Props {
  selectedDate: Date;
  onChange: (date: Date) => void;
}

const DatePicker: FC<Props> = ({ selectedDate, onChange }) => {
  const maxDate = new Date();
  const minDate = subDays(maxDate, 90);

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <MuiDatePicker
        label="Select Date"
        value={selectedDate}
        onChange={(newValue: Date | null) => newValue && onChange(newValue)}
        minDate={minDate}
        maxDate={maxDate}
        slotProps={{ textField: { fullWidth: true } }}
      />
    </LocalizationProvider>
  );
};

export default DatePicker;