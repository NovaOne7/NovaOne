import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { ScrollArea } from "./ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Progress } from "./ui/progress";
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine } from "recharts";
import { AlertTriangle, CheckCircle, XCircle, TrendingUp, Database, Settings, Info } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

interface DataGap {
  startTime: string;
  endTime: string;
  duration: number; // in minutes
  affectedMetrics: string[];
  severity: "low" | "medium" | "high";
  estimatedImpact: number; // percentage
}

interface MissingDataHandlerProps {
  onHandleGaps?: (method: string, gaps: DataGap[]) => void;
}

export function MissingDataHandler({ onHandleGaps }: MissingDataHandlerProps) {
  const { t } = useLanguage();
  const [selectedMethod, setSelectedMethod] = useState<string>("interpolation");
  const [qualityThreshold, setQualityThreshold] = useState<number>(95);

  // Sample data gaps for demonstration
  const dataGaps: DataGap[] = [
    {
      startTime: "25.09.2025 00:20",
      endTime: "25.09.2025 00:25",
      duration: 5,
      affectedMetrics: ["Acc 1.8.0", "d1.8.0"],
      severity: "low",
      estimatedImpact: 2.1
    },
    {
      startTime: "25.09.2025 01:10",
      endTime: "25.09.2025 01:20",
      duration: 10,
      affectedMetrics: ["Acc 3.8.0", "d3.8.0", "d3.8.0/dt"],
      severity: "medium",
      estimatedImpact: 8.3
    },
    {
      startTime: "25.09.2025 02:15",
      endTime: "25.09.2025 02:45",
      duration: 30,
      affectedMetrics: ["All metrics"],
      severity: "high",
      estimatedImpact: 25.7
    }
  ];

  // Sample time series data with gaps
  const timeSeriesData = [
    { time: "00:00", value: 245.6, quality: 100, hasData: true },
    { time: "00:15", value: 267.3, quality: 100, hasData: true },
    { time: "00:30", value: null, quality: 0, hasData: false },
    { time: "00:45", value: 289.1, quality: 100, hasData: true },
    { time: "01:00", value: 298.7, quality: 100, hasData: true },
    { time: "01:15", value: null, quality: 0, hasData: false },
    { time: "01:30", value: null, quality: 0, hasData: false },
    { time: "01:45", value: 312.4, quality: 100, hasData: true },
    { time: "02:00", value: 301.8, quality: 100, hasData: true }
  ];

  // Interpolated data
  const interpolatedData = useMemo(() => {
    const result = [...timeSeriesData];
    
    // Simple linear interpolation
    for (let i = 0; i < result.length; i++) {
      if (result[i].value === null) {
        // Find previous valid point
        let prevIndex = i - 1;
        while (prevIndex >= 0 && result[prevIndex].value === null) {
          prevIndex--;
        }
        
        // Find next valid point
        let nextIndex = i + 1;
        while (nextIndex < result.length && result[nextIndex].value === null) {
          nextIndex++;
        }
        
        if (prevIndex >= 0 && nextIndex < result.length) {
          const prevValue = result[prevIndex].value!;
          const nextValue = result[nextIndex].value!;
          const steps = nextIndex - prevIndex;
          const step = i - prevIndex;
          
          result[i] = {
            ...result[i],
            value: prevValue + ((nextValue - prevValue) * step / steps),
            quality: 75,
            hasData: false,
            interpolated: true
          };
        }
      }
    }
    
    return result;
  }, []);

  // Data quality metrics
  const qualityMetrics = useMemo(() => {
    const totalPoints = timeSeriesData.length;
    const validPoints = timeSeriesData.filter(d => d.hasData).length;
    const completeness = (validPoints / totalPoints) * 100;
    
    const gapSeverityCount = {
      low: dataGaps.filter(g => g.severity === "low").length,
      medium: dataGaps.filter(g => g.severity === "medium").length,
      high: dataGaps.filter(g => g.severity === "high").length
    };
    
    const totalGapDuration = dataGaps.reduce((sum, gap) => sum + gap.duration, 0);
    
    return {
      completeness,
      totalGaps: dataGaps.length,
      totalGapDuration,
      gapSeverityCount,
      averageGapDuration: dataGaps.length > 0 ? totalGapDuration / dataGaps.length : 0
    };
  }, [dataGaps]);

  const handleApplyMethod = () => {
    if (onHandleGaps) {
      onHandleGaps(selectedMethod, dataGaps);
    }
  };

  return (
    <div className="space-y-6">
      {/* Data Quality Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Data Completeness</p>
                <p className="text-2xl font-bold">{qualityMetrics.completeness.toFixed(1)}%</p>
              </div>
              <Database className={`h-8 w-8 ${qualityMetrics.completeness >= qualityThreshold ? 'text-green-500' : 'text-yellow-500'}`} />
            </div>
            <Progress value={qualityMetrics.completeness} className="mt-2" />
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Gaps</p>
                <p className="text-2xl font-bold">{qualityMetrics.totalGaps}</p>
                <p className="text-xs text-muted-foreground">{qualityMetrics.totalGapDuration} min total</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">High Severity</p>
                <p className="text-2xl font-bold">{qualityMetrics.gapSeverityCount.high}</p>
                <p className="text-xs text-muted-foreground">Critical gaps</p>
              </div>
              <XCircle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Gap Duration</p>
                <p className="text-2xl font-bold">{qualityMetrics.averageGapDuration.toFixed(0)}</p>
                <p className="text-xs text-muted-foreground">minutes</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Quality Alert */}
      {qualityMetrics.completeness < qualityThreshold && (
        <Alert className="border-orange-200 bg-orange-50">
          <AlertTriangle className="h-4 w-4 text-orange-600" />
          <AlertTitle className="text-orange-800">Data Quality Warning</AlertTitle>
          <AlertDescription className="text-orange-700">
            Data completeness ({qualityMetrics.completeness.toFixed(1)}%) is below the threshold ({qualityThreshold}%). 
            Consider applying gap-filling methods before generating aggregation reports.
          </AlertDescription>
        </Alert>
      )}

      {/* Gap Filling Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-primary" />
            Missing Data Handling Configuration
          </CardTitle>
          <CardDescription>
            Configure methods for handling missing data in aggregation reports
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Gap Filling Method</label>
              <Select value={selectedMethod} onValueChange={setSelectedMethod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="interpolation">Linear Interpolation</SelectItem>
                  <SelectItem value="carry-forward">Last Value Carry Forward</SelectItem>
                  <SelectItem value="average">Historical Average</SelectItem>
                  <SelectItem value="exclude">Exclude Missing Periods</SelectItem>
                  <SelectItem value="mark-only">Mark as Missing Only</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">Quality Threshold (%)</label>
              <Select value={qualityThreshold.toString()} onValueChange={(value) => setQualityThreshold(Number(value))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="90">90%</SelectItem>
                  <SelectItem value="95">95%</SelectItem>
                  <SelectItem value="98">98%</SelectItem>
                  <SelectItem value="99">99%</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">Max Gap Duration (min)</label>
              <Select defaultValue="30">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="60">1 hour</SelectItem>
                  <SelectItem value="120">2 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-end">
              <Button onClick={handleApplyMethod} className="w-full">
                Apply Method
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Visualization Tabs */}
      <Tabs defaultValue="gaps" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="gaps">Data Gaps</TabsTrigger>
          <TabsTrigger value="comparison">Before/After</TabsTrigger>
          <TabsTrigger value="quality">Quality Report</TabsTrigger>
        </TabsList>

        <TabsContent value="gaps" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Identified Data Gaps</CardTitle>
              <CardDescription>
                List of missing data periods and their impact on aggregation accuracy
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Start Time</TableHead>
                      <TableHead>End Time</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Affected Metrics</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Impact</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {dataGaps.map((gap, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{gap.startTime}</TableCell>
                        <TableCell>{gap.endTime}</TableCell>
                        <TableCell>{gap.duration} min</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {gap.affectedMetrics.map((metric, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {metric}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={gap.severity === "high" ? "destructive" : gap.severity === "medium" ? "default" : "secondary"}
                          >
                            {gap.severity}
                          </Badge>
                        </TableCell>
                        <TableCell>{gap.estimatedImpact.toFixed(1)}%</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Data Comparison: Original vs Processed</CardTitle>
              <CardDescription>
                Visualization showing original data with gaps and processed data with applied gap-filling method
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={interpolatedData}>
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
                    formatter={(value: any, name: string, props: any) => [
                      value ? value.toFixed(1) : 'Missing',
                      props.payload.interpolated ? 'Interpolated Value' : 'Original Value'
                    ]}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#2596be" 
                    strokeWidth={2} 
                    name="Power (kW)"
                    connectNulls={false}
                    dot={(props: any) => {
                      const { cx, cy, payload } = props;
                      if (payload.interpolated) {
                        return <circle cx={cx} cy={cy} r={4} fill="#ff6b6b" stroke="#fff" strokeWidth={2} />;
                      }
                      return <circle cx={cx} cy={cy} r={3} fill="#2596be" />;
                    }}
                  />
                  {/* Mark missing data periods */}
                  <ReferenceLine x="00:30" stroke="#ff6b6b" strokeDasharray="5 5" />
                  <ReferenceLine x="01:15" stroke="#ff6b6b" strokeDasharray="5 5" />
                  <ReferenceLine x="01:30" stroke="#ff6b6b" strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-4 flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#2596be]"></div>
                  <span>Original Data</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff6b6b]"></div>
                  <span>Interpolated Data</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-0.5 bg-[#ff6b6b] opacity-50" style={{ borderTop: '2px dashed #ff6b6b' }}></div>
                  <span>Missing Data Period</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quality" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="h-5 w-5" />
                  Quality Assessment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 border border-green-200">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="font-medium text-green-800">Good Quality Periods</span>
                    </div>
                    <span className="font-bold text-green-900">67%</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 rounded-lg bg-yellow-50 border border-yellow-200">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-600" />
                      <span className="font-medium text-yellow-800">Interpolated Periods</span>
                    </div>
                    <span className="font-bold text-yellow-900">22%</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 rounded-lg bg-red-50 border border-red-200">
                    <div className="flex items-center gap-2">
                      <XCircle className="h-4 w-4 text-red-600" />
                      <span className="font-medium text-red-800">Missing Periods</span>
                    </div>
                    <span className="font-bold text-red-900">11%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Linear interpolation</strong> is recommended for gaps shorter than 30 minutes.
                    </AlertDescription>
                  </Alert>
                  
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Historical average</strong> should be used for longer gaps during similar operating conditions.
                    </AlertDescription>
                  </Alert>
                  
                  <Alert>
                    <XCircle className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Exclude from aggregation</strong> for critical analysis when gaps exceed 1 hour.
                    </AlertDescription>
                  </Alert>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}