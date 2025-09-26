import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog";
import { 
  Users, 
  Shield, 
  Plus,
  Pencil,
  Trash2,
  Settings,
  ChevronDown,
  Check,
  X,
  UserPlus,
  Crown,
  User,
  Mail,
  Phone,
  Calendar,
  Activity,
  AlertTriangle,
  Lock,
  Unlock,
  Eye,
  EyeOff
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { useLanguage } from "../contexts/LanguageContext";

interface User {
  id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'admin' | 'operator' | 'viewer';
  tenant: string;
  status: 'active' | 'inactive' | 'suspended';
  permissions: {
    dashboard: boolean;
    analytics: boolean;
    reports: boolean;
    configuration: boolean;
    data: boolean;
    access: boolean;
  };
  lastLogin: string;
  createdAt: string;
  phone?: string;
  avatar?: string;
}

export function UserManagement() {
  const { t } = useLanguage();
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [showAddUser, setShowAddUser] = useState(false);
  const [showEditUser, setShowEditUser] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const users: User[] = [
    {
      id: "user-1",
      name: "Dominic Lendi",
      email: "dominic.lendi@ensor.com",
      role: "super_admin",
      tenant: "Ensor Corporation",
      status: "active",
      permissions: {
        dashboard: true,
        analytics: true,
        reports: true,
        configuration: true,
        data: true,
        access: true
      },
      lastLogin: "2 hours ago",
      createdAt: "Jan 15, 2024",
      phone: "+41 79 123 45 67"
    },
    {
      id: "user-2",
      name: "Sarah Miller",
      email: "sarah.miller@ensor.com",
      role: "admin",
      tenant: "Ensor Corporation",
      status: "active",
      permissions: {
        dashboard: true,
        analytics: true,
        reports: true,
        configuration: true,
        data: true,
        access: false
      },
      lastLogin: "1 day ago",
      createdAt: "Dec 20, 2023",
      phone: "+41 79 234 56 78"
    },
    {
      id: "user-3",
      name: "Mike Johnson",
      email: "mike.johnson@sak.com",
      role: "operator",
      tenant: "SAK",
      status: "active",
      permissions: {
        dashboard: true,
        analytics: false,
        reports: true,
        configuration: false,
        data: true,
        access: false
      },
      lastLogin: "3 hours ago",
      createdAt: "Nov 10, 2023"
    },
    {
      id: "user-4",
      name: "Emma Wilson",
      email: "emma.wilson@adelboden.com",
      role: "viewer",
      tenant: "Adelboden",
      status: "suspended",
      permissions: {
        dashboard: true,
        analytics: false,
        reports: false,
        configuration: false,
        data: false,
        access: false
      },
      lastLogin: "1 week ago",
      createdAt: "Oct 5, 2023"
    }
  ];

  const availableTenants = [
    "Ensor Corporation",
    "SAK", 
    "Adelboden"
  ];

  const handleUpdateUserStatus = (userId: string, status: 'active' | 'inactive' | 'suspended') => {
    toast.success(`User status updated to ${status}`);
  };

  const handleUpdateUserPermissions = (userId: string, permission: string, enabled: boolean) => {
    toast.success(`${permission} access ${enabled ? 'granted' : 'revoked'} for user`);
  };

  const handleAddUser = () => {
    toast.success("New user created successfully");
    setShowAddUser(false);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setShowEditUser(true);
  };

  const handleUpdateUser = () => {
    toast.success("User updated successfully");
    setShowEditUser(false);
    setEditingUser(null);
  };

  const handleDeleteUser = (userId: string) => {
    toast.error("User deleted successfully");
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "super_admin": return "bg-purple-100 text-purple-800 border-purple-200";
      case "admin": return "bg-blue-100 text-blue-800 border-blue-200";
      case "operator": return "bg-green-100 text-green-800 border-green-200";
      case "viewer": return "bg-gray-100 text-gray-800 border-gray-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "super_admin": return <Crown className="w-3 h-3" />;
      case "admin": return <Shield className="w-3 h-3" />;
      case "operator": return <Settings className="w-3 h-3" />;
      case "viewer": return <Eye className="w-3 h-3" />;
      default: return <User className="w-3 h-3" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">User Management</h1>
          <p className="text-muted-foreground">Manage user accounts, roles, and permissions</p>
        </div>
        <div className="flex items-center gap-4">
          <Dialog open={showAddUser} onOpenChange={setShowAddUser}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-primary to-sidebar-accent hover:opacity-90">
                <UserPlus className="w-4 h-4 mr-2" />
                Add User
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New User</DialogTitle>
                <DialogDescription>Create a new user account with specific permissions</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="userName">Full Name</Label>
                    <Input id="userName" placeholder="Enter full name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="userEmail">Email Address</Label>
                    <Input id="userEmail" type="email" placeholder="user@company.com" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="userRole">Role</Label>
                    <Select defaultValue="viewer">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="super_admin">Super Admin</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="operator">Operator</SelectItem>
                        <SelectItem value="viewer">Viewer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="userTenant">Tenant</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select tenant" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableTenants.map(tenant => (
                          <SelectItem key={tenant} value={tenant}>{tenant}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="userPhone">Phone Number (Optional)</Label>
                  <Input id="userPhone" placeholder="+41 79 123 45 67" />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowAddUser(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddUser}>
                    Create User
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="users" className="space-y-6">
        <TabsList className="grid w-full max-w-lg grid-cols-3">
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="roles">Roles & Permissions</TabsTrigger>
          <TabsTrigger value="activity">User Activity</TabsTrigger>
        </TabsList>

        {/* Users Overview Tab */}
        <TabsContent value="users" className="space-y-6">
          <div className="grid gap-6">
            {users.map((user) => (
              <Card key={user.id} className={`transition-all duration-200 ${selectedUser === user.id ? 'ring-2 ring-primary' : ''}`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback className="bg-gradient-to-br from-primary to-sidebar-accent text-white">
                          {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg">{user.name}</CardTitle>
                        <CardDescription className="flex items-center gap-2">
                          <Mail className="w-3 h-3" />
                          {user.email}
                        </CardDescription>
                        {user.phone && (
                          <CardDescription className="flex items-center gap-2">
                            <Phone className="w-3 h-3" />
                            {user.phone}
                          </CardDescription>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={getRoleColor(user.role)}>
                        {getRoleIcon(user.role)}
                        <span className="ml-1 capitalize">{user.role.replace('_', ' ')}</span>
                      </Badge>
                      <Badge variant={
                        user.status === 'active' ? 'default' : 
                        user.status === 'inactive' ? 'secondary' : 
                        'destructive'
                      }>
                        {user.status}
                      </Badge>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setSelectedUser(selectedUser === user.id ? null : user.id)}
                      >
                        {selectedUser === user.id ? 'Collapse' : 'Manage'}
                        <ChevronDown className={`w-4 h-4 ml-2 transition-transform ${selectedUser === user.id ? 'rotate-180' : ''}`} />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-3 bg-muted/30 rounded-lg">
                      <Shield className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
                      <p className="text-sm font-medium">{user.tenant}</p>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-lg">
                      <Settings className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
                      <p className="text-sm font-medium">{Object.values(user.permissions).filter(Boolean).length}/6 Permissions</p>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-lg">
                      <Activity className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
                      <p className="text-sm font-medium">{user.lastLogin}</p>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-lg">
                      <Calendar className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
                      <p className="text-sm font-medium">{user.createdAt}</p>
                    </div>
                  </div>

                  {selectedUser === user.id && (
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
                              variant={user.status === status ? "default" : "outline"}
                              size="sm"
                              onClick={() => handleUpdateUserStatus(user.id, status)}
                            >
                              {status === 'active' && <Check className="w-3 h-3 mr-1" />}
                              {status === 'inactive' && <Eye className="w-3 h-3 mr-1" />}
                              {status === 'suspended' && <X className="w-3 h-3 mr-1" />}
                              {status.charAt(0).toUpperCase() + status.slice(1)}
                            </Button>
                          ))}
                        </div>
                      </div>

                      {/* Permissions Management */}
                      <div className="space-y-3">
                        <h4 className="font-medium flex items-center gap-2">
                          <Settings className="w-4 h-4" />
                          Module Permissions
                        </h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {Object.entries(user.permissions).map(([permission, enabled]) => (
                            <div key={permission} className="flex items-center justify-between p-3 border rounded-lg">
                              <span className="text-sm font-medium capitalize">{permission}</span>
                              <Switch 
                                checked={enabled}
                                onCheckedChange={(checked) => handleUpdateUserPermissions(user.id, permission, checked)}
                                disabled={user.role === 'super_admin' || user.status === 'suspended'}
                              />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="space-y-3 border-t pt-4">
                        <h4 className="font-medium flex items-center gap-2">
                          <Settings className="w-4 h-4" />
                          User Actions
                        </h4>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleEditUser(user)}>
                            <Pencil className="w-3 h-3 mr-1" />
                            Edit User
                          </Button>
                          {user.role !== 'super_admin' && (
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="destructive" size="sm">
                                  <Trash2 className="w-3 h-3 mr-1" />
                                  Delete User
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Delete User</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Are you sure you want to delete {user.name}? This action cannot be undone.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction 
                                    onClick={() => handleDeleteUser(user.id)}
                                    className="bg-destructive hover:bg-destructive/90"
                                  >
                                    Delete User
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Roles & Permissions Tab */}
        <TabsContent value="roles" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Permission Matrix</CardTitle>
              <CardDescription>Overview of module access across all user roles</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-medium">User</th>
                      <th className="text-center p-3 font-medium">Dashboard</th>
                      <th className="text-center p-3 font-medium">Analytics</th>
                      <th className="text-center p-3 font-medium">Reports</th>
                      <th className="text-center p-3 font-medium">Configuration</th>
                      <th className="text-center p-3 font-medium">Data</th>
                      <th className="text-center p-3 font-medium">Access</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b hover:bg-muted/30">
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={user.avatar} />
                              <AvatarFallback className="bg-gradient-to-br from-primary to-sidebar-accent text-white text-xs">
                                {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-sm">{user.name}</p>
                              <p className="text-xs text-muted-foreground">{user.role.replace('_', ' ')}</p>
                            </div>
                          </div>
                        </td>
                        {Object.entries(user.permissions).map(([permission, enabled]) => (
                          <td key={permission} className="text-center p-3">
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

        {/* User Activity Tab */}
        <TabsContent value="activity" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>User Activity Log</CardTitle>
              <CardDescription>Recent user activities and login history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback className="bg-gradient-to-br from-primary to-sidebar-accent text-white text-sm">
                          {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground">Last login: {user.lastLogin}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={user.status === 'active' ? 'default' : 'secondary'} className="text-xs">
                        {user.status}
                      </Badge>
                      <Activity className={`w-4 h-4 ${user.status === 'active' ? 'text-green-600' : 'text-muted-foreground'}`} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit User Dialog */}
      <Dialog open={showEditUser} onOpenChange={setShowEditUser}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
            <DialogDescription>Update user information and permissions</DialogDescription>
          </DialogHeader>
          {editingUser && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editUserName">Full Name</Label>
                  <Input id="editUserName" defaultValue={editingUser.name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editUserEmail">Email Address</Label>
                  <Input id="editUserEmail" type="email" defaultValue={editingUser.email} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editUserRole">Role</Label>
                  <Select defaultValue={editingUser.role}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="super_admin">Super Admin</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="operator">Operator</SelectItem>
                      <SelectItem value="viewer">Viewer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editUserTenant">Tenant</Label>
                  <Select defaultValue={editingUser.tenant}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {availableTenants.map(tenant => (
                        <SelectItem key={tenant} value={tenant}>{tenant}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="editUserPhone">Phone Number</Label>
                <Input id="editUserPhone" defaultValue={editingUser.phone || ""} />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowEditUser(false)}>
                  Cancel
                </Button>
                <Button onClick={handleUpdateUser}>
                  Update User
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}