import type { FC } from "react";
import type { CurrencyOption } from "../types/currency";
import { Box, FormControl, InputLabel, Select, MenuItem, Stack, Chip } from "@mui/material";
import type { SelectChangeEvent } from "@mui/material";

interface Props {
  availableCurrencies: CurrencyOption[]; // full list
  baseCurrency: string;
  setBaseCurrency: (c: string) => void;
  selectedTargets: string[]; // e.g. ["usd","eur"]
  setSelectedTargets: (arr: string[]) => void;
}

const CurrencySelector: FC<Props> = ({
  availableCurrencies,
  baseCurrency,
  setBaseCurrency,
  selectedTargets,
  setSelectedTargets,
}) => {
  const handleAdd = (e: SelectChangeEvent<string>) => {
    const code = e.target.value.toLowerCase();
    if (!selectedTargets.includes(code) && selectedTargets.length < 7) {
      setSelectedTargets([...selectedTargets, code]);
    }
  };

  const remove = (code: string) => {
    if (selectedTargets.length > 3) {
      setSelectedTargets(selectedTargets.filter((c) => c !== code));
    } else {
    alert("At least 3 target currencies must be selected on the tracker");
    }
  };

  return (
    <Box display="flex" flexDirection="column" gap={2}>
      <FormControl fullWidth>
        <InputLabel id="base-label">Base Currency</InputLabel>
        <Select
          labelId="base-label"
          value={baseCurrency}
          label="Base Currency"
          onChange={(e) => setBaseCurrency(e.target.value)}
        >
          {availableCurrencies.map((c) => (
            <MenuItem key={c.code} value={c.code.toLowerCase()}>
              {c.code.toUpperCase()} - {c.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <Box>
        <Stack direction="row" spacing={1} flexWrap="wrap">
          {selectedTargets.map((code) => (
            <Chip
              key={code}
              label={code.toUpperCase()}
              onDelete={() => remove(code)}
              color="primary"
            />
          ))}
        </Stack>
      </Box>

      <FormControl fullWidth>
        <InputLabel id="add-label">Add Currency</InputLabel>
        <Select
          labelId="add-label"
          value=""
          label="Add Currency"
          onChange={handleAdd}
          renderValue={() => ""}
        >
          {availableCurrencies
            .filter((c) => c.code.toLowerCase() !== baseCurrency.toLowerCase() && !selectedTargets.includes(c.code.toLowerCase()))
            .map((c) => (
              <MenuItem key={c.code} value={c.code.toLowerCase()}>
                {c.code.toUpperCase()} - {c.name}
              </MenuItem>
            ))}
        </Select>
      </FormControl>
    </Box>
  );
};

export default CurrencySelector;
