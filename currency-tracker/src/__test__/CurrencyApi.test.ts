
import {getAvailableCurrencies, getRatesByDate, getRatesWithChange} from "../services/currencyApi";
import axios from "axios";
import { CurrencyPairRate } from "../types/currency";



jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("CurrrencyApi", () => {

	afterEach(() => {
		jest.clearAllMocks();
	});

	test("getAvailableCurrencies returns currency list", async () => {
		const mockData ={usd:"US Dolar", eur:"Euro"};
		mockedAxios.get.mockResolvedValueOnce({data:mockData});

		const result  = await getAvailableCurrencies();

		expect(result).toEqual(mockData);
		expect(mockedAxios.get).toHaveBeenCalledWith(
			expect.stringContaining("currencies.json")
		);
	});

	test("getRatesByDate retun rates for a given date and base currency", async () => {
		const date ="2025-11-11";
		const base = "gbp";
		const mockRates = {gbp:{usd:1.25, eur:1.15}};
		mockedAxios.get.mockResolvedValueOnce({data:mockRates});

		const result = await getRatesByDate(date,base);

		expect(result).toEqual(mockRates[base]);
		expect(mockedAxios.get).toHaveBeenCalledWith(
			expect.stringContaining(`${base}.json`)
		);
	});

	test("getRatesWithChange calculates changes  vs previous day", async () => {
		const base ="gbp";
		const target = ["usd", "eur"];
		const dateStr = "2025-11-11";

		const todayRates = {gbp:{usd:1.25, eur:1.15}};
		const prevRates = {gbp:{usd:1.20, eur:1.10}};

		mockedAxios.get
		.mockResolvedValueOnce({data:todayRates})
		.mockResolvedValueOnce({data:prevRates});
			
		const result:CurrencyPairRate[] =await getRatesWithChange(
			base,target,dateStr
		);
		expect(result).toEqual([
			{date:dateStr, target:"usd", rate:1.25, change:((1.25-1.20)/1.20)*100,

			},
			{date:dateStr, target:"eur", rate:1.15, change:((1.15-1.10)/1.10)*100,},
		])

		//Ensure both API calls were made
		expect(mockedAxios.get).toHaveBeenCalledTimes(2)
	});

	test("getRatesWithChange handles missing rates gracefully", async () => {
    const base = "gbp";
    const target = ["usd"];
    const dateStr = "2025-11-11";

    const todayRates = { gbp: {} };
    const prevRates = { gbp: { usd: 1.2 } };

    mockedAxios.get
      .mockResolvedValueOnce({ data: todayRates })
      .mockResolvedValueOnce({ data: prevRates });

    const result = await getRatesWithChange(base, target, dateStr);

    expect(result).toEqual([
      {
        date: dateStr,
        target: "usd",
        rate: null,
        change: null,
      },
    ]);
  });











});