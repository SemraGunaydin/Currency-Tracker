import axios from "axios";
import type { CurrencyPairRate } from "../types/currency";

/**
 * Fetch list of available currencies from the API and returns an object like: { "usd": "US Dollar", "eur": "Euro", ... }
 */
export const getAvailableCurrencies = async (): Promise<Record<string, string>> => {
  const resp = await axios.get(
    "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json"
  );
  return resp.data;
};

/**
 * Fetch exchange rates for a specific date and base currency.
 * Example return: { usd: 1.25, eur: 1.15, ... }
 *
 * @param date - in format "YYYY-MM-DD"
 * @param base - base currency code (e.g. "gbp", "usd")
 */
export const getRatesByDate = async (
  date: string,
  base: string
): Promise<Record<string, number>> => {
  try {
    // ✅ use versioned URL correctly
    const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${date}/v1/currencies/${base.toLowerCase()}.json`;
    const resp = await axios.get(url);

    // The API returns rate: { "gbp": { "usd": 1.25, "eur": 1.15, ... } }
    return resp.data[base.toLowerCase()] ?? {};
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error(`Error fetching rates for ${date} ${base}:`, err.message);
    } else {
      console.error(`Unknown error fetching rates for ${date} ${base}:`, err);
    }
    return {};
  }
};

/**
 * Fetch base → target rates for a given date and compute change vs previous day.
 * Returns: [{ date, target, rate, change }]
 */
export const getRatesWithChange = async (
  base: string,
  targets: string[],
  dateStr: string
): Promise<CurrencyPairRate[]> => {
  if (!base || targets.length === 0) return [];

  const currentDate = new Date(dateStr + "T00:00:00");
  const prevDate = new Date(currentDate);
  prevDate.setDate(currentDate.getDate() - 1);
  const prevStr = prevDate.toISOString().split("T")[0];

  const [todayRates, prevRates] = await Promise.all([
    getRatesByDate(dateStr, base),
    getRatesByDate(prevStr, base),
  ]);

  return targets.map((target) => {
    const t = target.toLowerCase();
    const today = todayRates[t];
    const yesterday = prevRates[t];

    const change =
      today !== undefined && yesterday !== undefined && yesterday !== 0
        ? ((today - yesterday) / yesterday) * 100
        : null;

    return {
      date: dateStr,
      target: t,
      rate: today ?? null,
      change,
    };
  });
};
