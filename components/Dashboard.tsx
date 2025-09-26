import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ConsumptionChart } from "./ConsumptionChart";
import { DemandChart } from "./DemandChart";
import { EnergyMetricCards } from "./EnergyMetricCards";
import { EnhancedFilterSection } from "./EnhancedFilterSection";
import { SystemTime } from "./SystemTime";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { DataVisualization } from "./DataVisualization";
import { EnergyDataAggregator } from "./EnergyDataAggregator";
import { MissingDataHandler } from "./MissingDataHandler";
import { BarChart3, LineChart, Calculator, Activity, Database } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { useAuth } from "../contexts/AuthContext";

export function Dashboard() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [selectedFilterType, setSelectedFilterType] = useState<"device" | "virtual-group">("device");
  const [selectedDevice, setSelectedDevice] = useState("device-1");
  const [selectedDevices, setSelectedDevices] = useState<string[]>([]);
  const [dataMode, setDataMode] = useState("real-time");
  const [selectedDay, setSelectedDay] = useState("today");
  
  const isTestUser = user?.role === 'test';

  const handleApplyFilters = () => {
    // In a real application, this would trigger data fetching
    console.log("Applying filters:", {
      filterType: selectedFilterType,
      device: selectedDevice,
      devices: selectedDevices,
      dataMode,
      selectedDay,
    });
  };

  const handleFilterTypeChange = (type: "device" | "virtual-group") => {
    setSelectedFilterType(type);
    if (type === "device") {
      setSelectedDevice("device-1");
      setSelectedDevices([]);
    } else {
      setSelectedDevice("group-production");
      setSelectedDevices([]);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8faf9' }}>
      <div className="p-6 space-y-6">
        {/* Header Section */}
        <div className="flex flex-col space-y-4">
          {/* Top Header with Language Switcher - Fixed to top right */}
          <div className="flex items-start justify-between">
            <div className="flex-1 max-w-3xl">
              <h1 className="text-2xl font-semibold text-foreground">{t("dashboard.title")} 👋</h1>
              <p className="text-muted-foreground mt-1">
                {t("dashboard.subtitle")}
              </p>
            </div>
            
            {/* System Time & Language Switcher - Always visible in top right */}
            <div className="flex items-center gap-3 ml-4 shrink-0">
              <div className="hidden sm:block">
                <SystemTime variant="header" />
              </div>
              <LanguageSwitcher />
              <Badge className="bg-primary/10 text-primary border-primary/20 px-3 py-1.5 hidden lg:flex">
                <div className="w-2 h-2 bg-primary rounded-full mr-2 animate-pulse"></div>
                NovaOne Analytics Active
              </Badge>
            </div>
          </div>
          
          {/* Mobile Status for smaller screens */}
          <div className="flex justify-center sm:hidden">
            <SystemTime variant="compact" />
          </div>
          
          {/* Mobile/Tablet status badge */}
          <div className="flex justify-center lg:hidden">
            <Badge className="bg-primary/10 text-primary border-primary/20 px-3 py-1.5">
              <div className="w-2 h-2 bg-primary rounded-full mr-2 animate-pulse"></div>
              NovaOne Analytics Active
            </Badge>
          </div>
        </div>

        {/* Enhanced Filter Section - Hidden for test users */}
        {!isTestUser && (
          <EnhancedFilterSection
            selectedFilterType={selectedFilterType}
            selectedDevice={selectedDevice}
            selectedDevices={selectedDevices}
            dataMode={dataMode}
            selectedDay={selectedDay}
            onFilterTypeChange={handleFilterTypeChange}
            onDeviceChange={setSelectedDevice}
            onDevicesChange={setSelectedDevices}
            onDataModeChange={setDataMode}
            onDayChange={setSelectedDay}
            onApplyFilters={handleApplyFilters}
          />
        )}

        {/* Energy Metric Cards - Hidden for test users */}
        {!isTestUser && (
          <EnergyMetricCards 
            dataMode={dataMode} 
            selectedDevice={selectedFilterType === "device" ? selectedDevice : selectedDevices.join(",")} 
          />
        )}

        {/* Advanced Data Analysis Section */}
        <Tabs defaultValue="visualization" className="space-y-6">
          <div className="flex items-center justify-between">
            <TabsList className="grid w-fit grid-cols-4">
              <TabsTrigger value="visualization" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Visualization
              </TabsTrigger>
              <TabsTrigger value="aggregation" className="flex items-center gap-2">
                <Calculator className="h-4 w-4" />
                Aggregation
              </TabsTrigger>
              <TabsTrigger value="data-quality" className="flex items-center gap-2">
                <Database className="h-4 w-4" />
                Data Quality
              </TabsTrigger>
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <Activity className="h-4 w-4" />
                Overview
              </TabsTrigger>
            </TabsList>
            
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-primary border-primary">
                Live Data
              </Badge>
              <Button variant="outline" size="sm">
                <LineChart className="h-4 w-4 mr-2" />
                Full Report
              </Button>
            </div>
          </div>

          <TabsContent value="visualization" className="space-y-6">
            <DataVisualization 
              selectedDevice={selectedFilterType === "device" ? selectedDevice : selectedDevices.join(",")}
              dataMode={dataMode}
              selectedDay={selectedDay}
            />
          </TabsContent>

          <TabsContent value="aggregation" className="space-y-6">
            <EnergyDataAggregator rawData={[]} />
          </TabsContent>

          <TabsContent value="data-quality" className="space-y-6">
            <MissingDataHandler 
              onHandleGaps={(method, gaps) => {
                console.log("Applying gap filling method:", method, "to gaps:", gaps);
                // Here you would implement the actual gap filling logic
              }}
            />
          </TabsContent>

          <TabsContent value="overview" className="space-y-6">
            {/* Original Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Consumption Overview */}
              <ConsumptionChart 
                selectedDay={selectedDay} 
                selectedDevice={selectedFilterType === "device" ? selectedDevice : selectedDevices.join(",")} 
              />
              
              {/* Max vs Actual Demand */}
              <DemandChart dataMode={dataMode} selectedDay={selectedDay} />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}