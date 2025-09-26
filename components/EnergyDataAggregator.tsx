import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { ScrollArea } from "./ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { BarChart, Bar, LineChart, Line, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from "recharts";
import { Calculator, TrendingUp, TrendingDown, BarChart3, PieChart as PieChartIcon, Calendar, AlertTriangle } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

interface AggregationConfig {
  timeframe: string;
  metrics: string[];
  operation: string;
}

interface EnergyDataAggregatorProps {
  rawData: any[];
}

export function EnergyDataAggregator({ rawData }: EnergyDataAggregatorProps) {
  const { t } = useLanguage();
  const [aggregationConfig, setAggregationConfig] = useState<AggregationConfig>({
    timeframe: "hourly",
    metrics: ["acc1", "delta1", "power1"],
    operation: "average"
  });

  // Sample data for demonstration
  const sampleData = [
    {
      timestamp: "25.09.2025 00:15",
      acc1: 681394.068, acc2: 297647.37, acc3: 40357.302, acc4: 101875.89,
      delta1: 0.0, delta2: 0.0, delta3: 0.0, delta4: 0.0,
      power1: 0.0, power2: 0.0, power3: 0.0, power4: 0.0
    },
    {
      timestamp: "25.09.2025 00:30",
      acc1: 681455.47, acc2: 297647.37, acc3: 40357.308, acc4: 101880.166,
      delta1: 61.402, delta2: 0.0, delta3: 0.006, delta4: 4.276,
      power1: 245.608, power2: 0.0, power3: 0.024, power4: 17.104
    },
    {
      timestamp: "25.09.2025 00:45",
      acc1: 681508.426, acc2: 297647.37, acc3: 40357.308, acc4: 101885.052,
      delta1: 52.956, delta2: 0.0, delta3: 0.0, delta4: 4.886,
      power1: 211.824, power2: 0.0, power3: 0.0, power4: 19.544
    },
    {
      timestamp: "25.09.2025 01:00",
      acc1: 681556.392, acc2: 297647.37, acc3: 40357.748, acc4: 101887.646,
      delta1: 47.966, delta2: 0.0, delta3: 0.44, delta4: 2.594,
      power1: 191.864, power2: 0.0, power3: 1.76, power4: 10.376
    },
    {
      timestamp: "25.09.2025 01:15",
      acc1: 681603.978, acc2: 297647.37, acc3: 40357.748, acc4: 101893.186,
      delta1: 47.586, delta2: 0.0, delta3: 0.0, delta4: 5.54,
      power1: 190.344, power2: 0.0, power3: 0.0, power4: 22.16
    },
    {
      timestamp: "25.09.2025 01:30",
      acc1: 681652.81, acc2: 297647.37, acc3: 40357.858, acc4: 101898.07,
      delta1: 48.832, delta2: 0.0, delta3: 0.11, delta4: 4.884,
      power1: 195.328, power2: 0.0, power3: 0.44, power4: 19.536
    }
  ];

  // Aggregation functions
  const aggregateData = useMemo(() => {
    const { timeframe, operation } = aggregationConfig;
    
    let groupSize = 1;
    let groupLabel = "15min";
    
    switch (timeframe) {
      case "hourly":
        groupSize = 4; // 4 x 15min = 1 hour
        groupLabel = "hour";
        break;
      case "daily":
        groupSize = 96; // 96 x 15min = 1 day
        groupLabel = "day";
        break;
      case "weekly":
        groupSize = 672; // 96 x 7 = 1 week
        groupLabel = "week";
        break;
    }

    const groups = [];
    for (let i = 0; i < sampleData.length; i += groupSize) {
      const group = sampleData.slice(i, i + groupSize);
      if (group.length === 0) continue;

      const aggregated: any = {
        period: `${groupLabel.charAt(0).toUpperCase() + groupLabel.slice(1)} ${Math.floor(i / groupSize) + 1}`,
        startTime: group[0].timestamp,
        endTime: group[group.length - 1].timestamp,
        dataPoints: group.length
      };

      // Aggregate each metric
      ['acc1', 'acc2', 'acc3', 'acc4', 'delta1', 'delta2', 'delta3', 'delta4', 'power1', 'power2', 'power3', 'power4'].forEach(metric => {
        const values = group.map(item => item[metric]).filter(val => val !== undefined);
        
        switch (operation) {
          case "sum":
            aggregated[metric] = values.reduce((sum, val) => sum + val, 0);
            break;
          case "average":
            aggregated[metric] = values.length > 0 ? values.reduce((sum, val) => sum + val, 0) / values.length : 0;
            break;
          case "max":
            aggregated[metric] = values.length > 0 ? Math.max(...values) : 0;
            break;
          case "min":
            aggregated[metric] = values.length > 0 ? Math.min(...values) : 0;
            break;
          default:
            aggregated[metric] = values.length > 0 ? values[values.length - 1] : 0;
        }
      });

      groups.push(aggregated);
    }

    return groups;
  }, [aggregationConfig]);

  // Statistical analysis
  const statistics = useMemo(() => {
    const metrics = ['acc1', 'delta1', 'power1'];
    const stats: any = {};

    metrics.forEach(metric => {
      const values = aggregateData.map(item => item[metric]).filter(val => val !== undefined && val !== null);
      
      if (values.length > 0) {
        const sorted = [...values].sort((a, b) => a - b);
        const sum = values.reduce((a, b) => a + b, 0);
        const mean = sum / values.length;
        const variance = values.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / values.length;
        
        stats[metric] = {
          min: Math.min(...values),
          max: Math.max(...values),
          mean: mean,
          median: sorted[Math.floor(sorted.length / 2)],
          stdDev: Math.sqrt(variance),
          total: sum,
          count: values.length
        };
      }
    });

    return stats;
  }, [aggregateData]);

  // Distribution data for pie chart
  const distributionData = useMemo(() => {
    const totalPower = aggregateData.reduce((sum, item) => sum + (item.power1 || 0), 0);
    const totalReactive = aggregateData.reduce((sum, item) => sum + (item.power3 || 0), 0);
    const totalEnergy = aggregateData.reduce((sum, item) => sum + (item.delta1 || 0), 0);
    
    return [
      { name: "Active Power", value: totalPower, color: "#2596be" },
      { name: "Reactive Power", value: totalReactive, color: "#4db3d3" },
      { name: "Energy Delta", value: totalEnergy * 10, color: "#1a5670" } // Scale for visibility
    ];
  }, [aggregateData]);

  return (
    <div className="space-y-6">
      {/* Aggregation Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-primary" />
            Data Aggregation & Analysis
          </CardTitle>
          <CardDescription>
            Configure aggregation parameters and analyze energy consumption patterns
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Timeframe</label>
              <Select 
                value={aggregationConfig.timeframe} 
                onValueChange={(value) => setAggregationConfig(prev => ({ ...prev, timeframe: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="raw">Raw Data (15min)</SelectItem>
                  <SelectItem value="hourly">Hourly</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">Operation</label>
              <Select 
                value={aggregationConfig.operation} 
                onValueChange={(value) => setAggregationConfig(prev => ({ ...prev, operation: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sum">Sum</SelectItem>
                  <SelectItem value="average">Average</SelectItem>
                  <SelectItem value="max">Maximum</SelectItem>
                  <SelectItem value="min">Minimum</SelectItem>
                  <SelectItem value="last">Last Value</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-end">
              <Button className="w-full">
                <BarChart3 className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.entries(statistics).map(([metric, stats]: [string, any]) => (
          <Card key={metric}>
            <CardContent className="p-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-sm text-muted-foreground">
                    {metric === 'acc1' ? 'Accumulator 1' : metric === 'delta1' ? 'Delta 1' : 'Power 1'}
                  </h3>
                  <Badge variant="secondary">{aggregationConfig.operation}</Badge>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>Mean:</span>
                    <span className="font-medium">{stats.mean.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Max:</span>
                    <span className="font-medium text-green-600">{stats.max.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Min:</span>
                    <span className="font-medium text-red-600">{stats.min.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Std Dev:</span>
                    <span className="font-medium">{stats.stdDev.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Visualization Tabs */}
      <Tabs defaultValue="aggregated" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="aggregated">Aggregated Data</TabsTrigger>
          <TabsTrigger value="distribution">Distribution</TabsTrigger>
          <TabsTrigger value="comparison">Comparison</TabsTrigger>
        </TabsList>

        <TabsContent value="aggregated" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Aggregated Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Aggregated Energy Consumption</CardTitle>
                <CardDescription>
                  {aggregationConfig.timeframe} {aggregationConfig.operation} values
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={aggregateData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="period" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="delta1" fill="#2596be" name="Delta 1 (kWh)" />
                    <Bar dataKey="power1" fill="#4db3d3" name="Power 1 (kW)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Trend Analysis */}
            <Card>
              <CardHeader>
                <CardTitle>Trend Analysis</CardTitle>
                <CardDescription>Power consumption trends over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={aggregateData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="period" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="power1" stroke="#2596be" strokeWidth={2} name="Power 1" />
                    <Line type="monotone" dataKey="power3" stroke="#1a5670" strokeWidth={2} name="Power 3" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Aggregated Data Table */}
          <Card>
            <CardHeader>
              <CardTitle>Aggregated Data Table</CardTitle>
              <CardDescription>
                Detailed {aggregationConfig.timeframe} aggregation with {aggregationConfig.operation} operation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Period</TableHead>
                      <TableHead>Start Time</TableHead>
                      <TableHead>End Time</TableHead>
                      <TableHead>Data Points</TableHead>
                      <TableHead>Acc 1</TableHead>
                      <TableHead>Delta 1</TableHead>
                      <TableHead>Power 1</TableHead>
                      <TableHead>Power 3</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {aggregateData.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{row.period}</TableCell>
                        <TableCell>{row.startTime}</TableCell>
                        <TableCell>{row.endTime}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{row.dataPoints}</Badge>
                        </TableCell>
                        <TableCell>{row.acc1.toLocaleString(undefined, { maximumFractionDigits: 2 })}</TableCell>
                        <TableCell>{row.delta1.toLocaleString(undefined, { maximumFractionDigits: 2 })}</TableCell>
                        <TableCell>{row.power1.toLocaleString(undefined, { maximumFractionDigits: 2 })}</TableCell>
                        <TableCell>{row.power3.toLocaleString(undefined, { maximumFractionDigits: 2 })}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="distribution" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="h-5 w-5" />
                  Energy Distribution
                </CardTitle>
                <CardDescription>Distribution of energy consumption by type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={distributionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {distributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Distribution Summary</CardTitle>
                <CardDescription>Breakdown of energy consumption components</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {distributionData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="font-medium">{item.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{item.value.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">
                          {((item.value / distributionData.reduce((sum, d) => sum + d.value, 0)) * 100).toFixed(1)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance Comparison</CardTitle>
              <CardDescription>Compare current performance with historical data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-800">Current Period</p>
                      <p className="text-2xl font-bold text-blue-900">245.6 kW</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-blue-600" />
                  </div>
                  <p className="text-xs text-blue-600 mt-2">Average power consumption</p>
                </div>

                <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-green-800">Previous Period</p>
                      <p className="text-2xl font-bold text-green-900">198.3 kW</p>
                    </div>
                    <TrendingDown className="h-8 w-8 text-green-600" />
                  </div>
                  <p className="text-xs text-green-600 mt-2">+23.9% increase</p>
                </div>

                <div className="p-4 rounded-lg bg-yellow-50 border border-yellow-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-yellow-800">Peak Demand</p>
                      <p className="text-2xl font-bold text-yellow-900">315.2 kW</p>
                    </div>
                    <AlertTriangle className="h-8 w-8 text-yellow-600" />
                  </div>
                  <p className="text-xs text-yellow-600 mt-2">85% of capacity</p>
                </div>

                <div className="p-4 rounded-lg bg-purple-50 border border-purple-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-purple-800">Efficiency</p>
                      <p className="text-2xl font-bold text-purple-900">92.3%</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-purple-600" />
                  </div>
                  <p className="text-xs text-purple-600 mt-2">Above target (90%)</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}