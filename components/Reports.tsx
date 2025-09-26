import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { cn } from "./ui/utils";
import { CalendarIcon, Download, FileText, TrendingUp, BarChart3, PieChart, Activity, AlertTriangle } from "lucide-react";


interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  type: "energy" | "analytics" | "performance" | "compliance";
  icon: any;
  frequency: string;
  lastGenerated: string;
  status: "active" | "pending" | "error";
}

const reportTemplates: ReportTemplate[] = [
  {
    id: "energy-consumption",
    name: "Energy Consumption Report",
    description: "Detailed analysis of energy usage patterns across all devices",
    type: "energy",
    icon: Activity,
    frequency: "Weekly",
    lastGenerated: "2024-01-15",
    status: "active"
  },
  {
    id: "performance-analytics",
    name: "Performance Analytics",
    description: "System performance metrics and optimization recommendations",
    type: "analytics",
    icon: TrendingUp,
    frequency: "Monthly",
    lastGenerated: "2024-01-12",
    status: "active"
  },
  {
    id: "demand-forecast",
    name: "Demand Forecasting",
    description: "Predictive analysis of future energy demand patterns",
    type: "analytics",
    icon: BarChart3,
    frequency: "Bi-weekly",
    lastGenerated: "2024-01-10",
    status: "pending"
  },
  {
    id: "cost-analysis",
    name: "Cost Analysis Report",
    description: "Financial impact analysis and cost optimization strategies",
    type: "performance",
    icon: PieChart,
    frequency: "Monthly",
    lastGenerated: "2024-01-08",
    status: "active"
  },
  {
    id: "compliance-audit",
    name: "Compliance Audit",
    description: "Regulatory compliance check and environmental impact assessment",
    type: "compliance",
    icon: AlertTriangle,
    frequency: "Quarterly",
    lastGenerated: "2024-01-01",
    status: "error"
  }
];

const recentReports = [
  { name: "Weekly Energy Summary", date: "2024-01-15", size: "2.4 MB", status: "ready" },
  { name: "Monthly Performance Review", date: "2024-01-12", size: "5.1 MB", status: "ready" },
  { name: "Device Health Report", date: "2024-01-10", size: "1.8 MB", status: "processing" },
  { name: "Cost Optimization Analysis", date: "2024-01-08", size: "3.2 MB", status: "ready" },
  { name: "Environmental Impact Report", date: "2024-01-05", size: "4.7 MB", status: "ready" }
];

export function Reports() {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedType, setSelectedType] = useState<string>("all");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
      case "ready":
        return "bg-green-100 text-green-800 border-green-200";
      case "pending":
      case "processing":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "error":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "energy":
        return "bg-primary/10 text-primary border-primary/20";
      case "analytics":
        return "bg-sidebar-accent/10 text-sidebar-accent border-sidebar-accent/20";
      case "performance":
        return "bg-sidebar-primary/10 text-sidebar-primary border-sidebar-primary/20";
      case "compliance":
        return "bg-orange-100 text-orange-800 border-orange-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const filteredTemplates = selectedType === "all" 
    ? reportTemplates 
    : reportTemplates.filter(template => template.type === selectedType);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Reports & Analytics</h1>
          <p className="text-muted-foreground">Generate, schedule, and manage comprehensive reports</p>
        </div>
        <div className="flex items-center gap-4">
          <Button className="bg-gradient-to-r from-primary to-sidebar-accent hover:opacity-90">
            <FileText className="w-4 h-4 mr-2" />
            Create New Report
          </Button>
        </div>
      </div>

      <Tabs defaultValue="templates" className="space-y-6">
        <TabsList className="grid w-full max-w-lg grid-cols-3">
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
          <TabsTrigger value="recent">Recent</TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="space-y-6">
          <div className="flex items-center gap-4">
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="energy">Energy Reports</SelectItem>
                <SelectItem value="analytics">Analytics</SelectItem>
                <SelectItem value="performance">Performance</SelectItem>
                <SelectItem value="compliance">Compliance</SelectItem>
              </SelectContent>
            </Select>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-64 justify-start text-left font-normal",
                    !selectedDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {selectedDate ? selectedDate.toLocaleDateString() : "Select date range"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTemplates.map((template) => {
              const Icon = template.icon;
              return (
                <Card key={template.id} className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-sidebar-accent rounded-xl flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <Badge variant="outline" className={getStatusColor(template.status)}>
                        {template.status}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {template.name}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      {template.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Type:</span>
                      <Badge variant="outline" className={getTypeColor(template.type)}>
                        {template.type}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Frequency:</span>
                      <span className="font-medium">{template.frequency}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Last Generated:</span>
                      <span className="font-medium">{template.lastGenerated}</span>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button 
                        size="sm" 
                        className="flex-1 bg-gradient-to-r from-primary to-sidebar-accent hover:opacity-90"
                      >
                        Generate Now
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        Schedule
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Scheduled Reports</CardTitle>
              <CardDescription>Manage your automated report generation schedule</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reportTemplates.filter(t => t.status === "active").map((template) => (
                  <div key={template.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-sidebar-accent rounded-lg flex items-center justify-center">
                        <template.icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-medium">{template.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {template.frequency} • Next: {template.lastGenerated}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={getStatusColor(template.status)}>
                        {template.status}
                      </Badge>
                      <Button size="sm" variant="outline">Edit</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recent" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Reports</CardTitle>
              <CardDescription>Download and manage your generated reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentReports.map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-sidebar-accent rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-medium">{report.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {report.date} • {report.size}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={getStatusColor(report.status)}>
                        {report.status}
                      </Badge>
                      {report.status === "ready" && (
                        <Button size="sm" variant="outline">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>


      </Tabs>
    </div>
  );
}