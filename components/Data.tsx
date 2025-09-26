import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Slider } from "./ui/slider";
import { Separator } from "./ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Clock,
  Calendar,
  Zap,
  TrendingUp,
  TrendingDown,
  Activity,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Play,
  Pause,
  Settings,
  Download,
  RefreshCw,
  AlertTriangle,
  Sun,
  Moon,
  Eye,
  EyeOff,
  Database,
  Brain,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Area, AreaChart, ComposedChart } from "recharts";
import { toast } from "sonner@2.0.3";
import { useLanguage } from "../contexts/LanguageContext";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";

interface DataPoint {
  timestamp: string;
  time: string;
  import: number; // 1.8.0 - Active Energy Import
  export: number; // 2.8.0 - Active Energy Export
  prediction?: boolean;
  isCurrentPoint?: boolean;
}

interface VirtualMeter {
  id: string;
  name: string;
  location: string;
  status: "online" | "offline" | "maintenance";
  obisCodes: string[];
}

type MissingDataAlgorithm = 'fillZero' | 'average' | 'interpolation' | 'lastKnown' | 'weightedAvg' | 'skipMissing';

interface SpecialCaseResult {
  capturePeriod: string;
  description: string;
  obisCode: string;
  value: number | null;
  scaledValue: number | null;
  unit: string;
  isMissing?: boolean;
}

// Mock Virtual Meters
const virtualMeters: VirtualMeter[] = [
  {
    id: "vm-1",
    name: "Main Grid Connection",
    location: "Primary Substation",
    status: "online",
    obisCodes: ["1.8.0", "2.8.0", "1.7.0", "2.7.0"]
  },
  {
    id: "vm-2", 
    name: "Solar Array System",
    location: "Rooftop Installation",
    status: "online",
    obisCodes: ["1.8.0", "2.8.0"]
  },
  {
    id: "vm-3",
    name: "Building Complex A",
    location: "East Wing",
    status: "online",
    obisCodes: ["1.8.0", "2.8.0", "3.8.0"]
  },
  {
    id: "vm-4",
    name: "Production Facility",
    location: "Manufacturing Floor",
    status: "maintenance",
    obisCodes: ["1.8.0", "1.7.0"]
  }
];

// Generate mock data with realistic patterns
const generateEnergyData = (timeRange: string, currentTime: Date = new Date()): DataPoint[] => {
  const data: DataPoint[] = [];
  let intervals: number;
  let intervalMinutes: number;
  
  switch (timeRange) {
    case "hour":
      intervals = 60;
      intervalMinutes = 1;
      break;
    case "day":
      intervals = 96; // 15-minute intervals
      intervalMinutes = 15;
      break;
    case "week":
      intervals = 168; // hourly intervals
      intervalMinutes = 60;
      break;
    case "month":
      intervals = 120; // 6-hour intervals
      intervalMinutes = 360;
      break;
    case "year":
      intervals = 365; // daily intervals
      intervalMinutes = 1440;
      break;
    default:
      intervals = 96;
      intervalMinutes = 15;
  }

  const totalMinutes = intervals * intervalMinutes;
  const startTime = new Date(currentTime.getTime() - totalMinutes * 60000);
  
  // Find the "current" point (about 80% through the data)
  const currentPointIndex = Math.floor(intervals * 0.8);
  
  for (let i = 0; i < intervals + 24; i++) { // Extra 24 points for predictions
    const pointTime = new Date(startTime.getTime() + i * intervalMinutes * 60000);
    const hour = pointTime.getHours();
    const dayOfWeek = pointTime.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const isPrediction = i > currentPointIndex;
    const isCurrentPoint = i === currentPointIndex;
    
    // Base consumption patterns
    let baseImport = 150; // Base load in kWh
    let baseExport = 0;
    
    // Time-based patterns
    if (hour >= 6 && hour <= 18) {
      // Daytime - higher consumption, potential solar export
      baseImport += 100 + Math.sin((hour - 6) / 12 * Math.PI) * 80;
      
      // Solar generation pattern (export during sunny hours)
      if (hour >= 9 && hour <= 16) {
        const solarPeak = Math.sin((hour - 9) / 7 * Math.PI);
        baseExport = solarPeak * 120 + Math.random() * 30;
        baseImport -= baseExport * 0.7; // Reduce import when exporting
      }
    } else {
      // Nighttime - lower consumption
      baseImport += 30 + Math.random() * 40;
    }
    
    // Weekend patterns
    if (isWeekend) {
      baseImport *= 0.7; // Lower consumption on weekends
      baseExport *= 0.8; // Less predictable solar patterns
    }
    
    // Add some randomness
    const importVariation = isPrediction ? Math.random() * 60 - 30 : Math.random() * 40 - 20;
    const exportVariation = isPrediction ? Math.random() * 40 - 20 : Math.random() * 25 - 12.5;
    
    // For predictions, add some uncertainty
    if (isPrediction) {
      const uncertainty = (i - currentPointIndex) * 2; // Increasing uncertainty over time
      baseImport += (Math.random() - 0.5) * uncertainty;
      baseExport += (Math.random() - 0.5) * uncertainty * 0.5;
    }
    
    const importValue = Math.max(0, baseImport + importVariation);
    const exportValue = Math.max(0, baseExport + exportVariation);
    
    data.push({
      timestamp: pointTime.toISOString(),
      time: timeRange === "hour" || timeRange === "day" 
        ? pointTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        : pointTime.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      import: Number(importValue.toFixed(2)),
      export: Number(exportValue.toFixed(2)),
      prediction: isPrediction,
      isCurrentPoint: isCurrentPoint
    });
  }
  
  return data;
};

