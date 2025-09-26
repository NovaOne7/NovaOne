import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog";
import { 
  Users, 
  Shield, 
  Database, 
  Eye, 
  EyeOff,
  Plus,
  Pencil,
  Trash2,
  Settings,
  ChevronDown,
  Check,
  X,
  UserPlus,
  Building,
  Globe,
  Lock,
  Unlock,
  Activity,
  AlertTriangle,
  Crown,
  User
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { useLanguage } from "../contexts/LanguageContext";

interface Tenant {
  id: string;
  name: string;
  domain: string;
  status: 'active' | 'inactive' | 'suspended';
  users: number;
  dataQuota: string;
  uiAccess: {
    dashboard: boolean;
    analytics: boolean;
    reports: boolean;
    configuration: boolean;
    data: boolean;
  };
  dataSources: string[];
  createdAt: string;
  lastActive: string;
}

export function Access() {
  const { t } = useLanguage();
  const [selectedTenant, setSelectedTenant] = useState<string | null>(null);
  const [showAddTenant, setShowAddTenant] = useState(false);
  
  // Form state for Add New Tenant
  const [newTenantForm, setNewTenantForm] = useState({
    name: '',
    domain: '',
    dataQuota: '5gb',
    currency: 'CHF',
    portRangeStart: '50001',
    portRangeEnd: '50006',
    adminUserId: '',
    street: '',
    city: '',
    canton: '',
    zipCode: ''
  });

  const tenants: Tenant[] = [
    {
      id: "tenant-1",
      name: "Ensor Corporation",
      domain: "ensor.com",
      status: "active",
      users: 15,
      dataQuota: "10 GB",
      uiAccess: {
        dashboard: true,
        analytics: true,
        reports: true,
        configuration: false,
        data: true
      },
      dataSources: ["Amera API", "Egon API", "Energy Meters", "Solar Panels"],
      createdAt: "Jan 15, 2024",
      lastActive: "2 hours ago"
    },
    {
      id: "tenant-2", 
      name: "SAK",
      domain: "sak.com",
      status: "active",
      users: 8,
      dataQuota: "5 GB",
      uiAccess: {
        dashboard: true,
        analytics: false,
        reports: true,
        configuration: false,
        data: false
      },
      dataSources: ["Amera API", "Egon API", "Energy Meters"],
      createdAt: "Dec 20, 2023",
      lastActive: "1 day ago"
    },
    {
      id: "tenant-3",
      name: "Adelboden",
      domain: "adelboden.com", 
      status: "suspended",
      users: 25,
      dataQuota: "20 GB",
      uiAccess: {
        dashboard: false,
        analytics: false,
        reports: false,
        configuration: false,
        data: false
      },
      dataSources: [],
      createdAt: "Nov 10, 2023",
      lastActive: "1 week ago"
    }
  ];

  const availableDataSources = [
    "Amera API",
    "Egon API",
    "Energy Meters", 
    "Solar Panels",
    "Wind Turbines",
    "Battery Storage",
    "Grid Connection",
    "Weather Data",
    "Market Prices"
  ];

  // Swiss Cantons
  const swissCantons = [
    { value: 'AG', label: 'Aargau' },
    { value: 'AI', label: 'Appenzell Innerrhoden' },
    { value: 'AR', label: 'Appenzell Ausserrhoden' },
    { value: 'BE', label: 'Bern' },
    { value: 'BL', label: 'Basel-Landschaft' },
    { value: 'BS', label: 'Basel-Stadt' },
    { value: 'FR', label: 'Fribourg' },
    { value: 'GE', label: 'Geneva' },
    { value: 'GL', label: 'Glarus' },
    { value: 'GR', label: 'Graubünden' },
    { value: 'JU', label: 'Jura' },
    { value: 'LU', label: 'Lucerne' },
    { value: 'NE', label: 'Neuchâtel' },
    { value: 'NW', label: 'Nidwalden' },
    { value: 'OW', label: 'Obwalden' },
    { value: 'SG', label: 'St. Gallen' },
    { value: 'SH', label: 'Schaffhausen' },
    { value: 'SO', label: 'Solothurn' },
    { value: 'SZ', label: 'Schwyz' },
    { value: 'TG', label: 'Thurgau' },
    { value: 'TI', label: 'Ticino' },
    { value: 'UR', label: 'Uri' },
    { value: 'VD', label: 'Vaud' },
    { value: 'VS', label: 'Valais' },
    { value: 'ZG', label: 'Zug' },
    { value: 'ZH', label: 'Zurich' }
  ];

  // Available platform users for admin assignment
  const availableUsers = [
    { id: 'user-1', name: 'John Anderson', email: 'john.anderson@novaone.ch', role: 'Super Admin' },
    { id: 'user-2', name: 'Sarah Mueller', email: 'sarah.mueller@novaone.ch', role: 'Platform Admin' },
    { id: 'user-3', name: 'Michael Weber', email: 'michael.weber@novaone.ch', role: 'Platform Admin' },
    { id: 'user-4', name: 'Emma Fischer', email: 'emma.fischer@novaone.ch', role: 'Admin' },
    { id: 'user-5', name: 'David Schneider', email: 'david.schneider@novaone.ch', role: 'Admin' },
    { id: 'user-6', name: 'Lisa Meier', email: 'lisa.meier@novaone.ch', role: 'Admin' }
  ];

  const handleUpdateTenantStatus = (tenantId: string, status: 'active' | 'inactive' | 'suspended') => {
    toast.success(`Tenant status updated to ${status}`);
  };

  const handleUpdateUIAccess = (tenantId: string, module: string, enabled: boolean) => {
    toast.success(`${module} access ${enabled ? 'granted' : 'revoked'} for tenant`);
  };

  const handleUpdateDataSource = (tenantId: string, dataSource: string, enabled: boolean) => {
    toast.success(`${dataSource} ${enabled ? 'enabled' : 'disabled'} for tenant`);
  };

  const handleAddTenant = () => {
    // Validate required fields
    if (!newTenantForm.name || !newTenantForm.domain || !newTenantForm.adminUserId || !newTenantForm.city || !newTenantForm.canton) {
      toast.error("Please fill in all required fields");
      return;
    }
    
    // Validate port range
    const startPort = parseInt(newTenantForm.portRangeStart);
    const endPort = parseInt(newTenantForm.portRangeEnd);
    if (startPort >= endPort) {
      toast.error("End port must be greater than start port");
      return;
    }
    
    console.log('Creating new tenant:', newTenantForm);
    toast.success(`New tenant "${newTenantForm.name}" created successfully with port range ${newTenantForm.portRangeStart}-${newTenantForm.portRangeEnd}`);
    
    // Reset form
    setNewTenantForm({
      name: '',
      domain: '',
      dataQuota: '5gb',
      currency: 'CHF',
      portRangeStart: '50001',
      portRangeEnd: '50006',
      adminUserId: '',
      street: '',
      city: '',
      canton: '',
      zipCode: ''
    });
    setShowAddTenant(false);
  };

  const handleDeleteTenant = (tenantId: string) => {
    toast.error("Tenant deleted successfully");
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Tenant Management</h1>
          <p className="text-muted-foreground">Manage tenant accounts, UI permissions, and data source assignments</p>
        </div>
        <div className="flex items-center gap-4">
          <Dialog open={showAddTenant} onOpenChange={setShowAddTenant}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-primary to-sidebar-accent hover:opacity-90">
                <Plus className="w-4 h-4 mr-2" />
                Add Tenant
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Tenant</DialogTitle>
                <DialogDescription>Create a new tenant account with customized access permissions and network configuration</DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Basic Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="tenantName">Tenant Name *</Label>
                      <Input 
                        id="tenantName" 
                        placeholder="Enter tenant name"
                        value={newTenantForm.name}
                        onChange={(e) => setNewTenantForm(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tenantDomain">Domain *</Label>
                      <Input 
                        id="tenantDomain" 
                        placeholder="example.com"
                        value={newTenantForm.domain}
                        onChange={(e) => setNewTenantForm(prev => ({ ...prev, domain: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="dataQuota">Data Quota</Label>
                      <Select 
                        value={newTenantForm.dataQuota}
                        onValueChange={(value) => setNewTenantForm(prev => ({ ...prev, dataQuota: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1gb">1 GB</SelectItem>
                          <SelectItem value="5gb">5 GB</SelectItem>
                          <SelectItem value="10gb">10 GB</SelectItem>
                          <SelectItem value="20gb">20 GB</SelectItem>
                          <SelectItem value="unlimited">Unlimited</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="currency">Billing Currency</Label>
                      <Select 
                        value={newTenantForm.currency}
                        onValueChange={(value) => setNewTenantForm(prev => ({ ...prev, currency: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="CHF">CHF (Swiss Franc)</SelectItem>
                          <SelectItem value="EUR">EUR (Euro)</SelectItem>
                          <SelectItem value="USD">USD (US Dollar)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Network Configuration */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium flex items-center gap-2">
                    <Globe className="w-5 h-5" />
                    Network Configuration
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="portRangeStart">Port Range Start</Label>
                      <Input 
                        id="portRangeStart" 
                        type="number"
                        placeholder="50001"
                        value={newTenantForm.portRangeStart}
                        onChange={(e) => setNewTenantForm(prev => ({ ...prev, portRangeStart: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="portRangeEnd">Port Range End</Label>
                      <Input 
                        id="portRangeEnd" 
                        type="number"
                        placeholder="50006"
                        value={newTenantForm.portRangeEnd}
                        onChange={(e) => setNewTenantForm(prev => ({ ...prev, portRangeEnd: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      Reserved port range for this tenant's services and applications. 
                      Default range: 50001-50006 (6 ports)
                    </p>
                  </div>
                </div>

                <Separator />

                {/* Admin Assignment */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium flex items-center gap-2">
                    <Crown className="w-5 h-5" />
                    Admin Assignment
                  </h3>
                  <div className="space-y-2">
                    <Label htmlFor="adminUser">Assign Admin User *</Label>
                    <Select 
                      value={newTenantForm.adminUserId}
                      onValueChange={(value) => setNewTenantForm(prev => ({ ...prev, adminUserId: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select an admin user from platform" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableUsers.map((user) => (
                          <SelectItem key={user.id} value={user.id}>
                            <div className="flex items-center gap-2">
                              <Avatar className="h-6 w-6">
                                <AvatarFallback className="bg-gradient-to-br from-primary to-sidebar-accent text-white text-xs">
                                  {user.name.substring(0, 2).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <div className="text-left">
                                <p className="font-medium">{user.name}</p>
                                <p className="text-xs text-muted-foreground">{user.email} • {user.role}</p>
                              </div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  {newTenantForm.adminUserId && (
                    <div className="p-3 bg-muted/30 rounded-lg">
                      {(() => {
                        const selectedUser = availableUsers.find(u => u.id === newTenantForm.adminUserId);
                        return selectedUser ? (
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-gradient-to-br from-primary to-sidebar-accent text-white text-sm">
                                {selectedUser.name.substring(0, 2).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{selectedUser.name}</p>
                              <p className="text-sm text-muted-foreground">{selectedUser.email} • {selectedUser.role}</p>
                            </div>
                          </div>
                        ) : null;
                      })()}
                    </div>
                  )}
                </div>

                <Separator />

                {/* Address Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium flex items-center gap-2">
                    <Building className="w-5 h-5" />
                    Address Information
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="street">Street Address</Label>
                      <Input 
                        id="street" 
                        placeholder="Bahnhofstrasse 123"
                        value={newTenantForm.street}
                        onChange={(e) => setNewTenantForm(prev => ({ ...prev, street: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city">City *</Label>
                      <Input 
                        id="city" 
                        placeholder="Zurich"
                        value={newTenantForm.city}
                        onChange={(e) => setNewTenantForm(prev => ({ ...prev, city: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="canton">Canton *</Label>
                      <Select 
                        value={newTenantForm.canton}
                        onValueChange={(value) => setNewTenantForm(prev => ({ ...prev, canton: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select canton" />
                        </SelectTrigger>
                        <SelectContent>
                          {swissCantons.map((canton) => (
                            <SelectItem key={canton.value} value={canton.value}>
                              {canton.label} ({canton.value})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zipCode">ZIP Code</Label>
                      <Input 
                        id="zipCode" 
                        placeholder="8001"
                        value={newTenantForm.zipCode}
                        onChange={(e) => setNewTenantForm(prev => ({ ...prev, zipCode: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Button variant="outline" onClick={() => setShowAddTenant(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddTenant} className="bg-gradient-to-r from-primary to-sidebar-accent hover:opacity-90">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Tenant
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="tenants" className="space-y-6">
        <TabsList className="grid w-full max-w-lg grid-cols-3">
          <TabsTrigger value="tenants">Tenants</TabsTrigger>
          <TabsTrigger value="permissions">Permissions</TabsTrigger>
          <TabsTrigger value="data-sources">Data Sources</TabsTrigger>
        </TabsList>

        {/* Tenants Overview Tab */}
        <TabsContent value="tenants" className="space-y-6">
          <div className="grid gap-6">
            {tenants.map((tenant) => (
              <Card key={tenant.id} className={`transition-all duration-200 ${selectedTenant === tenant.id ? 'ring-2 ring-primary' : ''}`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-gradient-to-br from-primary to-sidebar-accent text-white">
                          {tenant.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg">{tenant.name}</CardTitle>
                        <CardDescription>{tenant.domain}</CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={
                        tenant.status === 'active' ? 'default' : 
                        tenant.status === 'inactive' ? 'secondary' : 
                        'destructive'
                      }>
                        {tenant.status}
                      </Badge>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setSelectedTenant(selectedTenant === tenant.id ? null : tenant.id)}
                      >
                        {selectedTenant === tenant.id ? 'Collapse' : 'Manage'}
                        <ChevronDown className={`w-4 h-4 ml-2 transition-transform ${selectedTenant === tenant.id ? 'rotate-180' : ''}`} />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-3 bg-muted/30 rounded-lg">
                      <Users className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
                      <p className="text-sm font-medium">{tenant.users} Users</p>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-lg">
                      <Database className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
                      <p className="text-sm font-medium">{tenant.dataQuota} Quota</p>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-lg">
                      <Globe className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
                      <p className="text-sm font-medium">{Object.values(tenant.uiAccess).filter(Boolean).length}/5 Modules</p>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-lg">
                      <Activity className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
                      <p className="text-sm font-medium">{tenant.lastActive}</p>
                    </div>
                  </div>

                  {selectedTenant === tenant.id && (
                    <div className="mt-6 space-y-6 border-t pt-6">
                      {/* Status Management */}
                      <div className="space-y-3">
                        <h4 className="font-medium flex items-center gap-2">
                          <Shield className="w-4 h-4" />
                          Status Management
                        </h4>
                        <div className="flex gap-2">
                          {(['active', 'inactive', 'suspended'] as const).map((status) => (
                            <Button
                              key={status}
                              variant={tenant.status === status ? "default" : "outline"}
                              size="sm"
                              onClick={() => handleUpdateTenantStatus(tenant.id, status)}
                            >
                              {status === 'active' && <Check className="w-3 h-3 mr-1" />}
                              {status === 'inactive' && <Eye className="w-3 h-3 mr-1" />}
                              {status === 'suspended' && <X className="w-3 h-3 mr-1" />}
                              {status.charAt(0).toUpperCase() + status.slice(1)}
                            </Button>
                          ))}
                        </div>
                      </div>

                      {/* UI Access Management */}
                      <div className="space-y-3">
                        <h4 className="font-medium flex items-center gap-2">
                          <Settings className="w-4 h-4" />
                          UI Module Access
                        </h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {Object.entries(tenant.uiAccess).map(([module, enabled]) => (
                            <div key={module} className="flex items-center justify-between p-3 border rounded-lg">
                              <span className="text-sm font-medium capitalize">{module}</span>
                              <Switch 
                                checked={enabled}
                                onCheckedChange={(checked) => handleUpdateUIAccess(tenant.id, module, checked)}
                              />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Data Sources */}
                      <div className="space-y-3">
                        <h4 className="font-medium flex items-center gap-2">
                          <Database className="w-4 h-4" />
                          Data Source Access
                        </h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {availableDataSources.map((dataSource) => (
                            <div key={dataSource} className="flex items-center justify-between p-3 border rounded-lg">
                              <span className="text-sm font-medium">{dataSource}</span>
                              <Switch 
                                checked={tenant.dataSources.includes(dataSource)}
                                onCheckedChange={(checked) => handleUpdateDataSource(tenant.id, dataSource, checked)}
                              />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Danger Zone */}
                      <div className="space-y-3 border-t pt-4">
                        <h4 className="font-medium flex items-center gap-2 text-destructive">
                          <AlertTriangle className="w-4 h-4" />
                          Danger Zone
                        </h4>
                        <div className="flex gap-2">
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="destructive" size="sm">
                                <Trash2 className="w-3 h-3 mr-1" />
                                Delete Tenant
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Tenant</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete {tenant.name}? This action cannot be undone and will remove all associated data.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction 
                                  onClick={() => handleDeleteTenant(tenant.id)}
                                  className="bg-destructive hover:bg-destructive/90"
                                >
                                  Delete Tenant
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Permissions Overview Tab */}
        <TabsContent value="permissions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Permission Matrix</CardTitle>
              <CardDescription>Overview of UI module access across all tenants</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-medium">Tenant</th>
                      <th className="text-center p-3 font-medium">Dashboard</th>
                      <th className="text-center p-3 font-medium">Analytics</th>
                      <th className="text-center p-3 font-medium">Reports</th>
                      <th className="text-center p-3 font-medium">Configuration</th>
                      <th className="text-center p-3 font-medium">Data</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tenants.map((tenant) => (
                      <tr key={tenant.id} className="border-b hover:bg-muted/30">
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-gradient-to-br from-primary to-sidebar-accent text-white text-xs">
                                {tenant.name.substring(0, 2).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-sm">{tenant.name}</p>
                              <p className="text-xs text-muted-foreground">{tenant.domain}</p>
                            </div>
                          </div>
                        </td>
                        {Object.entries(tenant.uiAccess).map(([module, enabled]) => (
                          <td key={module} className="text-center p-3">
                            {enabled ? (
                              <Check className="w-4 h-4 text-green-600 mx-auto" />
                            ) : (
                              <X className="w-4 h-4 text-red-500 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Data Sources Tab */}
        <TabsContent value="data-sources" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Data Source Access Matrix</CardTitle>
              <CardDescription>Manage which data sources each tenant can access</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {availableDataSources.map((dataSource) => (
                  <div key={dataSource} className="space-y-3">
                    <h4 className="font-medium flex items-center gap-2">
                      <Database className="w-4 h-4" />
                      {dataSource}
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {tenants.map((tenant) => (
                        <div key={tenant.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="bg-gradient-to-br from-primary to-sidebar-accent text-white text-xs">
                                {tenant.name.substring(0, 2).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm font-medium">{tenant.name}</span>
                          </div>
                          <Switch 
                            checked={tenant.dataSources.includes(dataSource)}
                            onCheckedChange={(checked) => handleUpdateDataSource(tenant.id, dataSource, checked)}
                            disabled={tenant.status === 'suspended'}
                          />
                        </div>
                      ))}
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