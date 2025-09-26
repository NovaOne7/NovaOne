import { useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Separator } from "./ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "./ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { ScrollArea } from "./ui/scroll-area";
import { 
  Database, 
  Plus, 
  Trash2, 
  Download, 
  Upload, 
  Settings as SettingsIcon,
  Zap,
  Cable,
  Activity,
  BarChart3,
  Eye,
  Edit3,
  Copy,
  FileText,
  Table,
  GripVertical,
  ChevronDown,
  Search,
  Filter,
  RefreshCw,
  Save,
  X,
  Check,
  AlertTriangle,
  Info
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { toast } from "sonner@2.0.3";

// OBIS Code Interface
interface ObisCode {
  id: string;
  code: string;
  description: string;
  unit: string;
  dataType: "energy" | "power" | "voltage" | "current" | "frequency" | "other";
  category: string;
  isActive: boolean;
}

// Tenant Interface
interface Tenant {
  id: string;
  name: string;
  addresses: Address[];
}

// Address Interface
interface Address {
  id: string;
  name: string;
  location: string;
  meters: Meter[];
}

// Meter Interface
interface Meter {
  id: string;
  name: string;
  serialNumber: string;
  type: "Ensor" | "Voltenic" | "Siemens";
  model: string; // Logical device name like 1ESR344081
  location: string;
  status: "online" | "offline" | "maintenance";
  lastReading: string;
  obisCodes: string[];
  isSelected: boolean;
  ctPrimary?: number;
  ctSecondary?: number;
  vtPrimary?: number;
  vtSecondary?: number;
  powerFactor?: number;
  installationType?: string;
  connectionType?: string;
  voltageLevel?: string;
  frequency?: string;
}

// Data Source Configuration
interface DataSourceConfig {
  id: string;
  name: string;
  meters: string[];
  obisCodes: string[];
  exportType: "single" | "aggregated";
  isActive: boolean;
}

// Mock OBIS Codes
const mockObisCodes: ObisCode[] = [
  {
    id: "obis-1",
    code: "1.8.0",
    description: "Active Energy Import Total",
    unit: "kWh",
    dataType: "energy",
    category: "Energy",
    isActive: true
  },
  {
    id: "obis-2",
    code: "2.8.0",
    description: "Active Energy Export Total",
    unit: "kWh",
    dataType: "energy",
    category: "Energy",
    isActive: true
  },
  {
    id: "obis-3",
    code: "1.7.0",
    description: "Active Power Import",
    unit: "kW",
    dataType: "power",
    category: "Power",
    isActive: true
  },
  {
    id: "obis-4",
    code: "2.7.0",
    description: "Active Power Export",
    unit: "kW",
    dataType: "power",
    category: "Power",
    isActive: true
  },
  {
    id: "obis-5",
    code: "3.8.0",
    description: "Reactive Energy Import",
    unit: "kVArh",
    dataType: "energy",
    category: "Reactive Energy",
    isActive: true
  },
  {
    id: "obis-6",
    code: "32.7.0",
    description: "Voltage L1",
    unit: "V",
    dataType: "voltage",
    category: "Voltage",
    isActive: true
  },
  {
    id: "obis-7",
    code: "31.7.0",
    description: "Current L1",
    unit: "A",
    dataType: "current",
    category: "Current",
    isActive: true
  },
  {
    id: "obis-8",
    code: "14.7.0",
    description: "Supply Frequency",
    unit: "Hz",
    dataType: "frequency",
    category: "Frequency",
    isActive: true
  }
];

// Mock Tenants with hierarchical structure
const mockTenants: Tenant[] = [
  {
    id: "tenant-sak",
    name: "Sak",
    addresses: [
      {
        id: "addr-sak-1",
        name: "Main Building - Electrical Room",
        location: "Hauptstrasse 123, 8001 Zürich",
        meters: [
          {
            id: "meter-sak-1",
            name: "Main Building Meter",
            serialNumber: "MB-001-2024",
            type: "Ensor",
            model: "1ESR344081",
            location: "Main Building - Electrical Room",
            status: "online",
            lastReading: "2024-01-16T10:30:00Z",
            obisCodes: ["obis-1", "obis-2", "obis-3", "obis-4", "obis-5"],
            isSelected: false
          }
        ]
      },
      {
        id: "addr-sak-2", 
        name: "Factory Floor - Line A",
        location: "Industriestrasse 45, 8005 Zürich",
        meters: [
          {
            id: "meter-sak-2",
            name: "Production Line A",
            serialNumber: "PL-A-002-2024",
            type: "Voltenic",
            model: "1ESR344099",
            location: "Factory Floor - Line A",
            status: "online",
            lastReading: "2024-01-16T10:25:00Z",
            obisCodes: ["obis-1", "obis-3", "obis-6", "obis-7"],
            isSelected: false
          }
        ]
      }
    ]
  },
  {
    id: "tenant-wwz",
    name: "WWZ", 
    addresses: [
      {
        id: "addr-wwz-1",
        name: "Office Building - Sub Panel",
        location: "Bahnhofstrasse 10, 6300 Zug",
        meters: [
          {
            id: "meter-wwz-1",
            name: "Office Complex",
            serialNumber: "OC-003-2024",
            type: "Siemens",
            model: "1ESR344082",
            location: "Office Building - Sub Panel",
            status: "online",
            lastReading: "2024-01-16T10:28:00Z",
            obisCodes: ["obis-1", "obis-2", "obis-3", "obis-6"],
            isSelected: false
          }
        ]
      }
    ]
  },
  {
    id: "tenant-ewz",
    name: "EWZ",
    addresses: [
      {
        id: "addr-ewz-1",
        name: "Warehouse - Main Distribution",
        location: "Seestrasse 88, 8002 Zürich",
        meters: [
          {
            id: "meter-ewz-1",
            name: "Warehouse Facility",
            serialNumber: "WH-004-2024",
            type: "Ensor",
            model: "1ESR344083",
            location: "Warehouse - Main Distribution",
            status: "maintenance",
            lastReading: "2024-01-15T16:00:00Z",
            obisCodes: ["obis-1", "obis-3", "obis-8"],
            isSelected: false
          }
        ]
      }
    ]
  },
  {
    id: "tenant-adelboden",
    name: "Adelboden",
    addresses: [
      {
        id: "addr-adelboden-1",
        name: "Ski Resort - Main Station",
        location: "Dorfstrasse 23, 3715 Adelboden",
        meters: [
          {
            id: "meter-adelboden-1",
            name: "Lift Station Alpha",
            serialNumber: "LS-A-005-2024",
            type: "Voltenic", 
            model: "1ESR344084",
            location: "Ski Resort - Main Station",
            status: "online",
            lastReading: "2024-01-16T09:15:00Z",
            obisCodes: ["obis-1", "obis-2", "obis-3"],
            isSelected: false
          },
          {
            id: "meter-adelboden-2",
            name: "Lodge Building Meter",
            serialNumber: "LB-006-2024",
            type: "Siemens",
            model: "1ESR344085",
            location: "Ski Resort - Main Station",
            status: "online",
            lastReading: "2024-01-16T09:20:00Z",
            obisCodes: ["obis-4", "obis-5", "obis-6"],
            isSelected: false
          }
        ]
      }
    ]
  }
];

// Flatten all meters for backward compatibility
const getAllMeters = (): Meter[] => {
  return mockTenants.flatMap(tenant => 
    tenant.addresses.flatMap(address => address.meters)
  );
};

// Mock Chart Data
const generateMockChartData = (obisCodes: string[], days: number = 7) => {
  const data = [];
  const now = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    const dataPoint: any = {
      date: date.toISOString().split('T')[0],
      timestamp: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    };
    
    obisCodes.forEach(obisId => {
      const obis = mockObisCodes.find(o => o.id === obisId);
      if (obis) {
        let value: number;
        switch (obis.dataType) {
          case 'energy':
            value = 1000 + Math.random() * 2000 + (i * 50);
            break;
          case 'power':
            value = 100 + Math.random() * 300;
            break;
          case 'voltage':
            value = 220 + Math.random() * 20;
            break;
          case 'current':
            value = 10 + Math.random() * 50;
            break;
          case 'frequency':
            value = 49.5 + Math.random() * 1;
            break;
          default:
            value = Math.random() * 100;
        }
        dataPoint[obis.code] = Number(value.toFixed(2));
      }
    });
    
    data.push(dataPoint);
  }
  
  return data;
};

