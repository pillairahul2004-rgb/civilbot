
export interface YAxisConfig {
  label: string;
  dataKey: string;
  color: string;
  yAxisId: 'left' | 'right';
}

export interface VisualizationData {
  chartType: 'LINE_CHART' | 'BAR_CHART';
  title: string;
  data: Record<string, string | number>[];
  xAxis: {
    label: string;
    dataKey: string;
  };
  yAxes: YAxisConfig[];
}

export interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  visualization?: VisualizationData;
  isTyping?: boolean;
}
