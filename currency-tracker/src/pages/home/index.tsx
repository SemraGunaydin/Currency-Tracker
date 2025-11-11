import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  CircularProgress,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from "@mui/material";
import { getAvailableCurrencies, getRatesWithChange } from "../../services/currencyApi";
import type { CurrencyPairRate } from "../../types/currency";

import CurrencyTable from "../../components/CurrencyTable";
import DatePicker from "../../components/DatePicker";

const DEFAULT_BASE = "gbp";
const DEFAULT_TARGETS = ["usd", "eur", "jpy", "chf", "cad", "aud", "zar"];

const Home = () => {
  const [availableCurrencies, setAvailableCurrencies] = useState<Record<string, string>>({});
  const [base, setBase] = useState<string>(DEFAULT_BASE);
  const [targets, setTargets] = useState<string[]>(DEFAULT_TARGETS);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [rates, setRates] = useState<CurrencyPairRate[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // Fetch all available currencies on mount
  useEffect(() => {
    const loadCurrencies = async () => {
      const data = await getAvailableCurrencies();
      setAvailableCurrencies(data);
    };
    loadCurrencies();
  }, []);

  // Fetch rates whenever date, base, or targets change
  useEffect(() => {
    const loadRates = async () => {
      if (!base || targets.length === 0) return;
      setLoading(true);

      const dateStr = selectedDate.toISOString().split("T")[0];
      const data = await getRatesWithChange(base, targets, dateStr);
      setRates(data);

      setLoading(false);
    };

    loadRates();
  }, [selectedDate, base, targets]);

  // Add a target currency
  const handleAddTarget = (code: string) => {
    const lower = code.toLowerCase();
    if (!lower) return;
    if (targets.includes(lower)) return;
    if (targets.length >= 7) {
      alert("Maximum 7 currencies allowed");
      return;
    }
    setTargets((s) => [...s, lower]);
  };

  // Remove a target currency
  const handleRemoveTarget = (code: string) => {
    if(targets.length>3) 
      {setTargets((s) => s.filter((t) => t !== code));}
    
  };

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", mt: 4, p: 2 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        Currency Tracker
      </Typography>

      {/* Base currency selector */}
      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel id="base-label">Base Currency</InputLabel>
        <Select
          labelId="base-label"
          value={base}
          label="Base Currency"
          onChange={(e) => setBase(e.target.value)}
        >
          {Object.entries(availableCurrencies).map(([code, name]) => (
            <MenuItem key={code} value={code}>
              {code.toUpperCase()} — {name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Date picker */}
      <DatePicker selectedDate={selectedDate} onChange={setSelectedDate} />

      {/* Add currency selector */}
      <Box sx={{ display: "flex", gap: 2, alignItems: "center", mt: 3 }}>
        <FormControl sx={{ flex: 1 }}>
          <InputLabel id="add-label">Add Currency</InputLabel>
          <Select
            labelId="add-label"
            value=""
            label="Add Currency"
            onChange={(e) => handleAddTarget(e.target.value)}
          >
            {Object.entries(availableCurrencies)
              .filter(([code]) => !targets.includes(code))
              .map(([code, name]) => (
                <MenuItem key={code} value={code}>
                  {code.toUpperCase()} — {name}
                </MenuItem>
              ))}
          </Select>
        </FormControl>
      </Box>

      {/* Currency Table */}
      <Box sx={{ mt: 4 }}>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <CurrencyTable tableData={rates} onRemove={handleRemoveTarget} />
        )}
      </Box>
    </Box>
  );
};

export default Home;
