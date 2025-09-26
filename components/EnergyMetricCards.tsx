import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { TrendingUp, TrendingDown, Minus, Zap, Battery, Activity, Gauge } from "lucide-react";

interface EnergyMetricCardsProps {
  dataMode: string;
  selectedDevice: string;
}

export function EnergyMetricCards({ dataMode, selectedDevice }: EnergyMetricCardsProps) {
  // Mock data - in real app this would come from API
  const metrics = [
    {
      id: "kva",
      name: "KVA",
      fullName: "Apparent Power",
      value: "1,245.6",
      unit: "kVA",
      change: "+5.2%",
      trend: "up",
      status: "normal",
      icon: Zap,
      color: "from-blue-900 to-blue-800",
      accentColor: "from-blue-700 to-blue-600"
    },
    {
      id: "kwh", 
      name: "KWH",
      fullName: "Energy Consumption",
      value: "8,932.4",
      unit: "kWh",
      change: "+12.8%",
      trend: "up",
      status: "high",
      icon: Battery,
      color: "from-blue-800 to-blue-700",
      accentColor: "from-blue-600 to-blue-500"
    },
    {
      id: "kvar",
      name: "KVAR", 
      fullName: "Reactive Power",
      value: "342.1",
      unit: "kVAR",
      change: "-2.1%",
      trend: "down",
      status: "normal",
      icon: Activity,
      color: "from-blue-900 to-blue-800",
      accentColor: "from-blue-700 to-blue-600"
    },
    {
      id: "pf",
      name: "PF",
      fullName: "Power Factor", 
      value: "0.92",
      unit: "",
      change: "0.0%",
      trend: "stable",
      status: "optimal",
      icon: Gauge,
      color: "from-blue-800 to-blue-700",
      accentColor: "from-blue-600 to-blue-500"
    },
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="size-3" />;
      case "down":
        return <TrendingDown className="size-3" />;
      default:
        return <Minus className="size-3" />;
    }
  };

  const getStatusBadgeStyle = (status: string) => {
    switch (status) {
      case "high":
        return "bg-red-500/20 text-red-200 border-red-400/30";
      case "optimal":
        return "bg-green-500/20 text-green-200 border-green-400/30";
      default:
        return "bg-blue-500/20 text-blue-200 border-blue-400/30";
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-green-300";
      case "down":
        return "text-red-300";
      default:
        return "text-blue-300";
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {metrics.map((metric) => {
        const IconComponent = metric.icon;
        return (
          <Card 
            key={metric.id} 
            className={`relative overflow-hidden border-blue-600/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] transform bg-gradient-to-br ${metric.color} backdrop-blur-sm`}
          >
            {/* Gradient accent bar */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${metric.accentColor}`} />
            
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${metric.accentColor} shadow-sm`}>
                    <IconComponent className="size-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm">{metric.name}</h3>
                    <p className="text-blue-200 text-xs">{metric.fullName}</p>
                  </div>
                </div>
                <Badge className={`text-xs px-2 py-1 ${getStatusBadgeStyle(metric.status)}`}>
                  {metric.status}
                </Badge>
              </div>

              <div className="space-y-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-white">
                    {metric.value}
                  </span>
                  {metric.unit && (
                    <span className="text-sm text-blue-200">
                      {metric.unit}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-xs text-blue-300">
                    Last 24h
                  </div>
                  <div className={`flex items-center gap-1 text-xs ${getTrendColor(metric.trend)}`}>
                    {getTrendIcon(metric.trend)}
                    <span>{metric.change}</span>
                  </div>
                </div>
              </div>

              {/* Subtle glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-transparent pointer-events-none" />
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}