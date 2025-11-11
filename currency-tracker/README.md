# Development to project
- npm run dev

# Run all Test
- npm test 

# if you want to test each file step by step
- npx jest src/__test__/CurrencySlector.test.tsx 
- npx jest src/__test__/CurrencyTable.test.tsx 
- npx jest src/__test__/DatePicker.test.tsx 
- npx jest src/__test__/CurrencyApi.test.ts 
- npx jest src/__test__/Home.test.tsx  

# Technologies used
- React
- Typescript
- Material UI (MUI)
- Vite
- React Query
- React testing library + jest
- Axios for API calls


# Features Projects
- View exchange rates of a selected base currency against multiple targets.
- Supports up to 7 target currencies at once.
- Keept min 3 currrency and max 7 currency on the tracker for add/remove
- Date selection using MUI Date Picker (up to 90 days in the past).
- Fetches real-time and historical data via currency API service.
- Fully written in TypeScript for better type safety.
- Includes unit tests using Jest + React Testing Library.