import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Leaf, TrendingDown, AlertTriangle, TreePine } from "lucide-react";

interface AnalyticsData {
  deviceId: string;
  timestamp: string;
  kvah: number;
  billing: number;
  kva: number;
  kw: number;
  kwh: number;
  pf: number;
  kvarh_lag: number;
  kvarh_lead: number;
  co2_emissions: number;
}

interface EnvironmentalImpactProps {
  data: AnalyticsData[];
}

export function EnvironmentalImpact({ data }: EnvironmentalImpactProps) {
  // Calculate environmental metrics
  const totalCO2 = data.reduce((sum, item) => sum + item.co2_emissions, 0);
  const averageCO2 = totalCO2 / data.length;
  const totalKWH = data.reduce((sum, item) => sum + item.kwh, 0);
  const emissionFactor = 0.82; // kg CO2 per kWh (India average)
  
  // Calculate tree equivalency (1 tree absorbs ~22 kg CO2 per year)
  const treesEquivalent = totalCO2 / 22;
  
  // Determine emission level
  const getEmissionLevel = (co2: number) => {
    if (co2 < 30) return { level: "Low", variant: "default" as const, color: "text-green-600" };
    if (co2 < 50) return { level: "Moderate", variant: "secondary" as const, color: "text-yellow-600" };
    return { level: "High", variant: "destructive" as const, color: "text-red-600" };
  };

  const emissionLevel = getEmissionLevel(averageCO2);

  return (
    <Card className="border-l-4 border-l-primary bg-gradient-to-r from-gray-50/50 to-gray-50/20 dark:from-gray-800/50 dark:to-gray-800/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Leaf className="w-5 h-5 text-primary" />
          Environmental Impact
        </CardTitle>
        <CardDescription>
          CO₂ emissions and environmental metrics based on energy consumption
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Total CO2 Emissions */}
          <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-lg border-l-4 border-l-red-500">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-red-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Total CO₂</span>
            </div>
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              {totalCO2.toFixed(1)}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">kg CO₂</div>
          </div>

          {/* Average CO2 per Hour */}
          <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-lg border-l-4 border-l-primary">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Avg/Hour</span>
            </div>
            <div className="text-2xl font-bold text-primary dark:text-blue-400">
              {averageCO2.toFixed(1)}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">kg CO₂/hr</div>
          </div>

          {/* Trees Equivalent */}
          <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-lg border-l-4 border-l-gray-500">
            <div className="flex items-center gap-2 mb-2">
              <TreePine className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Trees Needed</span>
            </div>
            <div className="text-2xl font-bold text-gray-700 dark:text-gray-200">
              {treesEquivalent.toFixed(0)}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">trees/year</div>
          </div>

          {/* Emission Level */}
          <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-lg border-l-4 border-l-chart-2">
            <div className="flex items-center gap-2 mb-2">
              <Leaf className="w-4 h-4 text-chart-2" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Impact Level</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={emissionLevel.variant} className="text-lg px-3 py-1">
                {emissionLevel.level}
              </Badge>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {emissionLevel.level === "Low" ? "Excellent efficiency!" : 
               emissionLevel.level === "Moderate" ? "Room for improvement" : 
               "Consider energy optimization"}
            </div>
          </div>
        </div>

        {/* Environmental Insights */}
        <div className="mt-6 p-4 bg-gray-100/50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
          <h4 className="font-medium mb-2 flex items-center gap-2">
            <Leaf className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            Environmental Insights
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">
                <span className="font-medium">Carbon Intensity:</span> {emissionFactor} kg CO₂ per kWh
              </p>
              <p className="text-muted-foreground">
                <span className="font-medium">Total Energy:</span> {totalKWH.toFixed(1)} kWh consumed
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">
                <span className="font-medium">Reduction Potential:</span> Up to 20% with optimization
              </p>
              <p className="text-muted-foreground">
                <span className="font-medium">Target:</span> &lt;30 kg CO₂/hr for optimal efficiency
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}