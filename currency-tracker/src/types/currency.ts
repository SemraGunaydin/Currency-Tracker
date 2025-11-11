
//Represents the structure of a currency option
export interface CurrencyOption {
  code: string;
  name: string;
}

export interface CurrencyPairRate {
  date: string;
  target: string;
  rate: number | null | undefined;
  change: number | null | undefined;
}