import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { ScrollArea } from "./ui/scroll-area";
import { Label } from "./ui/label";
import { BarChart, Bar, LineChart, Line, Area, AreaChart, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, TrendingDown, Activity, Zap, BarChart3, LineChart as LineChartIcon, Scatter3D, Table as TableIcon, Download, Filter, Eye, EyeOff } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

// Sample energy data based on the provided format
const sampleEnergyData = [
  {
    timestamp: "25.09.2025 00:15",
    "Acc_1_8_0": 681394.068,
    "unit_Acc_1_8_0": "kWh",
    "Acc_2_8_0": 297647.37,
    "unit_Acc_2_8_0": "kWh",
    "Acc_3_8_0": 40357.302,
    "unit_Acc_3_8_0": "kvarh",
    "Acc_4_8_0": 101875.89,
    "unit_Acc_4_8_0": "kvarh",
    "d1_8_0": 0.0,
    "unit_d1_8_0": "kWh",
    "d2_8_0": 0.0,
    "unit_d2_8_0": "kWh",
    "d3_8_0": 0.0,
    "unit_d3_8_0": "kvarh",
    "d4_8_0": 0.0,
    "unit_d4_8_0": "kvarh",
    "d1_8_0_dt": 0.0,
    "unit_d1_8_0_dt": "kW",
    "d2_8_0_dt": 0.0,
    "unit_d2_8_0_dt": "kW",
    "d3_8_0_dt": 0.0,
    "unit_d3_8_0_dt": "kVar",
    "d4_8_0_dt": 0.0,
    "unit_d4_8_0_dt": "kVar",
    "DP_vorhanden": 3,
    "DP_total": 3
  },
  {
    timestamp: "25.09.2025 00:30",
    "Acc_1_8_0": 681455.47,
    "unit_Acc_1_8_0": "kWh",
    "Acc_2_8_0": 297647.37,
    "unit_Acc_2_8_0": "kWh",
    "Acc_3_8_0": 40357.308,
    "unit_Acc_3_8_0": "kvarh",
    "Acc_4_8_0": 101880.166,
    "unit_Acc_4_8_0": "kvarh",
    "d1_8_0": 61.402,
    "unit_d1_8_0": "kWh",
    "d2_8_0": 0.0,
    "unit_d2_8_0": "kWh",
    "d3_8_0": 0.006,
    "unit_d3_8_0": "kvarh",
    "d4_8_0": 4.276,
    "unit_d4_8_0": "kvarh",
    "d1_8_0_dt": 245.608,
    "unit_d1_8_0_dt": "kW",
    "d2_8_0_dt": 0.0,
    "unit_d2_8_0_dt": "kW",
    "d3_8_0_dt": 0.024,
    "unit_d3_8_0_dt": "kVar",
    "d4_8_0_dt": 17.104,
    "unit_d4_8_0_dt": "kVar",
    "DP_vorhanden": 3,
    "DP_total": 3
  },
  {
    timestamp: "25.09.2025 00:45",
    "Acc_1_8_0": 681508.426,
    "unit_Acc_1_8_0": "kWh",
    "Acc_2_8_0": 297647.37,
    "unit_Acc_2_8_0": "kWh",
    "Acc_3_8_0": 40357.308,
    "unit_Acc_3_8_0": "kvarh",
    "Acc_4_8_0": 101885.052,
    "unit_Acc_4_8_0": "kvarh",
    "d1_8_0": 52.956,
    "unit_d1_8_0": "kWh",
    "d2_8_0": 0.0,
    "unit_d2_8_0": "kWh",
    "d3_8_0": 0.0,
    "unit_d3_8_0": "kvarh",
    "d4_8_0": 4.886,
    "unit_d4_8_0": "kvarh",
    "d1_8_0_dt": 211.824,
    "unit_d1_8_0_dt": "kW",
    "d2_8_0_dt": 0.0,
    "unit_d2_8_0_dt": "kW",
    "d3_8_0_dt": 0.0,
    "unit_d3_8_0_dt": "kVar",
    "d4_8_0_dt": 19.544,
    "unit_d4_8_0_dt": "kVar",
    "DP_vorhanden": 3,
    "DP_total": 3
  },
  {
    timestamp: "25.09.2025 01:00",
    "Acc_1_8_0": 681556.392,
    "unit_Acc_1_8_0": "kWh",
    "Acc_2_8_0": 297647.37,
    "unit_Acc_2_8_0": "kWh",
    "Acc_3_8_0": 40357.748,
    "unit_Acc_3_8_0": "kvarh",
    "Acc_4_8_0": 101887.646,
    "unit_Acc_4_8_0": "kvarh",
    "d1_8_0": 47.966,
    "unit_d1_8_0": "kWh",
    "d2_8_0": 0.0,
    "unit_d2_8_0": "kWh",
    "d3_8_0": 0.44,
    "unit_d3_8_0": "kvarh",
    "d4_8_0": 2.594,
    "unit_d4_8_0": "kvarh",
    "d1_8_0_dt": 191.864,
    "unit_d1_8_0_dt": "kW",
    "d2_8_0_dt": 0.0,
    "unit_d2_8_0_dt": "kW",
    "d3_8_0_dt": 1.76,
    "unit_d3_8_0_dt": "kVar",
    "d4_8_0_dt": 10.376,
    "unit_d4_8_0_dt": "kVar",
    "DP_vorhanden": 3,
    "DP_total": 3
  },
  {
    timestamp: "25.09.2025 01:15",
    "Acc_1_8_0": 681603.978,
    "unit_Acc_1_8_0": "kWh",
    "Acc_2_8_0": 297647.37,
    "unit_Acc_2_8_0": "kWh",
    "Acc_3_8_0": 40357.748,
    "unit_Acc_3_8_0": "kvarh",
    "Acc_4_8_0": 101893.186,
    "unit_Acc_4_8_0": "kvarh",
    "d1_8_0": 47.586,
    "unit_d1_8_0": "kWh",
    "d2_8_0": 0.0,
    "unit_d2_8_0": "kWh",
    "d3_8_0": 0.0,
    "unit_d3_8_0": "kvarh",
    "d4_8_0": 5.54,
    "unit_d4_8_0": "kvarh",
    "d1_8_0_dt": 190.344,
    "unit_d1_8_0_dt": "kW",
    "d2_8_0_dt": 0.0,
    "unit_d2_8_0_dt": "kW",
    "d3_8_0_dt": 0.0,
    "unit_d3_8_0_dt": "kVar",
    "d4_8_0_dt": 22.16,
    "unit_d4_8_0_dt": "kVar",
    "DP_vorhanden": 3,
    "DP_total": 3
  },
  {
    timestamp: "25.09.2025 01:30",
    "Acc_1_8_0": 681652.81,
    "unit_Acc_1_8_0": "kWh",
    "Acc_2_8_0": 297647.37,
    "unit_Acc_2_8_0": "kWh",
    "Acc_3_8_0": 40357.858,
    "unit_Acc_3_8_0": "kvarh",
    "Acc_4_8_0": 101898.07,
    "unit_Acc_4_8_0": "kvarh",
    "d1_8_0": 48.832,
    "unit_d1_8_0": "kWh",
    "d2_8_0": 0.0,
    "unit_d2_8_0": "kWh",
    "d3_8_0": 0.11,
    "unit_d3_8_0": "kvarh",
    "d4_8_0": 4.884,
    "unit_d4_8_0": "kvarh",
    "d1_8_0_dt": 195.328,
    "unit_d1_8_0_dt": "kW",
    "d2_8_0_dt": 0.0,
    "unit_d2_8_0_dt": "kW",
    "d3_8_0_dt": 0.44,
    "unit_d3_8_0_dt": "kVar",
    "d4_8_0_dt": 19.536,
    "unit_d4_8_0_dt": "kVar",
    "DP_vorhanden": 3,
    "DP_total": 3
  }
];

