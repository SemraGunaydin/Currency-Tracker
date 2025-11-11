import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CurrencySelector from "../components/CurrencySelector";
import type { CurrencyOption } from "../types/currency";

describe("CurrencySelector Component", () => {
  const availableCurrencies: CurrencyOption[] = [
    { code: "usd", name: "US Dollar" },
    { code: "eur", name: "Euro" },
    { code: "jpy", name: "Japanese Yen" },
    { code: "cad", name: "Canadian Dollar" },
    { code: "aud", name: "Australian Dollar" },
  ];

  let selectedTargets: string[];
  let setSelectedTargets: jest.Mock;
  let baseCurrency: string;
  let setBaseCurrency: jest.Mock;

  beforeEach(() => {
    // default: 3 currency (adding possible , delete -> NOT allowed)
    selectedTargets = ["usd", "eur", "jpy"];
    setSelectedTargets = jest.fn();
    baseCurrency = "gbp";
    setBaseCurrency = jest.fn();
  });

  test("renders base currency select and add currency select", () => {
    render(
      <CurrencySelector
        availableCurrencies={availableCurrencies}
        selectedTargets={selectedTargets}
        setSelectedTargets={setSelectedTargets}
        baseCurrency={baseCurrency}
        setBaseCurrency={setBaseCurrency}
      />
    );

    expect(screen.getByLabelText(/Base Currency/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Add Currency/i)).toBeInTheDocument();
    selectedTargets.forEach((c) => {
      expect(screen.getByText(c.toUpperCase())).toBeInTheDocument();
    });
  });

  test("adds a currency when a MenuItem is clicked", async () => {
    render(
      <CurrencySelector
        availableCurrencies={availableCurrencies}
        selectedTargets={selectedTargets}
        setSelectedTargets={setSelectedTargets}
        baseCurrency={baseCurrency}
        setBaseCurrency={setBaseCurrency}
      />
    );

    const addSelect = screen.getByLabelText(/Add Currency/i);
    // 1) click to open the menu
    await userEvent.click(addSelect);
    // 2) click to select menu item
    const menuItem = screen.getByText(/CAD - Canadian Dollar/i);
    await userEvent.click(menuItem);

    expect(setSelectedTargets).toHaveBeenCalledWith([...selectedTargets, "cad"]);
  });

  test("removes a currency when chip delete clicked (only when >3 present)", async () => {
  selectedTargets = ["usd", "eur", "jpy", "cad"];
  setSelectedTargets = jest.fn();

  render(
    <CurrencySelector
      availableCurrencies={availableCurrencies}
      selectedTargets={selectedTargets}
      setSelectedTargets={setSelectedTargets}
      baseCurrency={baseCurrency}
      setBaseCurrency={setBaseCurrency}
    />
  );

  const chip = screen.getByText("USD").closest("div");
  if (!chip) throw new Error("Chip not found");

  const deleteIcon = within(chip).getByTestId("CancelIcon");
  await userEvent.click(deleteIcon);

  expect(setSelectedTargets).toHaveBeenCalledWith(
    selectedTargets.filter((c) => c !== "usd")
  );
});
});