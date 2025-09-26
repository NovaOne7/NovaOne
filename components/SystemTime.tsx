import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Clock, Globe, Monitor, User, MapPin } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

interface SystemTimeProps {
  variant?: "dashboard" | "settings" | "compact" | "header";
  showDetails?: boolean;
}

export function SystemTime({ variant = "dashboard", showDetails = true }: SystemTimeProps) {
  const { t, formatDateTime, localization } = useLanguage();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [systemTime, setSystemTime] = useState(new Date());

  useEffect(() => {
    const updateTime = () => {
      // Set fixed date to Sep 26, 2025, but keep current time
      const now = new Date();
      const fixedDate = new Date(2025, 8, 26, now.getHours(), now.getMinutes(), now.getSeconds()); // Month is 0-indexed
      setCurrentTime(fixedDate);
      setSystemTime(fixedDate);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  // Get timezone information
  const userTimezone = localization.dateTimeFormat.timezone;
  const systemTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const utcTime = new Date().toISOString();

  if (variant === "compact") {
    return (
      <Card className="w-full max-w-md">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-chart-2/10 rounded-lg">
              <Monitor className="w-5 h-5 text-chart-2" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">{t("dashboard.systemTime")}</p>
              <p className="font-mono text-lg font-medium">
                {formatDateTime(systemTime, {
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit'
                })}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatDateTime(systemTime, { 
                  weekday: 'short',
                  month: 'short', 
                  day: 'numeric' 
                })} • {userTimezone}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (variant === "header") {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 bg-card/50 rounded-lg border border-border/50 text-sm">
        <Clock className="w-4 h-4 text-primary" />
        <span className="font-mono font-medium">
          {formatDateTime(systemTime, {
            hour: '2-digit',
            minute: '2-digit'
          })}
        </span>
        <span className="text-muted-foreground text-xs hidden md:inline">
          {formatDateTime(systemTime, { 
            month: 'short', 
            day: 'numeric' 
          })}
        </span>
      </div>
    );
  }

  if (variant === "dashboard") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Current Local Time */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">{t("dashboard.localTime")}</p>
                <p className="font-mono text-lg font-medium">
                  {formatDateTime(currentTime, { 
                    hour: '2-digit', 
                    minute: '2-digit', 
                    second: '2-digit' 
                  })}
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatDateTime(currentTime, { 
                    weekday: 'short',
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Time */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-chart-2/10 rounded-lg">
                <Monitor className="w-5 h-5 text-chart-2" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">{t("dashboard.systemTime")}</p>
                <p className="font-mono text-lg font-medium">
                  {systemTime.toLocaleTimeString(undefined, {
                    hour12: localization.dateTimeFormat.timeFormat === '12',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                  })}
                </p>
                <p className="text-xs text-muted-foreground">
                  {systemTimezone}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* UTC Time */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-chart-3/10 rounded-lg">
                <Globe className="w-5 h-5 text-chart-3" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">{t("dashboard.utcTime")}</p>
                <p className="font-mono text-lg font-medium">
                  {new Date(utcTime).toLocaleTimeString('en-GB', {
                    hour12: false,
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    timeZone: 'UTC'
                  })}
                </p>
                <p className="text-xs text-muted-foreground">UTC</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Settings variant - detailed view
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5" />
          {t("settings.systemTime")}
        </CardTitle>
        <CardDescription>{t("settings.systemTimeDesc")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current System Time */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Monitor className="w-4 h-4 text-muted-foreground" />
            <h4 className="font-medium">{t("settings.currentSystemTime")}</h4>
          </div>
          <div className="bg-muted/30 p-4 rounded-lg">
            <div className="text-center">
              <p className="font-mono text-2xl font-bold mb-2">
                {formatDateTime(systemTime, {
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit'
                })}
              </p>
              <p className="text-lg mb-1">
                {formatDateTime(systemTime, {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
              <Badge variant="outline" className="text-xs">
                {userTimezone}
              </Badge>
            </div>
          </div>
        </div>

        <Separator />

        {/* Timezone Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-muted-foreground" />
              <h4 className="font-medium">{t("settings.userTimezone")}</h4>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">{t("settings.timezone")}</span>
                <span className="text-sm font-medium">{userTimezone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">{t("settings.timeFormat")}</span>
                <span className="text-sm font-medium">
                  {localization.dateTimeFormat.timeFormat === '12' ? t("settings.time12h") : t("settings.time24h")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">{t("settings.dateFormat")}</span>
                <span className="text-sm font-medium">{localization.dateTimeFormat.dateFormat}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-muted-foreground" />
              <h4 className="font-medium">{t("settings.systemTimezone")}</h4>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">{t("settings.timezone")}</span>
                <span className="text-sm font-medium">{systemTimezone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">{t("settings.utcTime")}</span>
                <span className="text-sm font-medium font-mono">
                  {new Date(utcTime).toLocaleTimeString('en-GB', {
                    hour12: false,
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    timeZone: 'UTC'
                  })} UTC
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Offset</span>
                <span className="text-sm font-medium">
                  {formatTimezoneOffset(new Date().getTimezoneOffset())}
                </span>
              </div>
            </div>
          </div>
        </div>

        {showDetails && (
          <>
            <Separator />
            
            {/* Additional Time Information */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Week</p>
                <p className="font-medium">{getWeekNumber(currentTime)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Day of Year</p>
                <p className="font-medium">{getDayOfYear(currentTime)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Unix Timestamp</p>
                <p className="font-medium font-mono text-xs">{Math.floor(currentTime.getTime() / 1000)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">ISO 8601</p>
                <p className="font-medium font-mono text-xs">{currentTime.toISOString().split('T')[0]}</p>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

// Helper functions
function formatTimezoneOffset(offsetMinutes: number): string {
  const sign = offsetMinutes <= 0 ? '+' : '-';
  const absOffset = Math.abs(offsetMinutes);
  const hours = Math.floor(absOffset / 60);
  const minutes = absOffset % 60;
  return `${sign}${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
}

function getWeekNumber(date: Date): number {
  const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
  const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
  return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
}

function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}