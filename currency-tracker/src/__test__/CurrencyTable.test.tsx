import { render, screen, fireEvent } from "@testing-library/react";
import CurrencyTable from "../components/CurrencyTable";
import type { CurrencyPairRate } from "../types/currency";

describe("CurrencyTable Component", () => {
  const mockData: CurrencyPairRate[] = [
    { date: "2025-11-10", target: "usd", rate: 1.2543, change: 0.45 },
    { date: "2025-11-10", target: "eur", rate: 1.1689, change: -0.25 },
    { date: "2025-11-10", target: "jpy", rate: 182.54, change: 0 },
  ];

  const mockOnRemove = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders table headers correctly", () => {
    render(<CurrencyTable tableData={mockData} onRemove={mockOnRemove} />);
    expect(screen.getByText(/currency/i)).toBeInTheDocument();
    expect(screen.getByText(/rate/i)).toBeInTheDocument();
    expect(screen.getByText(/change/i)).toBeInTheDocument();
    expect(screen.getByText(/action/i)).toBeInTheDocument();
  });

  it("renders table rows with correct data", () => {
    render(<CurrencyTable tableData={mockData} onRemove={mockOnRemove} />);

    // Currency names
    expect(screen.getByText("USD")).toBeInTheDocument();
    expect(screen.getByText("EUR")).toBeInTheDocument();
    expect(screen.getByText("JPY")).toBeInTheDocument();

    // Rate and change cells using testid
    expect(screen.getByTestId("rate-usd")).toHaveTextContent("1.2543");
    expect(screen.getByTestId("change-usd")).toHaveTextContent("0.45%");

    expect(screen.getByTestId("rate-eur")).toHaveTextContent("1.1689");
    expect(screen.getByTestId("change-eur")).toHaveTextContent("-0.25%");

    expect(screen.getByTestId("rate-jpy")).toHaveTextContent("182.5400");
    expect(screen.getByTestId("change-jpy")).toHaveTextContent("0.00%");
  });

  it("calls onRemove when delete button is clicked", () => {
    render(<CurrencyTable tableData={mockData} onRemove={mockOnRemove} />);
    const deleteButtons = screen.getAllByRole("button");
    fireEvent.click(deleteButtons[0]);
    expect(mockOnRemove).toHaveBeenCalledWith("usd");
  });

  it("shows 'No data available' when tableData is empty", () => {
    render(<CurrencyTable tableData={[]} onRemove={mockOnRemove} />);
    expect(
      screen.getByText(/no data available for the selected date/i)
    ).toBeInTheDocument();
  });

  it("handles null or undefined values safely", () => {
    const incompleteData: CurrencyPairRate[] = [
      { date: "2025-11-10", target: "usd", rate: undefined, change: null },
    ];

    render(<CurrencyTable tableData={incompleteData} onRemove={mockOnRemove} />);

    expect(screen.getByText("USD")).toBeInTheDocument();
    expect(screen.getByTestId("rate-usd")).toHaveTextContent("—");
    expect(screen.getByTestId("change-usd")).toHaveTextContent("—");
  });
});