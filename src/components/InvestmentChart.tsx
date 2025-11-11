import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

import { formatter } from '@utils/investment';

interface ChartDataPoint {
  year: number;
  investedCapital: number;
  totalInterest: number;
  valueEndOfYear: number;
}

interface InvestmentChartProps {
  data: ChartDataPoint[];
}

export const InvestmentChart: React.FC<InvestmentChartProps> = ({ data }) => {
  const formatCurrency = (value: number) => formatter.format(value);

  return (
    <div id='investment-chart'>
      <ResponsiveContainer width='100%' height={300}>
        <BarChart data={data} margin={{ top: 5, right: 20, bottom: 30, left: 20 }}>
          <CartesianGrid strokeDasharray='3 3' stroke='#76c0ae' opacity={0.3} />
          <XAxis
            dataKey='year'
            stroke='#83e6c0'
            style={{ fontSize: '0.75rem' }}
            tick={{ fill: '#c2e9e0' }}
            label={{
              value: 'Year',
              position: 'insideBottom',
              offset: 0,
              style: { fill: '#83e6c0', fontSize: '0.8rem' },
            }}
          />
          <YAxis
            stroke='#83e6c0'
            style={{ fontSize: '0.75rem' }}
            tick={{ fill: '#c2e9e0' }}
            tickFormatter={formatCurrency}
            label={{
              value: 'Investment Value',
              angle: -90,
              position: 'insideLeft',
              offset: -5,
              style: { fill: '#83e6c0', fontSize: '0.8rem', textAnchor: 'middle' },
            }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(0, 0, 0, 0.9)',
              border: '1px solid rgba(118, 192, 174, 0.5)',
              borderRadius: '8px',
              color: '#e1eeeb',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
            }}
            formatter={(value: number) => formatCurrency(value)}
            labelStyle={{ color: '#e1eeeb', fontWeight: 'bold' }}
            itemStyle={{ color: '#e1eeeb' }}
          />
          <Legend wrapperStyle={{ color: '#c2e9e0', fontSize: '0.8rem' }} iconType='rect' />
          <Bar dataKey='investedCapital' stackId='a' fill='#307e6c' name='Invested Capital' />
          <Bar dataKey='totalInterest' stackId='a' fill='#83e6c0' name='Total Interest' />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
