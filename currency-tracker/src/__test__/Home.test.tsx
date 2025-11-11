import { render, waitFor, screen, fireEvent } from "@testing-library/react";
import Home from "../pages/home";
import {
  getAvailableCurrencies,
  getRatesWithChange,
} from "../services/currencyApi";
import { CurrencyPairRate } from "../types/currency";

// Mock child components to isolate Home logic
jest.mock("../components/CurrencyTable", () => ({
  __esModule: true,
  default: ({ tableData }: { tableData: CurrencyPairRate[] }) => (
    <div data-testid="CurrencyTable">
      {tableData.map((r) => (
        <div key={r.target}>
          {r.target.toUpperCase()} - {r.rate}
        </div>
      ))}
    </div>
  ),
}));

jest.mock("../components/DatePicker", () => ({
  __esModule: true,
  default: ({ selectedDate, onChange }: { selectedDate: Date; onChange: (d: Date) => void }) => (
    <div data-testid="DatePicker" onClick={() => onChange(new Date())}>
      Mock DatePicker {selectedDate.toDateString()}
    </div>
  ),
}));

jest.mock("../services/currencyApi", () => ({
  getAvailableCurrencies: jest.fn(),
  getRatesWithChange: jest.fn(),
}));

describe("Home Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders main elements correctly", async () => {
    (getAvailableCurrencies as jest.Mock).mockResolvedValue({
      usd: "US Dollar",
      eur: "Euro",
    });
    (getRatesWithChange as jest.Mock).mockResolvedValue([]);

    render(<Home />);

    // Wait for currencies to load
    await waitFor(() => {
      expect(getAvailableCurrencies).toHaveBeenCalled();
    });

    // Check main title
    expect(screen.getByText(/Currency Tracker/i)).toBeInTheDocument();

    // Check date picker exists
    expect(screen.getByTestId("DatePicker")).toBeInTheDocument();

    // Check select label
    expect(screen.getByLabelText(/Base Currency/i)).toBeInTheDocument();
  });

  test("loads and displays fetched  rates", async () => {
	(getAvailableCurrencies as jest.Mock).mockResolvedValue({
		usd:"US Dolar",
		eur:"Euro",
	});

	const mockRates:CurrencyPairRate[] = [
		{date:"2025-11-11", target:"usd", rate:1.25, change:0.5 },
		{date:"2025-11-11", target:"eur", rate:1.15, change:-0.2 },	
	];
	(getRatesWithChange as jest.Mock).mockResolvedValue(mockRates);

	render(<Home />);

	await waitFor(() => expect(getAvailableCurrencies).toHaveBeenCalled());
	await waitFor(() => expect(getRatesWithChange).toHaveBeenCalled());

	//Check taht CurrencyTable should show USD and Eur rows
	expect(screen.getByTestId("CurrencyTable")).toBeInTheDocument();
	expect(screen.getByText(/USD - 1.25/i)).toBeInTheDocument();
	expect(screen.getByText(/EUR - 1.15/i)).toBeInTheDocument();
  });

  test("updates date when DatePicker changes", async () => {
	(getAvailableCurrencies as jest.Mock).mockResolvedValue({
		usd:"USD Dolar",	
	});
	(getRatesWithChange as jest.Mock).mockResolvedValue([]);

	render(<Home />);

	// wait for loading
	await waitFor(() => expect(getAvailableCurrencies).toHaveBeenCalled());

	const datePicker = screen.getByTestId("DatePicker");
	fireEvent.click(datePicker);

	//onChange from DatePicker should load new rate
	await waitFor(() => expect(getRatesWithChange).toHaveBeenCalledTimes(2))
  });

});