export function Configuration() {
  const [obisCodes, setObisCodes] = useState<ObisCode[]>(mockObisCodes);
  const [tenants, setTenants] = useState<Tenant[]>(mockTenants);
  const [dataSources, setDataSources] = useState<DataSourceConfig[]>([]);
  const [selectedDataSource, setSelectedDataSource] = useState<DataSourceConfig | null>(null);
  const [draggedItem, setDraggedItem] = useState<{ type: 'obis' | 'meter'; id: string } | null>(null);
  const [isAddObisOpen, setIsAddObisOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [chartData, setChartData] = useState<any[]>([]);
  const [exportFormat, setExportFormat] = useState<"csv" | "xlsx">("csv");
  
  // Meter configuration states
  const [selectedTenant, setSelectedTenant] = useState<string>("");
  const [selectedAddress, setSelectedAddress] = useState<string>("");
  const [selectedMeter, setSelectedMeter] = useState<string>("");
  
  // Group creation states
  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false);
  const [groupName, setGroupName] = useState('');
  const [groupType, setGroupType] = useState<'virtual' | 'physical'>('virtual');
  const [selectedLoadProfile, setSelectedLoadProfile] = useState<string>('all');
  
  // Load profile configuration states
  const [loadProfileObisCodes, setLoadProfileObisCodes] = useState<string[]>(['0.9.1', '0.9.2', '42.0.0', '1.8.0', '2.8.0', '3.8.0', '4.8.0']);
  const [readingInterval, setReadingInterval] = useState<string>('15');
  const [baseUnit, setBaseUnit] = useState<string>('kWh');
  const [communicationPort, setCommunicationPort] = useState<string>('485');
  const [activeInterfaces, setActiveInterfaces] = useState<string[]>(['amera', 'egon']);
  
  const dropZoneRef = useRef<HTMLDivElement>(null);

  // Get all meters for backward compatibility
  const meters = getAllMeters();

  // Filter OBIS codes based on search and category
  const filteredObisCodes = obisCodes.filter(obis => {
    const matchesSearch = obis.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         obis.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || obis.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  // Get unique categories for filter
  const categories = Array.from(new Set(obisCodes.map(obis => obis.category)));

  // Handle drag start
  const handleDragStart = (type: 'obis' | 'meter', id: string) => {
    setDraggedItem({ type, id });
  };

  // Handle drop
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!draggedItem) return;

    const newDataSource: DataSourceConfig = {
      id: `ds-${Date.now()}`,
      name: `Data Source ${dataSources.length + 1}`,
      meters: draggedItem.type === 'meter' ? [draggedItem.id] : [],
      obisCodes: draggedItem.type === 'obis' ? [draggedItem.id] : [],
      exportType: 'single',
      isActive: true
    };

    setDataSources([...dataSources, newDataSource]);
    setDraggedItem(null);
    toast.success("Data source created successfully!");
  };

  // Handle drag over
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  // Add meter to data source
  const addMeterToDataSource = (dataSourceId: string, meterId: string) => {
    setDataSources(prev => prev.map(ds => 
      ds.id === dataSourceId 
        ? { ...ds, meters: [...ds.meters, meterId] }
        : ds
    ));
  };

  // Add OBIS code to data source
  const addObisToDataSource = (dataSourceId: string, obisId: string) => {
    setDataSources(prev => prev.map(ds => 
      ds.id === dataSourceId 
        ? { ...ds, obisCodes: [...ds.obisCodes, obisId] }
        : ds
    ));
  };

  // Remove item from data source
  const removeFromDataSource = (dataSourceId: string, type: 'meter' | 'obis', itemId: string) => {
    setDataSources(prev => prev.map(ds => 
      ds.id === dataSourceId 
        ? { 
            ...ds, 
            meters: type === 'meter' ? ds.meters.filter(id => id !== itemId) : ds.meters,
            obisCodes: type === 'obis' ? ds.obisCodes.filter(id => id !== itemId) : ds.obisCodes
          }
        : ds
    ));
  };

  // Generate chart data for selected data source
  const generateChartForDataSource = (dataSource: DataSourceConfig) => {
    if (dataSource.obisCodes.length === 0) {
      toast.error("Please add OBIS codes to generate chart data");
      return;
    }
    
    const data = generateMockChartData(dataSource.obisCodes);
    setChartData(data);
    setSelectedDataSource(dataSource);
    toast.success("Chart data generated successfully!");
  };

  // Export data
  const handleExport = (dataSource: DataSourceConfig) => {
    if (dataSource.obisCodes.length === 0) {
      toast.error("Please add OBIS codes before exporting");
      return;
    }
    
    const format = exportFormat.toUpperCase();
    toast.success(`Exporting data as ${format} format...`);
  };

  // Add OBIS code to load profile
  const handleAddLoadProfileObis = () => {
    // This would typically open a dialog to select from available OBIS codes
    const newObisCode = prompt("Enter OBIS code (e.g., 5.8.0):");
    if (newObisCode && !loadProfileObisCodes.includes(newObisCode)) {
      setLoadProfileObisCodes(prev => [...prev, newObisCode]);
    }
  };

  // Get data type color
  const getDataTypeColor = (dataType: string) => {
    switch (dataType) {
      case "energy": return "bg-green-100 text-green-800 border-green-200";
      case "power": return "bg-blue-100 text-blue-800 border-blue-200";
      case "voltage": return "bg-purple-100 text-purple-800 border-purple-200";
      case "current": return "bg-orange-100 text-orange-800 border-orange-200";
      case "frequency": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  // Get meter status color
  const getMeterStatusColor = (status: string) => {
    switch (status) {
      case "online": return "bg-green-100 text-green-800 border-green-200";
      case "offline": return "bg-red-100 text-red-800 border-red-200";
      case "maintenance": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Configuration</h1>
          <p className="text-muted-foreground">Configure data sources, OBIS codes, meters, and installation points</p>
        </div>
        <div className="flex items-center gap-4">
          <Dialog open={isAddObisOpen} onOpenChange={setIsAddObisOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Add OBIS Code
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New OBIS Code</DialogTitle>
                <DialogDescription>
                  Add a new OBIS code for data collection
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="obisCode">OBIS Code</Label>
                    <Input id="obisCode" placeholder="e.g. 1.8.0" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="obisDescription">Description</Label>
                    <Input id="obisDescription" placeholder="e.g. Active Energy Import Total" />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="obisDataType">Data Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="energy">Energy</SelectItem>
                        <SelectItem value="power">Power</SelectItem>
                        <SelectItem value="voltage">Voltage</SelectItem>
                        <SelectItem value="current">Current</SelectItem>
                        <SelectItem value="frequency">Frequency</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="obisCategory">Category</Label>
                    <Input id="obisCategory" placeholder="e.g. Energy" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="baseUnit">Base Unit</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select unit" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kW">kW</SelectItem>
                        <SelectItem value="kVa">kVa</SelectItem>
                        <SelectItem value="A">A</SelectItem>
                        <SelectItem value="%">%</SelectItem>
                        <SelectItem value="kWh">kWh</SelectItem>
                        <SelectItem value="V">V</SelectItem>
                        <SelectItem value="C">C</SelectItem>
                        <SelectItem value="kvarh">kvarh</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="baseFormat">Base Format</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="float">Float</SelectItem>
                        <SelectItem value="int">Integer</SelectItem>
                        <SelectItem value="string">String</SelectItem>
                        <SelectItem value="time">Time</SelectItem>
                        <SelectItem value="date">Date</SelectItem>
                        <SelectItem value="empty">Empty</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Boolean Options */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <Label>Configuration Options</Label>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="scalable" />
                        <Label htmlFor="scalable" className="text-sm">Scalable</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="ctVt" />
                        <Label htmlFor="ctVt" className="text-sm">CT or VT</Label>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label>Parse Options</Label>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="parseRegisters" />
                        <Label htmlFor="parseRegisters" className="text-sm">Parse as Registers</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="parseLoadProfile" />
                        <Label htmlFor="parseLoadProfile" className="text-sm">Parse as Load Profile</Label>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setIsAddObisOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsAddObisOpen(false)}>
                    Add OBIS Code
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Button className="bg-gradient-to-r from-primary to-sidebar-accent hover:opacity-90">
            <Save className="w-4 h-4 mr-2" />
            Save Configuration
          </Button>
        </div>
      </div>

      <Tabs defaultValue="data-sources" className="space-y-6">
        <TabsList className="grid w-full max-w-4xl grid-cols-4">
          <TabsTrigger value="data-sources">Data Source Configuration</TabsTrigger>
          <TabsTrigger value="load-profile">Load Profile Configuration</TabsTrigger>
          <TabsTrigger value="meters">Meter Configuration</TabsTrigger>
          <TabsTrigger value="groups">Group Configuration</TabsTrigger>
        </TabsList>

        {/* Data Source Configuration Tab */}
        <TabsContent value="data-sources" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Available Items */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5" />
                OBIS Codes
              </CardTitle>
              <CardDescription>Drag OBIS codes to create data sources</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search OBIS codes..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      {categories.map(category => (
                        <SelectItem key={category} value={category}>{category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <ScrollArea className="h-64">
                  <div className="space-y-2">
                    {filteredObisCodes.map((obis) => (
                      <div
                        key={obis.id}
                        draggable
                        onDragStart={() => handleDragStart('obis', obis.id)}
                        className="p-3 border rounded-lg cursor-move hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <GripVertical className="w-4 h-4 text-muted-foreground" />
                            <span className="font-mono text-sm font-medium">{obis.code}</span>
                          </div>
                          <Badge variant="outline" className={getDataTypeColor(obis.dataType)}>
                            {obis.dataType}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{obis.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">Unit: {obis.unit}</p>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Meters
              </CardTitle>
              <CardDescription>Available meters for data collection</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-64">
                <div className="space-y-2">
                  {meters.map((meter) => (
                    <div
                      key={meter.id}
                      draggable
                      onDragStart={() => handleDragStart('meter', meter.id)}
                      className="p-3 border rounded-lg cursor-move hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <GripVertical className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium text-sm">{meter.name}</span>
                        </div>
                        <Badge variant="outline" className={getMeterStatusColor(meter.status)}>
                          {meter.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{meter.serialNumber}</p>
                      <p className="text-xs text-muted-foreground">{meter.location}</p>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Middle Panel - Data Sources */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cable className="w-5 h-5" />
                Data Sources
              </CardTitle>
              <CardDescription>Configure your data collection sources</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Drop Zone */}
              <div
                ref={dropZoneRef}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-all ${
                  draggedItem 
                    ? 'border-primary bg-primary/10' 
                    : 'border-muted-foreground/25 hover:border-primary/50'
                }`}
              >
                <Upload className="w-8 h-8 mx-auto mb-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  {draggedItem 
                    ? `Drop ${draggedItem.type === 'obis' ? 'OBIS code' : 'meter'} here to create data source`
                    : 'Drag OBIS codes or meters here to create data sources'
                  }
                </p>
              </div>

              {/* Existing Data Sources */}
              <div className="space-y-4 mt-6">
                {dataSources.map((dataSource) => (
                  <Card key={dataSource.id} className="border-2 hover:border-primary/20 transition-colors">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">{dataSource.name}</CardTitle>
                        <div className="flex items-center gap-2">
                          <Select 
                            value={dataSource.exportType} 
                            onValueChange={(value: "single" | "aggregated") => {
                              setDataSources(prev => prev.map(ds => 
                                ds.id === dataSource.id ? { ...ds, exportType: value } : ds
                              ));
                            }}
                          >
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="single">Single</SelectItem>
                              <SelectItem value="aggregated">Aggregated</SelectItem>
                            </SelectContent>
                          </Select>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => generateChartForDataSource(dataSource)}
                          >
                            <BarChart3 className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => {
                              setDataSources(prev => prev.filter(ds => ds.id !== dataSource.id));
                              toast.success("Data source deleted");
                            }}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {/* OBIS Codes */}
                      <div>
                        <Label className="text-xs">OBIS Codes ({dataSource.obisCodes.length})</Label>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {dataSource.obisCodes.map(obisId => {
                            const obis = obisCodes.find(o => o.id === obisId);
                            return obis ? (
                              <Badge 
                                key={obisId} 
                                variant="outline" 
                                className="text-xs"
                              >
                                {obis.code}
                                <button
                                  onClick={() => removeFromDataSource(dataSource.id, 'obis', obisId)}
                                  className="ml-1 hover:text-destructive"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </Badge>
                            ) : null;
                          })}
                        </div>
                      </div>

                      {/* Meters */}
                      <div>
                        <Label className="text-xs">Meters ({dataSource.meters.length})</Label>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {dataSource.meters.map(meterId => {
                            const meter = meters.find(m => m.id === meterId);
                            return meter ? (
                              <Badge 
                                key={meterId} 
                                variant="outline" 
                                className="text-xs"
                              >
                                {meter.name}
                                <button
                                  onClick={() => removeFromDataSource(dataSource.id, 'meter', meterId)}
                                  className="ml-1 hover:text-destructive"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </Badge>
                            ) : null;
                          })}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-2">
                        <Select value={exportFormat} onValueChange={(value: "csv" | "xlsx") => setExportFormat(value)}>
                          <SelectTrigger className="w-24">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="csv">CSV</SelectItem>
                            <SelectItem value="xlsx">XLSX</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button 
                          size="sm" 
                          onClick={() => handleExport(dataSource)}
                          className="bg-gradient-to-r from-primary to-sidebar-accent hover:opacity-90"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Export
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Panel - Chart Display */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Data Visualization
              </CardTitle>
              <CardDescription>
                {selectedDataSource 
                  ? `Showing data for: ${selectedDataSource.name}`
                  : 'Select a data source to view chart'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              {chartData.length > 0 && selectedDataSource ? (
                <div className="space-y-4">
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="timestamp" 
                          fontSize={12}
                        />
                        <YAxis fontSize={12} />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }}
                        />
                        {selectedDataSource.obisCodes.map((obisId, index) => {
                          const obis = obisCodes.find(o => o.id === obisId);
                          if (!obis) return null;
                          
                          const colors = ['#1877F2', '#42A5F5', '#E42649', '#6b7280', '#9ca3af'];
                          return (
                            <Area
                              key={obisId}
                              type="monotone"
                              dataKey={obis.code}
                              stroke={colors[index % colors.length]}
                              fill={colors[index % colors.length]}
                              fillOpacity={0.1}
                              strokeWidth={2}
                            />
                          );
                        })}
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {selectedDataSource.obisCodes.map(obisId => {
                      const obis = obisCodes.find(o => o.id === obisId);
                      if (!obis) return null;
                      
                      const latestValue = chartData[chartData.length - 1]?.[obis.code];
                      return (
                        <div key={obisId} className="p-3 border rounded-lg">
                          <div className="text-xs text-muted-foreground">{obis.code}</div>
                          <div className="font-medium">{latestValue} {obis.unit}</div>
                          <div className="text-xs text-muted-foreground">{obis.description}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="h-64 flex items-center justify-center text-center">
                  <div>
                    <BarChart3 className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">
                      Create a data source and click the chart button to visualize data
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Configuration Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Total OBIS Codes</span>
                  <span className="font-medium">{obisCodes.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Active Meters</span>
                  <span className="font-medium">{meters.filter(m => m.status === 'online').length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Data Sources</span>
                  <span className="font-medium">{dataSources.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Export Ready</span>
                  <span className="font-medium">{dataSources.filter(ds => ds.obisCodes.length > 0).length}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
        </TabsContent>

        {/* Load Profile Configuration Tab */}
        <TabsContent value="load-profile" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Load Profile Data */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Load Profile Data
                </CardTitle>
                <CardDescription>
                  Configure OBIS codes for load profile data collection
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Current OBIS Codes */}
                  <div className="space-y-3">
                    <Label>Active OBIS Codes</Label>
                    <div className="space-y-2">
                      {loadProfileObisCodes.map((code) => (
                        <div key={code} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <span className="font-mono text-sm">{code}</span>
                            <div className="text-xs text-muted-foreground">
                              {code === '0.9.1' && 'Load Profile 1'}
                              {code === '0.9.2' && 'Load Profile 2'}
                              {code === '42.0.0' && 'Serial Number'}
                              {code === '1.8.0' && 'Active Energy Import'}
                              {code === '2.8.0' && 'Active Energy Export'}
                              {code === '3.8.0' && 'Reactive Energy Import'}
                              {code === '4.8.0' && 'Reactive Energy Export'}
                            </div>
                          </div>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => setLoadProfileObisCodes(prev => prev.filter(c => c !== code))}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Add New OBIS Code */}
                  <div className="pt-4 border-t">
                    <Button variant="outline" className="w-full" onClick={handleAddLoadProfileObis}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add OBIS Code
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Configuration Options */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <SettingsIcon className="w-5 h-5 text-primary" />
                  Load Profile Settings
                </CardTitle>
                <CardDescription>
                  Configure intervals, units, and interfaces
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Period Configuration */}
                <div className="space-y-3">
                  <Label>Reading Interval</Label>
                  <RadioGroup value={readingInterval} onValueChange={setReadingInterval}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="1" id="interval-1" />
                      <Label htmlFor="interval-1">1 minute</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="10" id="interval-10" />
                      <Label htmlFor="interval-10">10 minutes</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="15" id="interval-15" />
                      <Label htmlFor="interval-15">15 minutes</Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Base Units */}
                <div className="space-y-2">
                  <Label>Base Units</Label>
                  <Select value={baseUnit} onValueChange={setBaseUnit}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kW">kW</SelectItem>
                      <SelectItem value="kVa">kVa</SelectItem>
                      <SelectItem value="A">A</SelectItem>
                      <SelectItem value="%">%</SelectItem>
                      <SelectItem value="kWh">kWh</SelectItem>
                      <SelectItem value="V">V</SelectItem>
                      <SelectItem value="C">C</SelectItem>
                      <SelectItem value="kvarh">kvarh</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Ports Configuration */}
                <div className="space-y-2">
                  <Label>Communication Port</Label>
                  <Select value={communicationPort} onValueChange={setCommunicationPort}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="232">RS-232</SelectItem>
                      <SelectItem value="485">RS-485</SelectItem>
                      <SelectItem value="ethernet">Ethernet</SelectItem>
                      <SelectItem value="optical">Optical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Multi-Interface Selection */}
                <div className="space-y-3">
                  <Label>Interface Protocols</Label>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="amera" 
                        checked={activeInterfaces.includes('amera')}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setActiveInterfaces(prev => [...prev, 'amera']);
                          } else {
                            setActiveInterfaces(prev => prev.filter(i => i !== 'amera'));
                          }
                        }}
                      />
                      <Label htmlFor="amera">Amera API</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="egon" 
                        checked={activeInterfaces.includes('egon')}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setActiveInterfaces(prev => [...prev, 'egon']);
                          } else {
                            setActiveInterfaces(prev => prev.filter(i => i !== 'egon'));
                          }
                        }}
                      />
                      <Label htmlFor="egon">Egon API</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="nova-push" 
                        checked={activeInterfaces.includes('nova-push')}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setActiveInterfaces(prev => [...prev, 'nova-push']);
                          } else {
                            setActiveInterfaces(prev => prev.filter(i => i !== 'nova-push'));
                          }
                        }}
                      />
                      <Label htmlFor="nova-push">Nova Push IEC</Label>
                    </div>
                  </div>
                </div>

                {/* Apply Configuration */}
                <div className="pt-4 border-t">
                  <Button className="w-full bg-gradient-to-r from-primary to-sidebar-accent">
                    Apply Configuration
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Meter Configuration Tab */}
        <TabsContent value="meters" className="space-y-6">
          <div className="grid gap-6">
            {/* Meter Selection Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Meter Selection
                </CardTitle>
                <CardDescription>Select tenant, address, and specific meter for configuration</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Tenant Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="tenant-select">Tenant</Label>
                    <Select value={selectedTenant} onValueChange={(value) => {
                      setSelectedTenant(value);
                      setSelectedAddress("");
                      setSelectedMeter("");
                    }}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select tenant" />
                      </SelectTrigger>
                      <SelectContent>
                        {tenants.map(tenant => (
                          <SelectItem key={tenant.id} value={tenant.id}>{tenant.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Address Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="address-select">Address</Label>
                    <Select 
                      value={selectedAddress} 
                      onValueChange={(value) => {
                        setSelectedAddress(value);
                        setSelectedMeter("");
                      }}
                      disabled={!selectedTenant}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select address" />
                      </SelectTrigger>
                      <SelectContent>
                        {selectedTenant && tenants.find(t => t.id === selectedTenant)?.addresses.map(address => (
                          <SelectItem key={address.id} value={address.id}>
                            {address.name}
                            <div className="text-xs text-muted-foreground mt-1">{address.location}</div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Meter Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="meter-select">Meter</Label>
                    <Select 
                      value={selectedMeter} 
                      onValueChange={setSelectedMeter}
                      disabled={!selectedAddress}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select meter" />
                      </SelectTrigger>
                      <SelectContent>
                        {selectedAddress && 
                          tenants.find(t => t.id === selectedTenant)
                            ?.addresses.find(a => a.id === selectedAddress)
                            ?.meters.map(meter => (
                              <SelectItem key={meter.id} value={meter.id}>
                                {meter.name}
                                <div className="text-xs text-muted-foreground mt-1">
                                  {meter.type} - {meter.model}
                                </div>
                              </SelectItem>
                            ))
                        }
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Installation Points Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Installation Points Configuration
                </CardTitle>
                <CardDescription>Configure CT/VT values for selected meter installation points</CardDescription>
              </CardHeader>
              <CardContent>
                {selectedMeter ? (
                  <div className="space-y-6">
                    {(() => {
                      const meter = tenants.find(t => t.id === selectedTenant)
                        ?.addresses.find(a => a.id === selectedAddress)
                        ?.meters.find(m => m.id === selectedMeter);
                      
                      if (!meter) return null;
                      
                      return (
                        <Card className="border-2 hover:border-primary/20 transition-colors">
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <Activity className="w-5 h-5 text-primary" />
                                <div>
                                  <CardTitle className="text-base">{meter.name}</CardTitle>
                                  <CardDescription>{meter.location}</CardDescription>
                                </div>
                              </div>
                              <Badge variant="outline" className={getMeterStatusColor(meter.status)}>
                                {meter.status}
                              </Badge>
                            </div>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {/* Meter Information */}
                              <div className="space-y-3">
                                <h4 className="font-medium text-sm">Meter Details</h4>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-muted-foreground">Serial Number:</span>
                                    <span className="font-mono">{meter.serialNumber}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-muted-foreground">Type:</span>
                                    <span>{meter.type}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-muted-foreground">Model:</span>
                                    <span className="font-mono">{meter.model}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-muted-foreground">Last Reading:</span>
                                    <span>{new Date(meter.lastReading).toLocaleString()}</span>
                                  </div>
                                </div>
                              </div>

                              {/* CT/VT Configuration */}
                              <div className="space-y-3">
                                <h4 className="font-medium text-sm">CT/VT Configuration</h4>
                                <div className="space-y-3">
                                  <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-2">
                                      <Label htmlFor={`ct-primary-${meter.id}`} className="text-xs">CT Primary (A)</Label>
                                      <Input
                                        id={`ct-primary-${meter.id}`}
                                        type="number"
                                        placeholder="1000"
                                        defaultValue={meter.ctPrimary}
                                        className="h-8 text-sm"
                                      />
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor={`ct-secondary-${meter.id}`} className="text-xs">CT Secondary (A)</Label>
                                      <Input
                                        id={`ct-secondary-${meter.id}`}
                                        type="number"
                                        placeholder="5"
                                        defaultValue={meter.ctSecondary}
                                        className="h-8 text-sm"
                                      />
                                    </div>
                                  </div>
                                  <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-2">
                                      <Label htmlFor={`vt-primary-${meter.id}`} className="text-xs">VT Primary (V)</Label>
                                      <Input
                                        id={`vt-primary-${meter.id}`}
                                        type="number"
                                        placeholder="20000"
                                        defaultValue={meter.vtPrimary}
                                        className="h-8 text-sm"
                                      />
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor={`vt-secondary-${meter.id}`} className="text-xs">VT Secondary (V)</Label>
                                      <Input
                                        id={`vt-secondary-${meter.id}`}
                                        type="number"
                                        placeholder="100"
                                        defaultValue={meter.vtSecondary}
                                        className="h-8 text-sm"
                                      />
                                    </div>
                                  </div>
                                  <div className="space-y-2">
                                    <Label htmlFor={`power-factor-${meter.id}`} className="text-xs">Power Factor</Label>
                                    <Input
                                      id={`power-factor-${meter.id}`}
                                      type="number"
                                      step="0.01"
                                      min="0"
                                      max="1"
                                      placeholder="0.95"
                                      defaultValue={meter.powerFactor}
                                      className="h-8 text-sm"
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Installation Point Settings */}
                            <div className="space-y-3 border-t pt-4">
                              <h4 className="font-medium text-sm">Installation Point Settings</h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor={`installation-type-${meter.id}`} className="text-xs">Installation Type</Label>
                                  <Select defaultValue={meter.installationType || "main-feeder"}>
                                    <SelectTrigger className="h-8 text-sm">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="main-feeder">Main Feeder</SelectItem>
                                      <SelectItem value="sub-feeder">Sub Feeder</SelectItem>
                                      <SelectItem value="load-feeder">Load Feeder</SelectItem>
                                      <SelectItem value="generator">Generator</SelectItem>
                                      <SelectItem value="solar-pv">Solar PV</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor={`connection-type-${meter.id}`} className="text-xs">Connection Type</Label>
                                  <Select defaultValue={meter.connectionType || "3p4w"}>
                                    <SelectTrigger className="h-8 text-sm">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="1p2w">1P2W (Single Phase)</SelectItem>
                                      <SelectItem value="3p3w">3P3W (Three Phase Delta)</SelectItem>
                                      <SelectItem value="3p4w">3P4W (Three Phase Wye)</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor={`voltage-level-${meter.id}`} className="text-xs">Voltage Level</Label>
                                  <Select defaultValue={meter.voltageLevel || "lv"}>
                                    <SelectTrigger className="h-8 text-sm">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="lv">LV (≤ 1kV)</SelectItem>
                                      <SelectItem value="mv">MV (1-35kV)</SelectItem>
                                      <SelectItem value="hv">HV (35-110kV)</SelectItem>
                                      <SelectItem value="ehv">EHV (≥ 110kV)</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor={`frequency-${meter.id}`} className="text-xs">Frequency (Hz)</Label>
                                  <Select defaultValue={meter.frequency || "50"}>
                                    <SelectTrigger className="h-8 text-sm">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="50">50 Hz</SelectItem>
                                      <SelectItem value="60">60 Hz</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>
                            </div>

                            {/* Calibration Settings */}
                            <div className="space-y-3 border-t pt-4">
                              <h4 className="font-medium text-sm">Calibration & Accuracy</h4>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor={`accuracy-class-${meter.id}`} className="text-xs">Accuracy Class</Label>
                                  <Select defaultValue="class-0.5">
                                    <SelectTrigger className="h-8 text-sm">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="class-0.2">Class 0.2</SelectItem>
                                      <SelectItem value="class-0.5">Class 0.5</SelectItem>
                                      <SelectItem value="class-1.0">Class 1.0</SelectItem>
                                      <SelectItem value="class-2.0">Class 2.0</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor={`burden-va-${meter.id}`} className="text-xs">Burden (VA)</Label>
                                  <Input
                                    id={`burden-va-${meter.id}`}
                                    type="number"
                                    placeholder="5"
                                    className="h-8 text-sm"
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor={`calibration-date-${meter.id}`} className="text-xs">Last Calibration</Label>
                                  <Input
                                    id={`calibration-date-${meter.id}`}
                                    type="date"
                                    className="h-8 text-sm"
                                  />
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t">
                              <div className="flex items-center gap-2">
                                <Checkbox id={`enable-scaling-${meter.id}`} />
                                <Label htmlFor={`enable-scaling-${meter.id}`} className="text-sm">
                                  Enable CT/VT Scaling
                                </Label>
                              </div>
                              <div className="flex gap-2">
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => toast.success("Configuration validated successfully")}
                                >
                                  <Check className="w-4 h-4 mr-2" />
                                  Validate
                                </Button>
                                <Button 
                                  size="sm"
                                  onClick={() => toast.success("Meter configuration saved")}
                                  className="bg-gradient-to-r from-primary to-sidebar-accent hover:opacity-90"
                                >
                                  <Save className="w-4 h-4 mr-2" />
                                  Save
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })()}
                  </div>
                ) : (
                  <div className="h-48 flex items-center justify-center text-center">
                    <div>
                      <Activity className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-muted-foreground">
                        Please select a tenant, address, and meter to configure CT/VT values
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Configuration Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Configuration Summary</CardTitle>
                <CardDescription>Overview of meter installation configurations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <Activity className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
                    <p className="text-sm font-medium">{getAllMeters().length} Meters</p>
                  </div>
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <Zap className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
                    <p className="text-sm font-medium">{getAllMeters().filter(m => m.status === 'online').length} Online</p>
                  </div>
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <Cable className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
                    <p className="text-sm font-medium">{tenants.length} Tenants</p>
                  </div>
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <SettingsIcon className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
                    <p className="text-sm font-medium">{tenants.flatMap(t => t.addresses).length} Addresses</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Group Configuration Tab */}
        <TabsContent value="groups" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                Group Configuration
              </CardTitle>
              <CardDescription>
                Create custom meter groups for reports and visualizations
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Tenant Selection */}
              <div className="space-y-4">
                <Label>Select Tenant</Label>
                <Select value={selectedTenant} onValueChange={setSelectedTenant}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choose a tenant" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockTenants.map((tenant) => (
                      <SelectItem key={tenant.id} value={tenant.id}>
                        {tenant.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedTenant && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Available Meters */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Available Meters</CardTitle>
                      <CardDescription>
                        Meters available for the selected tenant
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {mockTenants
                          .find(t => t.id === selectedTenant)
                          ?.addresses.flatMap(addr => addr.meters)
                          .map((meter) => (
                            <div
                              key={meter.id}
                              className="p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                            >
                              <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                  <h4 className="font-medium">{meter.name}</h4>
                                  <p className="text-sm text-muted-foreground">
                                    {meter.location}
                                  </p>
                                  <div className="flex items-center gap-2">
                                    <Badge variant="outline" className={getMeterStatusColor(meter.status)}>
                                      {meter.status}
                                    </Badge>
                                    <Badge variant="secondary">{meter.type}</Badge>
                                  </div>
                                </div>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    // Add to selected meters for group creation
                                    console.log('Add meter to group:', meter.id);
                                  }}
                                >
                                  <Plus className="w-4 h-4 mr-2" />
                                  Add to Group
                                </Button>
                              </div>
                            </div>
                          ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Group Management */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Meter Groups</CardTitle>
                      <CardDescription>
                        Create and manage custom meter groups
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {/* Create New Group */}
                        <div className="p-4 border-2 border-dashed border-primary/20 rounded-lg">
                          <div className="text-center space-y-3">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                              <Plus className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <h4 className="font-medium">Create New Group</h4>
                              <p className="text-sm text-muted-foreground">
                                Combine meters for unified reporting
                              </p>
                            </div>
                            <Button 
                              size="sm" 
                              className="bg-gradient-to-r from-primary to-sidebar-accent"
                              onClick={() => setIsCreateGroupOpen(true)}
                            >
                              Create Group
                            </Button>
                          </div>
                        </div>

                        {/* Existing Groups */}
                        <div className="space-y-3">
                          <div className="p-4 border rounded-lg bg-accent/30">
                            <div className="flex items-center justify-between">
                              <div>
                                <h4 className="font-medium">Production Line Group</h4>
                                <p className="text-sm text-muted-foreground">
                                  3 meters • Virtual Group • Load Profile 1-3
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-xs">Virtual</Badge>
                                <Button size="sm" variant="outline">
                                  <Edit3 className="w-4 h-4" />
                                </Button>
                                <Button size="sm" variant="outline">
                                  <Eye className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                            <div className="mt-3 flex flex-wrap gap-2">
                              <Badge variant="secondary">Main Building Meter</Badge>
                              <Badge variant="secondary">Production Line A</Badge>
                              <Badge variant="secondary">Factory Floor - Line A</Badge>
                            </div>
                            <div className="mt-2 text-xs text-muted-foreground">
                              Load Profiles: 1, 2, 3 • Interval: 15 min
                            </div>
                          </div>

                          <div className="p-4 border rounded-lg">
                            <div className="flex items-center justify-between">
                              <div>
                                <h4 className="font-medium">Office Complex Group</h4>
                                <p className="text-sm text-muted-foreground">
                                  2 meters • Physical Group • All Load Profiles
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-xs">Physical</Badge>
                                <Button size="sm" variant="outline">
                                  <Edit3 className="w-4 h-4" />
                                </Button>
                                <Button size="sm" variant="outline">
                                  <Eye className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                            <div className="mt-3 flex flex-wrap gap-2">
                              <Badge variant="secondary">Office Complex</Badge>
                              <Badge variant="secondary">Sub Panel</Badge>
                            </div>
                            <div className="mt-2 text-xs text-muted-foreground">
                              Load Profiles: All • Interval: 10 min
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Create Group Dialog */}
      <Dialog open={isCreateGroupOpen} onOpenChange={setIsCreateGroupOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Meter Group</DialogTitle>
            <DialogDescription>
              Configure a new group for meter management and reporting
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Group Name */}
            <div className="space-y-2">
              <Label htmlFor="groupName">Group Name</Label>
              <Input
                id="groupName"
                placeholder="Enter group name"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
              />
            </div>

            {/* Group Type */}
            <div className="space-y-3">
              <Label>Group Type</Label>
              <RadioGroup value={groupType} onValueChange={(value) => setGroupType(value as 'virtual' | 'physical')}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="virtual" id="virtual" />
                  <Label htmlFor="virtual">Virtual Group</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="physical" id="physical" />
                  <Label htmlFor="physical">Physical Group</Label>
                </div>
              </RadioGroup>
            </div>

            {/* Load Profile Selection */}
            <div className="space-y-2">
              <Label htmlFor="loadProfile">Load Profile</Label>
              <Select value={selectedLoadProfile} onValueChange={setSelectedLoadProfile}>
                <SelectTrigger>
                  <SelectValue placeholder="Select load profile" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Use All Profiles</SelectItem>
                  <SelectItem value="1">Load Profile 1</SelectItem>
                  <SelectItem value="2">Load Profile 2</SelectItem>
                  <SelectItem value="3">Load Profile 3</SelectItem>
                  <SelectItem value="4">Load Profile 4</SelectItem>
                  <SelectItem value="5">Load Profile 5</SelectItem>
                  <SelectItem value="6">Load Profile 6</SelectItem>
                  <SelectItem value="7">Load Profile 7</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateGroupOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={() => {
                // Handle group creation logic here
                console.log('Creating group:', { groupName, groupType, selectedLoadProfile });
                setIsCreateGroupOpen(false);
                setGroupName('');
                setGroupType('virtual');
                setSelectedLoadProfile('all');
              }}
              className="bg-gradient-to-r from-primary to-sidebar-accent"
            >
              Create Group
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}