interface DataVisualizationProps {
  selectedDevice?: string;
  dataMode?: string;
  selectedDay?: string;
}

export function DataVisualization({ selectedDevice, dataMode, selectedDay }: DataVisualizationProps) {
  const { t } = useLanguage();
  const [selectedMetric, setSelectedMetric] = useState<string>("accumulator");
  const [chartType, setChartType] = useState<string>("line");
  const [aggregationLevel, setAggregationLevel] = useState<string>("none");
  
  // Data point visibility toggles
  const [visibleDataPoints, setVisibleDataPoints] = useState({
    acc1: true,
    acc2: true,
    acc3: true,
    acc4: true,
    delta1: true,
    delta2: true,
    delta3: true,
    delta4: true,
    power1: true,
    power2: true,
    power3: true,
    power4: true,
    dp: true
  });

  const dataPointLabels = {
    acc1: "Acc 1.8.0",
    acc2: "Acc 2.8.0", 
    acc3: "Acc 3.8.0",
    acc4: "Acc 4.8.0",
    delta1: "d1.8.0",
    delta2: "d2.8.0",
    delta3: "d3.8.0",
    delta4: "d4.8.0",
    power1: "d1.8.0/dt",
    power2: "d2.8.0/dt",
    power3: "d3.8.0/dt",
    power4: "d4.8.0/dt",
    dp: "DP"
  };

  const toggleDataPoint = (key: string) => {
    setVisibleDataPoints(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Process data for charts
  const chartData = useMemo(() => {
    return sampleEnergyData.map((item, index) => ({
      time: item.timestamp.split(' ')[1], // Extract time part
      date: item.timestamp.split(' ')[0], // Extract date part
      fullTimestamp: item.timestamp,
      // Accumulator Values
      acc1: item.Acc_1_8_0,
      acc2: item.Acc_2_8_0,
      acc3: item.Acc_3_8_0,
      acc4: item.Acc_4_8_0,
      // Delta Values
      delta1: item.d1_8_0,
      delta2: item.d2_8_0,
      delta3: item.d3_8_0,
      delta4: item.d4_8_0,
      // Power Values (derivatives)
      power1: item.d1_8_0_dt,
      power2: item.d2_8_0_dt,
      power3: item.d3_8_0_dt,
      power4: item.d4_8_0_dt,
      // Data points
      dpAvailable: item.DP_vorhanden,
      dpTotal: item.DP_total,
      index
    }));
  }, []);

  // Aggregation function
  const aggregatedData = useMemo(() => {
    if (aggregationLevel === "none") return chartData;
    
    // For demo purposes, we'll create hourly aggregation
    const aggregated = chartData.reduce((acc, item, index) => {
      const hourKey = Math.floor(index / 4); // Every 4 entries = 1 hour (15min intervals)
      
      if (!acc[hourKey]) {
        acc[hourKey] = {
          time: `Hour ${hourKey + 1}`,
          acc1: 0,
          acc2: 0,
          acc3: 0,
          acc4: 0,
          delta1: 0,
          delta2: 0,
          delta3: 0,
          delta4: 0,
          power1: 0,
          power2: 0,
          power3: 0,
          power4: 0,
          count: 0
        };
      }
      
      acc[hourKey].acc1 = Math.max(acc[hourKey].acc1, item.acc1);
      acc[hourKey].acc2 = Math.max(acc[hourKey].acc2, item.acc2);
      acc[hourKey].acc3 = Math.max(acc[hourKey].acc3, item.acc3);
      acc[hourKey].acc4 = Math.max(acc[hourKey].acc4, item.acc4);
      acc[hourKey].delta1 += item.delta1;
      acc[hourKey].delta2 += item.delta2;
      acc[hourKey].delta3 += item.delta3;
      acc[hourKey].delta4 += item.delta4;
      acc[hourKey].power1 += item.power1;
      acc[hourKey].power2 += item.power2;
      acc[hourKey].power3 += item.power3;
      acc[hourKey].power4 += item.power4;
      acc[hourKey].count++;
      
      return acc;
    }, {} as any);
    
    return Object.values(aggregated).map((item: any) => ({
      ...item,
      power1: item.power1 / item.count,
      power2: item.power2 / item.count,
      power3: item.power3 / item.count,
      power4: item.power4 / item.count,
    }));
  }, [chartData, aggregationLevel]);

  const getRelevantDataPoints = (metric: string) => {
    if (metric === "accumulator") {
      return [
        { key: 'acc1', label: 'Acc 1.8.0' },
        { key: 'acc2', label: 'Acc 2.8.0' },
        { key: 'acc3', label: 'Acc 3.8.0' },
        { key: 'acc4', label: 'Acc 4.8.0' }
      ];
    } else if (metric === "delta") {
      return [
        { key: 'delta1', label: 'd1.8.0' },
        { key: 'delta2', label: 'd2.8.0' },
        { key: 'delta3', label: 'd3.8.0' },
        { key: 'delta4', label: 'd4.8.0' }
      ];
    } else if (metric === "power") {
      return [
        { key: 'power1', label: 'd1.8.0/dt' },
        { key: 'power2', label: 'd2.8.0/dt' },
        { key: 'power3', label: 'd3.8.0/dt' },
        { key: 'power4', label: 'd4.8.0/dt' }
      ];
    }
    return [];
  };

  const renderChartVisibilityControls = () => {
    const relevantDataPoints = getRelevantDataPoints(selectedMetric);
    
    return (
      <div className="flex flex-wrap items-center justify-center gap-3 mt-4 pt-4 border-t border-border">
        {relevantDataPoints.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => toggleDataPoint(key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs transition-all ${
              visibleDataPoints[key as keyof typeof visibleDataPoints]
                ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {visibleDataPoints[key as keyof typeof visibleDataPoints] ? (
              <Eye className="h-3 w-3" />
            ) : (
              <EyeOff className="h-3 w-3" />
            )}
            {label}
          </button>
        ))}
      </div>
    );
  };

  const renderChart = () => {
    const data = aggregatedData;
    
    if (selectedMetric === "accumulator") {
      if (chartType === "line") {
        return (
          <div>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="time" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Legend />
                {visibleDataPoints.acc1 && <Line type="monotone" dataKey="acc1" stroke="#2596be" strokeWidth={2} name="Acc 1.8.0 (kWh)" />}
                {visibleDataPoints.acc2 && <Line type="monotone" dataKey="acc2" stroke="#4db3d3" strokeWidth={2} name="Acc 2.8.0 (kWh)" />}
                {visibleDataPoints.acc3 && <Line type="monotone" dataKey="acc3" stroke="#1a5670" strokeWidth={2} name="Acc 3.8.0 (kvarh)" />}
                {visibleDataPoints.acc4 && <Line type="monotone" dataKey="acc4" stroke="#6b7280" strokeWidth={2} name="Acc 4.8.0 (kvarh)" />}
              </LineChart>
            </ResponsiveContainer>
            {renderChartVisibilityControls()}
          </div>
        );
      } else if (chartType === "area") {
        return (
          <div>
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="time" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Legend />
                {visibleDataPoints.acc1 && <Area type="monotone" dataKey="acc1" stackId="1" stroke="#2596be" fill="#2596be" fillOpacity={0.3} name="Acc 1.8.0 (kWh)" />}
                {visibleDataPoints.acc2 && <Area type="monotone" dataKey="acc2" stackId="2" stroke="#4db3d3" fill="#4db3d3" fillOpacity={0.3} name="Acc 2.8.0 (kWh)" />}
              </AreaChart>
            </ResponsiveContainer>
            {renderChartVisibilityControls()}
          </div>
        );
      } else if (chartType === "bar") {
        return (
          <div>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="time" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Legend />
                {visibleDataPoints.acc1 && <Bar dataKey="acc1" fill="#2596be" name="Acc 1.8.0 (kWh)" />}
                {visibleDataPoints.acc2 && <Bar dataKey="acc2" fill="#4db3d3" name="Acc 2.8.0 (kWh)" />}
                {visibleDataPoints.acc3 && <Bar dataKey="acc3" fill="#1a5670" name="Acc 3.8.0 (kvarh)" />}
                {visibleDataPoints.acc4 && <Bar dataKey="acc4" fill="#6b7280" name="Acc 4.8.0 (kvarh)" />}
              </BarChart>
            </ResponsiveContainer>
            {renderChartVisibilityControls()}
          </div>
        );
      }
    } else if (selectedMetric === "delta") {
      return (
        <div>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#ffffff', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Legend />
              {visibleDataPoints.delta1 && <Bar dataKey="delta1" fill="#2596be" name="Delta 1.8.0 (kWh)" />}
              {visibleDataPoints.delta2 && <Bar dataKey="delta2" fill="#4db3d3" name="Delta 2.8.0 (kWh)" />}
              {visibleDataPoints.delta3 && <Bar dataKey="delta3" fill="#1a5670" name="Delta 3.8.0 (kvarh)" />}
              {visibleDataPoints.delta4 && <Bar dataKey="delta4" fill="#6b7280" name="Delta 4.8.0 (kvarh)" />}
            </BarChart>
          </ResponsiveContainer>
          {renderChartVisibilityControls()}
        </div>
      );
    } else if (selectedMetric === "power") {
      return (
        <div>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#ffffff', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Legend />
              {visibleDataPoints.power1 && <Line type="monotone" dataKey="power1" stroke="#2596be" strokeWidth={2} name="Power 1.8.0/dt (kW)" />}
              {visibleDataPoints.power2 && <Line type="monotone" dataKey="power2" stroke="#4db3d3" strokeWidth={2} name="Power 2.8.0/dt (kW)" />}
              {visibleDataPoints.power3 && <Line type="monotone" dataKey="power3" stroke="#1a5670" strokeWidth={2} name="Power 3.8.0/dt (kVar)" />}
              {visibleDataPoints.power4 && <Line type="monotone" dataKey="power4" stroke="#6b7280" strokeWidth={2} name="Power 4.8.0/dt (kVar)" />}
            </LineChart>
          </ResponsiveContainer>
          {renderChartVisibilityControls()}
        </div>
      );
    }
    
    // Fallback chart for unsupported combinations
    return (
      <div>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="time" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#ffffff', 
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Legend />
            <Line type="monotone" dataKey="acc1" stroke="#2596be" strokeWidth={2} name="Default Data" />
          </LineChart>
        </ResponsiveContainer>
        {renderChartVisibilityControls()}
      </div>
    );
  };

  const getMetricSummary = () => {
    const latest = chartData[chartData.length - 1];
    const previous = chartData[chartData.length - 2];
    
    if (selectedMetric === "accumulator") {
      return {
        current: latest?.acc1.toLocaleString() || "0",
        change: latest && previous ? ((latest.acc1 - previous.acc1) / previous.acc1 * 100).toFixed(1) : "0",
        unit: "kWh",
        trend: latest && previous ? latest.acc1 > previous.acc1 : false
      };
    } else if (selectedMetric === "delta") {
      const totalDelta = latest ? latest.delta1 + latest.delta2 + latest.delta3 + latest.delta4 : 0;
      const prevTotalDelta = previous ? previous.delta1 + previous.delta2 + previous.delta3 + previous.delta4 : 0;
      return {
        current: totalDelta.toLocaleString(),
        change: prevTotalDelta > 0 ? ((totalDelta - prevTotalDelta) / prevTotalDelta * 100).toFixed(1) : "0",
        unit: "kWh/kvarh",
        trend: totalDelta > prevTotalDelta
      };
    } else {
      const totalPower = latest ? latest.power1 + latest.power2 + latest.power3 + latest.power4 : 0;
      const prevTotalPower = previous ? previous.power1 + previous.power2 + previous.power3 + previous.power4 : 0;
      return {
        current: totalPower.toLocaleString(),
        change: prevTotalPower > 0 ? ((totalPower - prevTotalPower) / prevTotalPower * 100).toFixed(1) : "0",
        unit: "kW/kVar",
        trend: totalPower > prevTotalPower
      };
    }
  };

  const summary = getMetricSummary();

  return (
    <div className="space-y-6">
      {/* Data Visualization Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Energy Data Visualization
              </CardTitle>
              <CardDescription>
                Comprehensive analysis and visualization of energy consumption data
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-primary border-primary">
                Real-time Data
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Control Panel */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Visualization Controls
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="text-sm font-medium mb-2 block">Metric Type</label>
              <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                <SelectTrigger>
                  <SelectValue placeholder="Select metric" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="accumulator">Accumulator Values</SelectItem>
                  <SelectItem value="delta">Delta Values</SelectItem>
                  <SelectItem value="power">Power Values</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">Chart Type</label>
              <Select value={chartType} onValueChange={setChartType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select chart type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="line">Line Chart</SelectItem>
                  <SelectItem value="bar">Bar Chart</SelectItem>
                  <SelectItem value="area">Area Chart</SelectItem>
                  <SelectItem value="scatter">Scatter Plot</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">Aggregation</label>
              <Select value={aggregationLevel} onValueChange={setAggregationLevel}>
                <SelectTrigger>
                  <SelectValue placeholder="Select aggregation" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No Aggregation</SelectItem>
                  <SelectItem value="hourly">Hourly</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-end">
              <Button className="w-full">
                <BarChart3 className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </div>


        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Current Value</p>
                <p className="text-2xl font-bold">{summary.current}</p>
                <p className="text-xs text-muted-foreground">{summary.unit}</p>
              </div>
              <div className={`flex items-center text-sm ${summary.trend ? 'text-green-600' : 'text-red-600'}`}>
                {summary.trend ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                <span className="ml-1">{summary.change}%</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Data Points</p>
                <p className="text-2xl font-bold">{chartData.length}</p>
                <p className="text-xs text-muted-foreground">15-min intervals</p>
              </div>
              <Activity className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Coverage</p>
                <p className="text-2xl font-bold">100%</p>
                <p className="text-xs text-muted-foreground">Data availability</p>
              </div>
              <Zap className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Time Range</p>
                <p className="text-2xl font-bold">1.5h</p>
                <p className="text-xs text-muted-foreground">Sep 25, 2025</p>
              </div>
              <Activity className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Visualization */}
      <Tabs defaultValue="charts" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="charts" className="flex items-center gap-2">
            <LineChartIcon className="h-4 w-4" />
            Charts
          </TabsTrigger>
          <TabsTrigger value="table" className="flex items-center gap-2">
            <TableIcon className="h-4 w-4" />
            Raw Data
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="charts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="capitalize">
                {selectedMetric} Values - {chartType} Chart
              </CardTitle>
              <CardDescription>
                {aggregationLevel !== "none" && `${aggregationLevel} aggregated data - `}
                Real-time energy monitoring data visualization
              </CardDescription>
            </CardHeader>
            <CardContent>
              {renderChart()}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="table" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Raw Energy Data Table</CardTitle>
                  <CardDescription>
                    Complete dataset with all measured parameters and timestamps
                  </CardDescription>
                </div>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Export CSV
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>
                        <div className="flex items-center gap-2">
                          Acc 1.8.0
                          <button
                            onClick={() => toggleDataPoint('acc1')}
                            className={`p-0.5 rounded transition-colors ${
                              visibleDataPoints.acc1 
                                ? 'text-primary hover:text-primary/80' 
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {visibleDataPoints.acc1 ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                          </button>
                        </div>
                      </TableHead>
                      <TableHead>
                        <div className="flex items-center gap-2">
                          Acc 2.8.0
                          <button
                            onClick={() => toggleDataPoint('acc2')}
                            className={`p-0.5 rounded transition-colors ${
                              visibleDataPoints.acc2 
                                ? 'text-primary hover:text-primary/80' 
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {visibleDataPoints.acc2 ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                          </button>
                        </div>
                      </TableHead>
                      <TableHead>
                        <div className="flex items-center gap-2">
                          Acc 3.8.0
                          <button
                            onClick={() => toggleDataPoint('acc3')}
                            className={`p-0.5 rounded transition-colors ${
                              visibleDataPoints.acc3 
                                ? 'text-primary hover:text-primary/80' 
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {visibleDataPoints.acc3 ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                          </button>
                        </div>
                      </TableHead>
                      <TableHead>
                        <div className="flex items-center gap-2">
                          Acc 4.8.0
                          <button
                            onClick={() => toggleDataPoint('acc4')}
                            className={`p-0.5 rounded transition-colors ${
                              visibleDataPoints.acc4 
                                ? 'text-primary hover:text-primary/80' 
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {visibleDataPoints.acc4 ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                          </button>
                        </div>
                      </TableHead>
                      <TableHead>
                        <div className="flex items-center gap-2">
                          d1.8.0
                          <button
                            onClick={() => toggleDataPoint('delta1')}
                            className={`p-0.5 rounded transition-colors ${
                              visibleDataPoints.delta1 
                                ? 'text-primary hover:text-primary/80' 
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {visibleDataPoints.delta1 ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                          </button>
                        </div>
                      </TableHead>
                      <TableHead>
                        <div className="flex items-center gap-2">
                          d2.8.0
                          <button
                            onClick={() => toggleDataPoint('delta2')}
                            className={`p-0.5 rounded transition-colors ${
                              visibleDataPoints.delta2 
                                ? 'text-primary hover:text-primary/80' 
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {visibleDataPoints.delta2 ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                          </button>
                        </div>
                      </TableHead>
                      <TableHead>
                        <div className="flex items-center gap-2">
                          d3.8.0
                          <button
                            onClick={() => toggleDataPoint('delta3')}
                            className={`p-0.5 rounded transition-colors ${
                              visibleDataPoints.delta3 
                                ? 'text-primary hover:text-primary/80' 
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {visibleDataPoints.delta3 ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                          </button>
                        </div>
                      </TableHead>
                      <TableHead>
                        <div className="flex items-center gap-2">
                          d4.8.0
                          <button
                            onClick={() => toggleDataPoint('delta4')}
                            className={`p-0.5 rounded transition-colors ${
                              visibleDataPoints.delta4 
                                ? 'text-primary hover:text-primary/80' 
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {visibleDataPoints.delta4 ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                          </button>
                        </div>
                      </TableHead>
                      <TableHead>
                        <div className="flex items-center gap-2">
                          d1.8.0/dt
                          <button
                            onClick={() => toggleDataPoint('power1')}
                            className={`p-0.5 rounded transition-colors ${
                              visibleDataPoints.power1 
                                ? 'text-primary hover:text-primary/80' 
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {visibleDataPoints.power1 ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                          </button>
                        </div>
                      </TableHead>
                      <TableHead>
                        <div className="flex items-center gap-2">
                          d2.8.0/dt
                          <button
                            onClick={() => toggleDataPoint('power2')}
                            className={`p-0.5 rounded transition-colors ${
                              visibleDataPoints.power2 
                                ? 'text-primary hover:text-primary/80' 
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {visibleDataPoints.power2 ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                          </button>
                        </div>
                      </TableHead>
                      <TableHead>
                        <div className="flex items-center gap-2">
                          d3.8.0/dt
                          <button
                            onClick={() => toggleDataPoint('power3')}
                            className={`p-0.5 rounded transition-colors ${
                              visibleDataPoints.power3 
                                ? 'text-primary hover:text-primary/80' 
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {visibleDataPoints.power3 ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                          </button>
                        </div>
                      </TableHead>
                      <TableHead>
                        <div className="flex items-center gap-2">
                          d4.8.0/dt
                          <button
                            onClick={() => toggleDataPoint('power4')}
                            className={`p-0.5 rounded transition-colors ${
                              visibleDataPoints.power4 
                                ? 'text-primary hover:text-primary/80' 
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {visibleDataPoints.power4 ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                          </button>
                        </div>
                      </TableHead>
                      <TableHead>
                        <div className="flex items-center gap-2">
                          DP Available
                          <button
                            onClick={() => toggleDataPoint('dp')}
                            className={`p-0.5 rounded transition-colors ${
                              visibleDataPoints.dp 
                                ? 'text-primary hover:text-primary/80' 
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {visibleDataPoints.dp ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                          </button>
                        </div>
                      </TableHead>
                      <TableHead>DP Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sampleEnergyData.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{row.timestamp}</TableCell>
                        {visibleDataPoints.acc1 && <TableCell>{row.Acc_1_8_0.toLocaleString()} {row.unit_Acc_1_8_0}</TableCell>}
                        {visibleDataPoints.acc2 && <TableCell>{row.Acc_2_8_0.toLocaleString()} {row.unit_Acc_2_8_0}</TableCell>}
                        {visibleDataPoints.acc3 && <TableCell>{row.Acc_3_8_0.toLocaleString()} {row.unit_Acc_3_8_0}</TableCell>}
                        {visibleDataPoints.acc4 && <TableCell>{row.Acc_4_8_0.toLocaleString()} {row.unit_Acc_4_8_0}</TableCell>}
                        {visibleDataPoints.delta1 && <TableCell>{row.d1_8_0} {row.unit_d1_8_0}</TableCell>}
                        {visibleDataPoints.delta2 && <TableCell>{row.d2_8_0} {row.unit_d2_8_0}</TableCell>}
                        {visibleDataPoints.delta3 && <TableCell>{row.d3_8_0} {row.unit_d3_8_0}</TableCell>}
                        {visibleDataPoints.delta4 && <TableCell>{row.d4_8_0} {row.unit_d4_8_0}</TableCell>}
                        {visibleDataPoints.power1 && <TableCell>{row.d1_8_0_dt} {row.unit_d1_8_0_dt}</TableCell>}
                        {visibleDataPoints.power2 && <TableCell>{row.d2_8_0_dt} {row.unit_d2_8_0_dt}</TableCell>}
                        {visibleDataPoints.power3 && <TableCell>{row.d3_8_0_dt} {row.unit_d3_8_0_dt}</TableCell>}
                        {visibleDataPoints.power4 && <TableCell>{row.d4_8_0_dt} {row.unit_d4_8_0_dt}</TableCell>}
                        {visibleDataPoints.dp && <TableCell>{row.DP_vorhanden}</TableCell>}
                        {visibleDataPoints.dp && <TableCell>{row.DP_total}</TableCell>}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}