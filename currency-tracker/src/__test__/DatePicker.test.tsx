import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DatePicker from "../components/DatePicker";
import { subDays } from "date-fns";


describe("DatePicker Component", () => {
  const mockOnChange = jest.fn();
  const today = new Date();

  beforeEach(() => {
    jest.clearAllMocks();
  });

   test("renders the calendar button", () => {
    render(<DatePicker selectedDate={today} onChange={mockOnChange} />);

    // MUI DatePicker has a button to open the calendar
    const calendarButton = screen.getByLabelText(/choose date/i);
    expect(calendarButton).toBeInTheDocument();
  });
  test("opens calendar when calendar button is clicked", async () => {
    render(<DatePicker selectedDate={today} onChange={mockOnChange} />);
    const calendarButton = screen.getByLabelText(/choose date/i);

    await userEvent.click(calendarButton);

    // MUI renders a popup with role "dialog" for the calendar
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
  });

  test("calls onChange when a new date is selected", async () => {
  const mockOnChange = jest.fn();
  const today = new Date();

  render(<DatePicker selectedDate={today} onChange={mockOnChange} />);

  // Open calendar
  const calendarButton = screen.getByLabelText(/choose date/i);
  await userEvent.click(calendarButton);

  // Pick a date 5 days ago
  const newDate = subDays(today, 5);

  // Find days with textContent
  const dayButton = Array.from(screen.getAllByRole("gridcell")).find(
    (el) => el.textContent === newDate.getDate().toString()
  );

  if (!dayButton) throw new Error("No day button found");

  await userEvent.click(dayButton);

  expect(mockOnChange).toHaveBeenCalledTimes(1);
  expect(mockOnChange).toHaveBeenCalledWith(expect.any(Date));
});

test("shows the correct selected date in input", () => {
  const selectedDate = new Date(2025, 10, 11); // Nov 11, 2025
  render(<DatePicker selectedDate={selectedDate} onChange={jest.fn()} />);

  // spinbutton role is used for date input fields
  const spinButtons = screen.getAllByRole("spinbutton");

  expect(spinButtons).toHaveLength(3); // month, day, year

  const [monthInput, dayInput, yearInput] = spinButtons;

  expect(monthInput).toHaveAttribute("aria-valuenow", "11");
  expect(dayInput).toHaveAttribute("aria-valuenow", "11");
  expect(yearInput).toHaveAttribute("aria-valuenow", "2025");
});
 
});

  
  
