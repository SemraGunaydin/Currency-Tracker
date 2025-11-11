import type { FC } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import type { CurrencyPairRate } from "../types/currency";

interface Props {
  data: CurrencyPairRate[];
  targetA: string;
  targetB: string;
}

const CurrencyChart: FC<Props> = ({ data, targetA, targetB }) => {
  if (!data.length) return <p>No data to display.</p>;

  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="rate" name={`${targetA}/${targetB} Rate`} stroke="#8884d8" dot={false} />
        <Line type="monotone" dataKey="change" name="Daily Change (%)" stroke="#82ca9d" dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default CurrencyChart;