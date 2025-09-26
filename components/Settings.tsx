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
  User, 
  Mail, 
  Bell, 
  Shield, 
  Key, 
  Palette, 
  Globe, 
  Clock, 
  Download, 
  Eye, 
  EyeOff,
  Camera,
  Save,
  Trash2,
  Smartphone,
  Monitor,
  Moon,
  Sun,
  Settings as SettingsIcon,
  Database,
  FileText,
  Zap,
  Lock,
  Unlock,
  AlertTriangle,
  Check,
  X,
  Languages
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { useLanguage, Language } from "../contexts/LanguageContext";
import { SystemTime } from "./SystemTime";

export function Settings() {
  const { t, language, localization, setLanguage, updateLocalization, formatDateTime } = useLanguage();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [theme, setTheme] = useState("light");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);
  const [dataRetention, setDataRetention] = useState("12");
  const [autoLogout, setAutoLogout] = useState("30");
  const [dashboardRefresh, setDashboardRefresh] = useState("30");

  const handleSaveProfile = () => {
    toast.success(t("settings.settingsSaved"));
  };

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
    const languageNames = {
      en: t("settings.english"),
      de: t("settings.german"),
      fr: t("settings.french")
    };
    toast.success(t("settings.languageChanged", { language: languageNames[newLanguage] }));
  };

  const handleChangePassword = () => {
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }
    toast.success("Password changed successfully!");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleDeleteAccount = () => {
    toast.error("Account deletion initiated. You will receive a confirmation email.");
  };

  const generateApiKey = () => {
    toast.success("New API key generated successfully!");
  };

  const exportData = () => {
    toast.success("Data export initiated. You will receive an email when ready.");
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">{t("settings.title")}</h1>
          <p className="text-muted-foreground">Manage your account settings and preferences</p>
        </div>
        <div className="flex items-center gap-4">
          <Button onClick={handleSaveProfile} className="bg-gradient-to-r from-primary to-sidebar-accent hover:opacity-90">
            <Save className="w-4 h-4 mr-2" />
            {t("common.save")} Changes
          </Button>
        </div>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full max-w-2xl grid-cols-6">
          <TabsTrigger value="profile">{t("settings.profile")}</TabsTrigger>
          <TabsTrigger value="security">{t("settings.security")}</TabsTrigger>
          <TabsTrigger value="notifications">{t("settings.notifications")}</TabsTrigger>
          <TabsTrigger value="preferences">{t("settings.preferences")}</TabsTrigger>
          <TabsTrigger value="integrations">{t("settings.integrations")}</TabsTrigger>
          <TabsTrigger value="privacy">{t("settings.privacy")}</TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your personal details and profile information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Profile Picture */}
              <div className="flex items-center gap-6">
                <Avatar className="h-24 w-24">
                  <AvatarImage src="/avatars/tamara.jpg" />
                  <AvatarFallback className="bg-gradient-to-br from-primary to-sidebar-accent text-white text-2xl">
                    TK
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <div>
                    <h3 className="font-medium">Profile Picture</h3>
                    <p className="text-sm text-muted-foreground">Upload a new profile picture</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Camera className="w-4 h-4 mr-2" />
                      Upload Photo
                    </Button>
                    <Button size="sm" variant="outline">
                      Remove
                    </Button>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" defaultValue="Tamara" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" defaultValue="Koliada" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" defaultValue="tamara.koliada@novaone.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" defaultValue="+1 (555) 123-4567" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="jobTitle">Job Title</Label>
                  <Input id="jobTitle" defaultValue="System Administrator" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Input id="department" defaultValue="IT Administration" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea 
                  id="bio" 
                  placeholder="Tell us about yourself..."
                  defaultValue="Experienced system administrator with expertise in energy management systems and data analytics platforms."
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Work Information</CardTitle>
              <CardDescription>Your role and organizational details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="employeeId">Employee ID</Label>
                  <Input id="employeeId" defaultValue="NOV-2023-001" disabled />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input id="startDate" defaultValue="June 15, 2023" disabled />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manager">Reporting Manager</Label>
                  <Input id="manager" defaultValue="Dominic Lendi" disabled />
                  <p className="text-xs text-muted-foreground">dominic.lendi@ensor.com</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Office Location</Label>
                  <Select defaultValue="main">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="main">Main Office - New York</SelectItem>
                      <SelectItem value="west">West Coast - San Francisco</SelectItem>
                      <SelectItem value="remote">Remote</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Password & Authentication</CardTitle>
              <CardDescription>Manage your password and authentication settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <div className="relative">
                    <Input 
                      id="currentPassword" 
                      type={showPasswords ? "text" : "password"}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                    />
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="sm"
                      className="absolute right-2 top-1/2 -translate-y-1/2"
                      onClick={() => setShowPasswords(!showPasswords)}
                    >
                      {showPasswords ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input 
                    id="newPassword" 
                    type={showPasswords ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <Input 
                    id="confirmPassword" 
                    type={showPasswords ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
                <Button onClick={handleChangePassword}>Change Password</Button>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-medium">Two-Factor Authentication</h4>
                    <p className="text-sm text-muted-foreground">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={twoFactorEnabled ? "default" : "secondary"}>
                      {twoFactorEnabled ? "Enabled" : "Disabled"}
                    </Badge>
                    <Switch checked={twoFactorEnabled} onCheckedChange={setTwoFactorEnabled} />
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label htmlFor="autoLogout">Auto-logout after inactivity (minutes)</Label>
                  <Select value={autoLogout} onValueChange={setAutoLogout}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="60">1 hour</SelectItem>
                      <SelectItem value="120">2 hours</SelectItem>
                      <SelectItem value="never">Never</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Session Management</CardTitle>
              <CardDescription>Manage your active sessions and devices</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {[
                  { device: "MacBook Pro", location: "New York, US", lastActive: "Current session", browser: "Chrome" },
                  { device: "iPhone 14", location: "New York, US", lastActive: "2 hours ago", browser: "Safari" },
                  { device: "Windows Desktop", location: "San Francisco, US", lastActive: "1 day ago", browser: "Edge" }
                ].map((session, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Monitor className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <h5 className="font-medium text-sm">{session.device}</h5>
                        <p className="text-xs text-muted-foreground">
                          {session.location} • {session.browser} • {session.lastActive}
                        </p>
                      </div>
                    </div>
                    {session.lastActive !== "Current session" && (
                      <Button variant="outline" size="sm">
                        Revoke
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Choose how you want to be notified about activity</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-medium">Email Notifications</h4>
                    <p className="text-sm text-muted-foreground">
                      Receive notifications via email
                    </p>
                  </div>
                  <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-medium">Push Notifications</h4>
                    <p className="text-sm text-muted-foreground">
                      Receive push notifications in your browser
                    </p>
                  </div>
                  <Switch checked={pushNotifications} onCheckedChange={setPushNotifications} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-medium">Marketing Emails</h4>
                    <p className="text-sm text-muted-foreground">
                      Receive updates about new features and tips
                    </p>
                  </div>
                  <Switch checked={marketingEmails} onCheckedChange={setMarketingEmails} />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Notification Types</h4>
                <div className="space-y-3">
                  {[
                    { name: "System Alerts", description: "Critical system status updates", enabled: true },
                    { name: "Energy Anomalies", description: "Unusual energy consumption patterns", enabled: true },
                    { name: "Report Generation", description: "When reports are ready for download", enabled: true },
                    { name: "Device Status", description: "Device connection and health updates", enabled: false },
                    { name: "Data Updates", description: "When new data is available", enabled: false },
                    { name: "Weekly Summary", description: "Weekly energy consumption reports", enabled: true }
                  ].map((notification, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h5 className="font-medium text-sm">{notification.name}</h5>
                        <p className="text-xs text-muted-foreground">{notification.description}</p>
                      </div>
                      <Switch defaultChecked={notification.enabled} />
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences" className="space-y-6">
          {/* Language Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Languages className="w-5 h-5" />
                {t("settings.languageSettings")}
              </CardTitle>
              <CardDescription>{t("settings.languageDesc")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="language">{t("settings.language")}</Label>
                <Select value={language} onValueChange={handleLanguageChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">🇺🇸 {t("settings.english")}</SelectItem>
                    <SelectItem value="de">🇩🇪 {t("settings.german")}</SelectItem>
                    <SelectItem value="fr">🇫🇷 {t("settings.french")}</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">{t("settings.languageChange")}</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="timezone">{t("settings.timezone")}</Label>
                <Select defaultValue="America/New_York">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
                    <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
                    <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
                    <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
                    <SelectItem value="Europe/London">London (GMT)</SelectItem>
                    <SelectItem value="Europe/Paris">Paris (CET)</SelectItem>
                    <SelectItem value="Europe/Berlin">Berlin (CET)</SelectItem>
                    <SelectItem value="Asia/Tokyo">Tokyo (JST)</SelectItem>
                    <SelectItem value="UTC">UTC</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">{t("settings.timezoneDesc")}</p>
              </div>
            </CardContent>
          </Card>

          {/* Time & Date Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                {t("settings.timeSettings")}
              </CardTitle>
              <CardDescription>{t("settings.timeSettingsDesc")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="dateFormat">{t("settings.dateFormat")}</Label>
                  <Select 
                    value={localization.dateTimeFormat.dateFormat}
                    onValueChange={(format) => updateLocalization({
                      dateTimeFormat: { ...localization.dateTimeFormat, dateFormat: format }
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MM/DD/YYYY">MM/DD/YYYY (US)</SelectItem>
                      <SelectItem value="DD/MM/YYYY">DD/MM/YYYY (EU)</SelectItem>
                      <SelectItem value="DD.MM.YYYY">DD.MM.YYYY (DE)</SelectItem>
                      <SelectItem value="YYYY-MM-DD">YYYY-MM-DD (ISO)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timeFormat">{t("settings.timeFormat")}</Label>
                  <Select 
                    value={localization.dateTimeFormat.timeFormat}
                    onValueChange={(format) => updateLocalization({
                      dateTimeFormat: { ...localization.dateTimeFormat, timeFormat: format as '12' | '24' }
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12">{t("settings.time12h")}</SelectItem>
                      <SelectItem value="24">{t("settings.time24h")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="firstDayOfWeek">{t("settings.firstDayOfWeek")}</Label>
                  <Select 
                    value={localization.dateTimeFormat.firstDayOfWeek.toString()}
                    onValueChange={(day) => updateLocalization({
                      dateTimeFormat: { ...localization.dateTimeFormat, firstDayOfWeek: parseInt(day) }
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">{t("settings.sunday")}</SelectItem>
                      <SelectItem value="1">{t("settings.monday")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Current Time Preview */}
              <div className="p-4 bg-muted/30 rounded-lg">
                <h4 className="font-medium mb-2">Preview</h4>
                <div className="space-y-1 text-sm">
                  <p><strong>Date:</strong> {formatDateTime(new Date(), { year: 'numeric', month: '2-digit', day: '2-digit' })}</p>
                  <p><strong>Time:</strong> {formatDateTime(new Date(), { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</p>
                  <p><strong>Full:</strong> {formatDateTime(new Date(), { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Number & Currency Format Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                {t("settings.formatSettings")}
              </CardTitle>
              <CardDescription>{t("settings.formatSettingsDesc")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="decimalSeparator">{t("settings.decimalSeparator")}</Label>
                  <Select 
                    value={localization.numberFormat.decimalSeparator}
                    onValueChange={(sep) => updateLocalization({
                      numberFormat: { ...localization.numberFormat, decimalSeparator: sep }
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value=".">Period (.)</SelectItem>
                      <SelectItem value=",">Comma (,)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="thousandsSeparator">{t("settings.thousandsSeparator")}</Label>
                  <Select 
                    value={localization.numberFormat.thousandsSeparator}
                    onValueChange={(sep) => updateLocalization({
                      numberFormat: { ...localization.numberFormat, thousandsSeparator: sep }
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value=",">Comma (,)</SelectItem>
                      <SelectItem value=".">Period (.)</SelectItem>
                      <SelectItem value=" ">Space ( )</SelectItem>
                      <SelectItem value="'">Apostrophe (')</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currency">{t("settings.currency")}</Label>
                  <Select 
                    value={localization.numberFormat.currency}
                    onValueChange={(currency) => updateLocalization({
                      numberFormat: { ...localization.numberFormat, currency }
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD ($)</SelectItem>
                      <SelectItem value="EUR">EUR (€)</SelectItem>
                      <SelectItem value="GBP">GBP (£)</SelectItem>
                      <SelectItem value="JPY">JPY (¥)</SelectItem>
                      <SelectItem value="CAD">CAD (C$)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currencyPosition">{t("settings.currencyPosition")}</Label>
                  <Select 
                    value={localization.numberFormat.currencyPosition}
                    onValueChange={(pos) => updateLocalization({
                      numberFormat: { ...localization.numberFormat, currencyPosition: pos as 'before' | 'after' }
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="before">{t("settings.before")}</SelectItem>
                      <SelectItem value="after">{t("settings.after")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Number Format Preview */}
              <div className="p-4 bg-muted/30 rounded-lg">
                <h4 className="font-medium mb-2">Preview</h4>
                <div className="space-y-1 text-sm">
                  <p><strong>Number:</strong> 1{localization.numberFormat.thousandsSeparator}234{localization.numberFormat.decimalSeparator}56</p>
                  <p><strong>Currency:</strong> {localization.numberFormat.currencyPosition === 'before' 
                    ? `${localization.numberFormat.currency} 1${localization.numberFormat.thousandsSeparator}234${localization.numberFormat.decimalSeparator}56` 
                    : `1${localization.numberFormat.thousandsSeparator}234${localization.numberFormat.decimalSeparator}56 ${localization.numberFormat.currency}`}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* System Time Display */}
          <SystemTime variant="settings" showDetails={true} />

          {/* System Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>System Preferences</CardTitle>
              <CardDescription>Customize your NovaOne experience</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="theme">Theme</Label>
                  <Select value={theme} onValueChange={setTheme}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">
                        <div className="flex items-center gap-2">
                          <Sun className="w-4 h-4" />
                          Light
                        </div>
                      </SelectItem>
                      <SelectItem value="dark">
                        <div className="flex items-center gap-2">
                          <Moon className="w-4 h-4" />
                          Dark
                        </div>
                      </SelectItem>
                      <SelectItem value="system">
                        <div className="flex items-center gap-2">
                          <Monitor className="w-4 h-4" />
                          System
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dashboardRefresh">Dashboard Refresh Rate (seconds)</Label>
                  <Select value={dashboardRefresh} onValueChange={setDashboardRefresh}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 seconds</SelectItem>
                      <SelectItem value="30">30 seconds</SelectItem>
                      <SelectItem value="60">1 minute</SelectItem>
                      <SelectItem value="300">5 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Dashboard Customization</h4>
                <div className="space-y-3">
                  {[
                    { name: "Show welcome message", enabled: true },
                    { name: "Auto-refresh charts", enabled: true },
                    { name: "Enable chart animations", enabled: true },
                    { name: "Show energy efficiency tips", enabled: false },
                    { name: "Display system status", enabled: true },
                    { name: "Show recent activity feed", enabled: false }
                  ].map((setting, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm">{setting.name}</span>
                      <Switch defaultChecked={setting.enabled} />
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Integrations Tab */}
        <TabsContent value="integrations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>API Keys & Integrations</CardTitle>
              <CardDescription>Manage your API keys and third-party integrations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Key className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <h4 className="font-medium">NovaOne API Key</h4>
                      <p className="text-sm text-muted-foreground">
                        Primary API key for external integrations
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Created: Jan 15, 2024 • Last used: 2 hours ago
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="default">Active</Badge>
                    <Button variant="outline" size="sm" onClick={generateApiKey}>
                      Regenerate
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Database className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <h4 className="font-medium">Data Export API</h4>
                      <p className="text-sm text-muted-foreground">
                        Limited access key for data exports
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Created: Dec 20, 2023 • Never used
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">Inactive</Badge>
                    <Button variant="outline" size="sm">
                      Activate
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <h4 className="font-medium">Amera API Key</h4>
                      <p className="text-sm text-muted-foreground">
                        Integration key for Amera energy management system
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Created: Jan 20, 2024 • Last used: 1 hour ago
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="default">Active</Badge>
                    <Button variant="outline" size="sm" onClick={generateApiKey}>
                      Regenerate
                    </Button>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Connected Services</h4>
                <div className="space-y-3">
                  {[
                    { name: "Dropbox Integration", status: "connected", icon: Database },
                    { name: "Amera API", status: "connected", icon: Zap },
                    { name: "Microsoft Teams", status: "disconnected", icon: FileText },
                    { name: "Email Service", status: "connected", icon: Mail },
                    { name: "SMS Gateway", status: "disconnected", icon: Smartphone }
                  ].map((service, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <service.icon className="w-5 h-5 text-muted-foreground" />
                        <span className="font-medium text-sm">{service.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={service.status === "connected" ? "default" : "secondary"}>
                          {service.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          {service.status === "connected" ? "Disconnect" : "Connect"}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Privacy Tab */}
        <TabsContent value="privacy" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Privacy & Data</CardTitle>
              <CardDescription>Control your data privacy and retention settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="dataRetention">Data Retention Period (months)</Label>
                  <Select value={dataRetention} onValueChange={setDataRetention}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3">3 months</SelectItem>
                      <SelectItem value="6">6 months</SelectItem>
                      <SelectItem value="12">12 months</SelectItem>
                      <SelectItem value="24">24 months</SelectItem>
                      <SelectItem value="forever">Keep forever</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    How long to keep your data before automatic deletion
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    { name: "Activity Logging", description: "Log user actions and system interactions", enabled: true },
                    { name: "Usage Analytics", description: "Collect anonymous usage statistics", enabled: true },
                    { name: "Error Reporting", description: "Send error reports to improve the platform", enabled: true },
                    { name: "Performance Monitoring", description: "Monitor performance metrics", enabled: false }
                  ].map((setting, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h5 className="font-medium text-sm">{setting.name}</h5>
                        <p className="text-xs text-muted-foreground">{setting.description}</p>
                      </div>
                      <Switch defaultChecked={setting.enabled} />
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Data Export & Deletion</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <Download className="w-5 h-5 text-primary" />
                      <h5 className="font-medium">Export Your Data</h5>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Download a copy of all your personal data and activity
                    </p>
                    <Button variant="outline" size="sm" onClick={exportData}>
                      Request Export
                    </Button>
                  </Card>

                  <Card className="p-4 border-destructive/20">
                    <div className="flex items-center gap-3 mb-3">
                      <AlertTriangle className="w-5 h-5 text-destructive" />
                      <h5 className="font-medium">Delete Account</h5>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Permanently delete your account and all associated data
                    </p>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" size="sm">
                          Delete Account
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete your account
                            and remove all your data from our servers.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={handleDeleteAccount} className="bg-destructive hover:bg-destructive/90">
                            Yes, delete my account
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}