export function Data() {
  const { t, formatDateTime } = useLanguage();
  const [timeRange, setTimeRange] = useState("day");
  const [selectedMeter, setSelectedMeter] = useState("vm-1");
  const [isRealTime, setIsRealTime] = useState(true);
  const [showImport, setShowImport] = useState(true);
  const [showExport, setShowExport] = useState(true);
  const [showPredictions, setShowPredictions] = useState(true);
  const [zoomLevel, setZoomLevel] = useState([0, 100]);
  const [data, setData] = useState<DataPoint[]>([]);
  
  // Special Cases state
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<MissingDataAlgorithm>('average');
  const [specialCaseResults, setSpecialCaseResults] = useState<SpecialCaseResult[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  
  // Generate initial data
  useEffect(() => {
    setData(generateEnergyData(timeRange, currentTime));
  }, [timeRange, selectedMeter, currentTime]);
  
  // Real-time updates
  useEffect(() => {
    if (isRealTime) {
      intervalRef.current = setInterval(() => {
        const now = new Date();
        setCurrentTime(now);
        // Only generate new data every 30 seconds to avoid too frequent updates
        if (now.getSeconds() % 30 === 0) {
          setData(generateEnergyData(timeRange, now));
        }
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRealTime, timeRange]);

  // Update special case results when algorithm changes
  useEffect(() => {
    setSpecialCaseResults(generateSpecialCaseData(selectedAlgorithm));
  }, [selectedAlgorithm]);
  
  // Filter data based on zoom level
  const filteredData = data.slice(
    Math.floor((data.length * zoomLevel[0]) / 100),
    Math.ceil((data.length * zoomLevel[1]) / 100)
  );
  
  // Find current point in filtered data
  const currentPointIndex = filteredData.findIndex(point => point.isCurrentPoint);
  const currentPoint = filteredData[currentPointIndex];
  
  // Create separate datasets for historical and prediction rendering
  const chartData = filteredData.map((point, index) => ({
    ...point,
    // Historical data (solid areas)
    importHistorical: index <= currentPointIndex ? point.import : null,
    exportHistorical: index <= currentPointIndex ? point.export : null,
    // Prediction data (dashed lines) 
    importPrediction: index >= currentPointIndex ? point.import : null,
    exportPrediction: index >= currentPointIndex ? point.export : null,
  }));
  
  // Calculate statistics
  const historicalData = chartData.filter((point, index) => index <= currentPointIndex);
  const predictionData = chartData.filter((point, index) => index > currentPointIndex);
  
  const avgImport = historicalData.length > 0 
    ? historicalData.reduce((sum, point) => sum + (point.import || 0), 0) / historicalData.length 
    : 0;
  const avgExport = historicalData.length > 0
    ? historicalData.reduce((sum, point) => sum + (point.export || 0), 0) / historicalData.length
    : 0;
  const totalImport = historicalData.reduce((sum, point) => sum + (point.import || 0), 0);
  const totalExport = historicalData.reduce((sum, point) => sum + (point.export || 0), 0);
  const netEnergy = totalImport - totalExport;
  
  // Get meter status color
  const getMeterStatusColor = (status: string) => {
    switch (status) {
      case "online": return "text-green-600 bg-green-100 border-green-200";
      case "offline": return "text-red-600 bg-red-100 border-red-200";
      case "maintenance": return "text-yellow-600 bg-yellow-100 border-yellow-200";
      default: return "text-gray-600 bg-gray-100 border-gray-200";
    }
  };
  
  const selectedMeterData = virtualMeters.find(m => m.id === selectedMeter);
  
  const handleZoomIn = () => {
    const range = zoomLevel[1] - zoomLevel[0];
    const newRange = Math.max(10, range * 0.7);
    const center = (zoomLevel[0] + zoomLevel[1]) / 2;
    const newStart = Math.max(0, center - newRange / 2);
    const newEnd = Math.min(100, center + newRange / 2);
    setZoomLevel([newStart, newEnd]);
  };
  
  const handleZoomOut = () => {
    const range = zoomLevel[1] - zoomLevel[0];
    const newRange = Math.min(100, range * 1.4);
    const center = (zoomLevel[0] + zoomLevel[1]) / 2;
    const newStart = Math.max(0, center - newRange / 2);
    const newEnd = Math.min(100, center + newRange / 2);
    setZoomLevel([newStart, newEnd]);
  };
  
  const handleZoomReset = () => {
    setZoomLevel([0, 100]);
  };
  
  const toggleRealTime = () => {
    setIsRealTime(!isRealTime);
    toast.success(t(!isRealTime ? 'data.realtimeEnabled' : 'data.realtimeDisabled'));
  };
  
  const exportData = () => {
    toast.success(t("data.exportingData"));
  };

  // Generate special case data with missing values
  const generateSpecialCaseData = (algorithm: MissingDataAlgorithm): SpecialCaseResult[] => {
    const baseData: SpecialCaseResult[] = [
      { capturePeriod: '15', description: 'Active Energy Import Total', obisCode: '1.8.0', value: 245.67, scaledValue: 245.67, unit: 'kWh' },
      { capturePeriod: '15', description: 'Active Energy Export Total', obisCode: '2.8.0', value: null, scaledValue: null, unit: 'kWh', isMissing: true },
      { capturePeriod: '10', description: 'Reactive Energy Import Total', obisCode: '3.8.0', value: 89.23, scaledValue: 89.23, unit: 'kvarh' },
      { capturePeriod: '1', description: 'Active Power Import', obisCode: '1.7.0', value: 156.45, scaledValue: 156.45, unit: 'kW' },
      { capturePeriod: 'Null', description: 'Voltage L1', obisCode: '32.7.0', value: null, scaledValue: null, unit: 'V', isMissing: true },
      { capturePeriod: '15', description: 'Current L1', obisCode: '31.7.0', value: 89.7, scaledValue: 89.7, unit: 'A' },
      { capturePeriod: '10', description: 'Power Factor Total', obisCode: '13.7.0', value: null, scaledValue: null, unit: '', isMissing: true },
      { capturePeriod: '1', description: 'Frequency', obisCode: '14.7.0', value: 50.02, scaledValue: 50.02, unit: 'Hz' },
    ];

    // Apply algorithm to missing data
    const processedData = baseData.map(item => {
      if (!item.isMissing) return item;

      let processedValue: number | null = null;
      let processedScaledValue: number | null = null;

      switch (algorithm) {
        case 'fillZero':
          processedValue = 0;
          processedScaledValue = 0;
          break;
        case 'average':
          // Calculate average from non-missing similar values
          const similarItems = baseData.filter(d => d.unit === item.unit && !d.isMissing);
          if (similarItems.length > 0) {
            const avgValue = similarItems.reduce((sum, d) => sum + (d.value || 0), 0) / similarItems.length;
            processedValue = Number(avgValue.toFixed(2));
            processedScaledValue = Number(avgValue.toFixed(2));
          }
          break;
        case 'interpolation':
          // Simple interpolation (mock values for demo)
          processedValue = item.obisCode === '2.8.0' ? 12.45 : 
                          item.obisCode === '32.7.0' ? 230.5 : 0.92;
          processedScaledValue = processedValue;
          break;
        case 'lastKnown':
          // Use last known value (mock historical data)
          processedValue = item.obisCode === '2.8.0' ? 8.90 : 
                          item.obisCode === '32.7.0' ? 229.8 : 0.88;
          processedScaledValue = processedValue;
          break;
        case 'weightedAvg':
          // Weighted average based on time proximity
          processedValue = item.obisCode === '2.8.0' ? 15.23 : 
                          item.obisCode === '32.7.0' ? 231.2 : 0.95;
          processedScaledValue = processedValue;
          break;
        case 'skipMissing':
          // Keep as null, don't process
          processedValue = null;
          processedScaledValue = null;
          break;
      }

      return {
        ...item,
        value: processedValue,
        scaledValue: processedScaledValue
      };
    });

    return processedData;
  };
  
  // Custom tooltip component
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const dataPoint = payload[0].payload;
      return (
        <div className="bg-card border rounded-lg p-3 shadow-lg">
          <p className="font-medium text-sm mb-2">{label}</p>
          {showImport && (
            <div className="flex items-center gap-2 text-sm">
              <div className="w-3 h-3 bg-chart-1 rounded-full"></div>
              <span>Import: {payload.find((p: any) => p.dataKey === 'import')?.value.toFixed(2)} kWh</span>
            </div>
          )}
          {showExport && (
            <div className="flex items-center gap-2 text-sm">
              <div className="w-3 h-3 bg-chart-2 rounded-full"></div>
              <span>Export: {payload.find((p: any) => p.dataKey === 'export')?.value.toFixed(2)} kWh</span>
            </div>
          )}
          {dataPoint.prediction && (
            <p className="text-xs text-muted-foreground mt-1">
              <Brain className="w-3 h-3 inline mr-1" />
              AI Prediction
            </p>
          )}
          {dataPoint.isCurrentPoint && (
            <p className="text-xs text-primary mt-1">
              <Activity className="w-3 h-3 inline mr-1" />
              Current Time
            </p>
          )}
        </div>
      );
    }
    return null;
  };
  
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">{t("data.title")}</h1>
          <p className="text-muted-foreground">{t("data.subtitle")}</p>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant={isRealTime ? "default" : "outline"}
            onClick={toggleRealTime}
            className={isRealTime ? "bg-gradient-to-r from-primary to-sidebar-accent hover:opacity-90" : ""}
          >
            {isRealTime ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
            {t(isRealTime ? "data.pauseRealtime" : "data.startRealtime")}
          </Button>
          <Button variant="outline" onClick={exportData}>
            <Download className="w-4 h-4 mr-2" />
            {t("common.export")} {t("navigation.data")}
          </Button>
        </div>
      </div>

      {/* Special Cases Panel */}
      <Card className="border-primary/20 bg-primary/5 dark:border-primary/30 dark:bg-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-primary" />
            Special Cases - Missing Data Handling
          </CardTitle>
          <CardDescription>
            Configure algorithms to handle missing data for aggregation reports and view results
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Algorithm Selection */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <label className="text-sm font-medium">Missing Data Algorithm</label>
              <Select value={selectedAlgorithm} onValueChange={(value: MissingDataAlgorithm) => setSelectedAlgorithm(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fillZero">
                    <div className="flex flex-col">
                      <span>Fill with Zero</span>
                      <span className="text-xs text-muted-foreground">Replace missing values with 0</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="average">
                    <div className="flex flex-col">
                      <span>Average</span>
                      <span className="text-xs text-muted-foreground">Use average of similar values</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="interpolation">
                    <div className="flex flex-col">
                      <span>Linear Interpolation</span>
                      <span className="text-xs text-muted-foreground">Interpolate between known values</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="lastKnown">
                    <div className="flex flex-col">
                      <span>Last Known Value</span>
                      <span className="text-xs text-muted-foreground">Use most recent valid measurement</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="weightedAvg">
                    <div className="flex flex-col">
                      <span>Weighted Average</span>
                      <span className="text-xs text-muted-foreground">Time-based weighted calculation</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="skipMissing">
                    <div className="flex flex-col">
                      <span>Skip Missing</span>
                      <span className="text-xs text-muted-foreground">Exclude from calculations</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Algorithm Description */}
            <div className="md:col-span-2 space-y-3">
              <label className="text-sm font-medium">Algorithm Description</label>
              <div className="p-4 bg-muted/50 rounded-lg">
                {selectedAlgorithm === 'fillZero' && (
                  <p className="text-sm">Replaces all missing data points with zero values. Simple but may skew averages downward.</p>
                )}
                {selectedAlgorithm === 'average' && (
                  <p className="text-sm">Calculates the mean of all available values with the same unit type. Good for stable measurements.</p>
                )}
                {selectedAlgorithm === 'interpolation' && (
                  <p className="text-sm">Estimates missing values using linear interpolation between known data points. Best for continuous data.</p>
                )}
                {selectedAlgorithm === 'lastKnown' && (
                  <p className="text-sm">Uses the most recent valid measurement for missing data. Suitable for slowly changing parameters.</p>
                )}
                {selectedAlgorithm === 'weightedAvg' && (
                  <p className="text-sm">Applies time-based weighting to nearby values, giving more importance to recent measurements.</p>
                )}
                {selectedAlgorithm === 'skipMissing' && (
                  <p className="text-sm">Excludes missing data from calculations entirely. May reduce dataset size but maintains accuracy.</p>
                )}
              </div>
            </div>
          </div>

          {/* Results Table */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Processing Results</label>
              <Badge variant="outline" className="text-xs">
                Algorithm: {selectedAlgorithm.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
              </Badge>
            </div>
            
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Capture Period</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>OBIS Code</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Scaled Value</TableHead>
                    <TableHead>Unit</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {specialCaseResults.map((result, index) => (
                    <TableRow 
                      key={index}
                      className={result.isMissing && selectedAlgorithm === 'skipMissing' ? 'opacity-50' : ''}
                    >
                      <TableCell>
                        <Badge variant={result.capturePeriod === 'Null' ? 'destructive' : 'secondary'}>
                          {result.capturePeriod}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{result.description}</TableCell>
                      <TableCell>
                        <code className="text-xs bg-muted px-2 py-1 rounded">{result.obisCode}</code>
                      </TableCell>
                      <TableCell>
                        {result.isMissing && result.value === null ? (
                          <span className="text-muted-foreground italic">Missing</span>
                        ) : result.value !== null ? (
                          <span className={result.isMissing ? 'text-primary font-medium' : ''}>
                            {result.value}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {result.isMissing && result.scaledValue === null ? (
                          <span className="text-muted-foreground italic">Missing</span>
                        ) : result.scaledValue !== null ? (
                          <span className={result.isMissing ? 'text-primary font-medium' : ''}>
                            {result.scaledValue}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell>{result.unit || '—'}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            
            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
              <div className="p-3 bg-muted/30 rounded-lg">
                <div className="text-xs text-muted-foreground">Total Records</div>
                <div className="text-lg font-medium">{specialCaseResults.length}</div>
              </div>
              <div className="p-3 bg-muted/30 rounded-lg">
                <div className="text-xs text-muted-foreground">Missing Data</div>
                <div className="text-lg font-medium text-destructive">
                  {specialCaseResults.filter(r => r.isMissing).length}
                </div>
              </div>
              <div className="p-3 bg-muted/30 rounded-lg">
                <div className="text-xs text-muted-foreground">Processed</div>
                <div className="text-lg font-medium text-primary">
                  {specialCaseResults.filter(r => r.isMissing && r.value !== null).length}
                </div>
              </div>
              <div className="p-3 bg-muted/30 rounded-lg">
                <div className="text-xs text-muted-foreground">Completion Rate</div>
                <div className="text-lg font-medium text-green-600">
                  {Math.round((specialCaseResults.filter(r => r.value !== null).length / specialCaseResults.length) * 100)}%
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filter Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Data Controls
          </CardTitle>
          <CardDescription>Configure time range, data sources, and visualization options</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Time Range Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Time Range</label>
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hour">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Last Hour
                    </div>
                  </SelectItem>
                  <SelectItem value="day">
                    <div className="flex items-center gap-2">
                      <Sun className="w-4 h-4" />
                      Last Day
                    </div>
                  </SelectItem>
                  <SelectItem value="week">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Last Week
                    </div>
                  </SelectItem>
                  <SelectItem value="month">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Last Month
                    </div>
                  </SelectItem>
                  <SelectItem value="year">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Last Year
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Virtual Meter Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Data Source</label>
              <Select value={selectedMeter} onValueChange={setSelectedMeter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {virtualMeters.map((meter) => (
                    <SelectItem key={meter.id} value={meter.id}>
                      <div className="flex items-center gap-2">
                        <Database className="w-4 h-4" />
                        <span>{meter.name}</span>
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${getMeterStatusColor(meter.status)}`}
                        >
                          {meter.status}
                        </Badge>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Data Series Toggles */}
            <div className="space-y-3">
              <label className="text-sm font-medium">Show Data Series</label>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Button
                    variant={showImport ? "default" : "outline"}
                    size="sm"
                    onClick={() => setShowImport(!showImport)}
                    className="h-8"
                  >
                    {showImport ? <Eye className="w-3 h-3 mr-1" /> : <EyeOff className="w-3 h-3 mr-1" />}
                    <div className="w-2 h-2 bg-chart-1 rounded-full mr-1"></div>
                    Import (1.8.0)
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant={showExport ? "default" : "outline"}
                    size="sm"
                    onClick={() => setShowExport(!showExport)}
                    className="h-8"
                  >
                    {showExport ? <Eye className="w-3 h-3 mr-1" /> : <EyeOff className="w-3 h-3 mr-1" />}
                    <div className="w-2 h-2 bg-chart-2 rounded-full mr-1"></div>
                    Export (2.8.0)
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant={showPredictions ? "default" : "outline"}
                    size="sm"
                    onClick={() => setShowPredictions(!showPredictions)}
                    className="h-8"
                  >
                    {showPredictions ? <Eye className="w-3 h-3 mr-1" /> : <EyeOff className="w-3 h-3 mr-1" />}
                    <Brain className="w-3 h-3 mr-1" />
                    Predictions
                  </Button>
                </div>
              </div>
            </div>

            {/* Zoom Controls */}
            <div className="space-y-3">
              <label className="text-sm font-medium">Zoom Controls</label>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={handleZoomIn}>
                  <ZoomIn className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={handleZoomOut}>
                  <ZoomOut className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={handleZoomReset}>
                  <RotateCcw className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Zoom: {Math.round(zoomLevel[1] - zoomLevel[0])}%</span>
                </div>
                <Slider
                  value={zoomLevel}
                  onValueChange={setZoomLevel}
                  max={100}
                  min={0}
                  step={1}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Status */}
      {selectedMeterData && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Database className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Selected Meter</p>
                  <p className="font-medium">{selectedMeterData.name}</p>
                  <p className="text-xs text-muted-foreground">{selectedMeterData.location}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-chart-1/10 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-chart-1" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Current Import</p>
                  <p className="font-medium">{currentPoint?.import.toFixed(2) || '0.00'} kWh</p>
                  <p className="text-xs text-muted-foreground">From grid (1.8.0)</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-chart-2/10 rounded-lg">
                  <TrendingDown className="w-5 h-5 text-chart-2" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Current Export</p>
                  <p className="font-medium">{currentPoint?.export.toFixed(2) || '0.00'} kWh</p>
                  <p className="text-xs text-muted-foreground">To grid (2.8.0)</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-destructive/10 rounded-lg">
                  <Zap className="w-5 h-5 text-destructive" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Net Energy</p>
                  <p className="font-medium">{netEnergy.toFixed(2)} kWh</p>
                  <p className="text-xs text-muted-foreground">
                    {netEnergy > 0 ? 'Consuming' : 'Producing'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Main Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Energy Flow Visualization
            {isRealTime && (
              <Badge variant="default" className="bg-green-600">
                <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                Live
              </Badge>
            )}
          </CardTitle>
          <CardDescription>
            Real-time energy import/export with AI predictions. The vertical line separates historical data from forecasts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-96 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData}>
                <defs>
                  {/* Gradients for filled areas */}
                  <linearGradient id="importGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0.05}/>
                  </linearGradient>
                  <linearGradient id="exportGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0.05}/>
                  </linearGradient>
                </defs>
                
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted-foreground))" opacity={0.3} />
                <XAxis 
                  dataKey="time" 
                  fontSize={12}
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  fontSize={12}
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  label={{ value: 'Energy (kWh)', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip content={<CustomTooltip />} />
                
                {/* Current time indicator - vertical line */}
                {currentPointIndex >= 0 && (
                  <ReferenceLine 
                    x={currentPoint?.time} 
                    stroke="hsl(var(--destructive))" 
                    strokeWidth={3}
                    strokeDasharray="0"
                    label={{ 
                      value: "NOW", 
                      position: "topRight", 
                      fill: "hsl(var(--destructive))",
                      fontSize: 12,
                      fontWeight: "bold"
                    }}
                  />
                )}
                
                {/* Historical Import Area (filled, solid) */}
                {showImport && (
                  <Area
                    type="monotone"
                    dataKey="importHistorical"
                    stroke="hsl(var(--chart-1))"
                    strokeWidth={2.5}
                    fill="url(#importGradient)"
                    dot={false}
                    connectNulls={false}
                  />
                )}
                
                {/* Historical Export Area (filled, solid) */}
                {showExport && (
                  <Area
                    type="monotone"
                    dataKey="exportHistorical"
                    stroke="hsl(var(--chart-2))"
                    strokeWidth={2.5}
                    fill="url(#exportGradient)"
                    dot={false}
                    connectNulls={false}
                  />
                )}
                
                {/* Prediction Import Line (dashed, no fill) */}
                {showImport && showPredictions && (
                  <Line
                    type="monotone"
                    dataKey="importPrediction"
                    stroke="hsl(var(--chart-1))"
                    strokeWidth={2.5}
                    strokeDasharray="8 6"
                    dot={false}
                    connectNulls={false}
                    strokeOpacity={0.8}
                  />
                )}
                
                {/* Prediction Export Line (dashed, no fill) */}
                {showExport && showPredictions && (
                  <Line
                    type="monotone"
                    dataKey="exportPrediction"
                    stroke="hsl(var(--chart-2))"
                    strokeWidth={2.5}
                    strokeDasharray="8 6"
                    dot={false}
                    connectNulls={false}
                    strokeOpacity={0.8}
                  />
                )}
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          
          {/* Enhanced Legend */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 p-4 bg-muted/30 rounded-lg">
            <div className="space-y-3">
              <h4 className="font-medium text-sm">Historical Data (Filled Areas)</h4>
              <div className="space-y-2">
                {showImport && (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-3 bg-chart-1/30 border-2 border-chart-1 rounded-sm"></div>
                    <span className="text-sm">Energy Import (1.8.0) - From Grid</span>
                  </div>
                )}
                {showExport && (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-3 bg-chart-2/30 border-2 border-chart-2 rounded-sm"></div>
                    <span className="text-sm">Energy Export (2.8.0) - To Grid (PV)</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-sm">AI Predictions & Indicators</h4>
              <div className="space-y-2">
                {showPredictions && (
                  <>
                    {showImport && (
                      <div className="flex items-center gap-2">
                        <div className="flex items-center">
                          <div className="w-2 h-0.5 bg-chart-1"></div>
                          <div className="w-1 h-0.5"></div>
                          <div className="w-2 h-0.5 bg-chart-1"></div>
                        </div>
                        <Brain className="w-3 h-3" />
                        <span className="text-sm">Import Forecast</span>
                      </div>
                    )}
                    {showExport && (
                      <div className="flex items-center gap-2">
                        <div className="flex items-center">
                          <div className="w-2 h-0.5 bg-chart-2"></div>
                          <div className="w-1 h-0.5"></div>
                          <div className="w-2 h-0.5 bg-chart-2"></div>
                        </div>
                        <Brain className="w-3 h-3" />
                        <span className="text-sm">Export Forecast</span>
                      </div>
                    )}
                  </>
                )}
                <div className="flex items-center gap-2">
                  <div className="w-4 h-0.5 bg-destructive"></div>
                  <Activity className="w-3 h-3" />
                  <span className="text-sm">Current Time Divider</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Historical Statistics</CardTitle>
            <CardDescription>Analysis of historical energy data</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Avg Import</span>
              <span className="font-medium">{avgImport.toFixed(2)} kWh</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Avg Export</span>
              <span className="font-medium">{avgExport.toFixed(2)} kWh</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Total Import</span>
              <span className="font-medium">{totalImport.toFixed(2)} kWh</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Total Export</span>
              <span className="font-medium">{totalExport.toFixed(2)} kWh</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">AI Predictions</CardTitle>
            <CardDescription>Next {timeRange} forecast analysis</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2 p-3 bg-primary/10 rounded-lg">
              <Brain className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm font-medium">Prediction Confidence</p>
                <p className="text-xs text-muted-foreground">87% accuracy based on historical patterns</p>
              </div>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Predicted Import</span>
              <span className="font-medium">{(avgImport * 1.05).toFixed(2)} kWh</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Predicted Export</span>
              <span className="font-medium">{(avgExport * 0.95).toFixed(2)} kWh</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">System Status</CardTitle>
            <CardDescription>Current operational status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm">Data Collection Active</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-sm">AI Models Running</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span className="text-sm">1 Meter in Maintenance</span>
            </div>
            <Separator />
            <div className="text-xs text-muted-foreground">
              Last updated: {new Date().toLocaleTimeString()}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}