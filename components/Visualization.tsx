
import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Line,
  Bar,
} from 'recharts';
import { VisualizationData } from '../types';

interface VisualizationProps {
  data: VisualizationData;
}

const Visualization: React.FC<VisualizationProps> = ({ data }) => {
  const { chartType, title, data: chartData, xAxis, yAxes } = data;

  const yAxisLeft = yAxes.find(axis => axis.yAxisId === 'left');
  const yAxisRight = yAxes.find(axis => axis.yAxisId === 'right');

  const renderChart = () => {
    switch (chartType) {
      case 'LINE_CHART':
        return (
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 25 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xAxis.dataKey} label={{ value: xAxis.label, position: 'insideBottom', offset: -15 }} />
            {yAxisLeft && <YAxis yAxisId="left" label={{ value: yAxisLeft.label, angle: -90, position: 'insideLeft' }} stroke={yAxisLeft.color} />}
            {yAxisRight && <YAxis yAxisId="right" orientation="right" label={{ value: yAxisRight.label, angle: -90, position: 'insideRight' }} stroke={yAxisRight.color} />}
            <Tooltip />
            <Legend verticalAlign="top" wrapperStyle={{paddingBottom: "10px"}} />
            {yAxes.map((axis) => (
              <Line key={axis.dataKey} type="monotone" yAxisId={axis.yAxisId} dataKey={axis.dataKey} stroke={axis.color} strokeWidth={2} dot={false} name={axis.label.split('(')[0].trim()} />
            ))}
          </LineChart>
        );
      case 'BAR_CHART':
        return (
          <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 25 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xAxis.dataKey} label={{ value: xAxis.label, position: 'insideBottom', offset: -15 }} />
            {yAxisLeft && <YAxis yAxisId="left" label={{ value: yAxisLeft.label, angle: -90, position: 'insideLeft' }} />}
            {yAxisRight && <YAxis yAxisId="right" orientation="right" label={{ value: yAxisRight.label, angle: -90, position: 'insideRight' }} />}
            <Tooltip />
            <Legend verticalAlign="top" wrapperStyle={{paddingBottom: "10px"}}/>
            {yAxes.map((axis) => (
              <Bar key={axis.dataKey} yAxisId={axis.yAxisId} dataKey={axis.dataKey} fill={axis.color} name={axis.label.split('(')[0].trim()} />
            ))}
          </BarChart>
        );
      default:
        return <p className="text-red-500">Unsupported chart type</p>;
    }
  };

  return (
    <div className="w-full h-80 bg-gray-50 p-2 rounded-lg border">
      <h4 className="text-center font-semibold text-gray-700 mb-2">{title}</h4>
      <ResponsiveContainer>
        {renderChart()}
      </ResponsiveContainer>
    </div>
  );
};

export default Visualization;
