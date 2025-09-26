import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'de' | 'fr';

export interface DateTimeFormat {
  dateFormat: string;
  timeFormat: string;
  timezone: string;
  firstDayOfWeek: number; // 0 = Sunday, 1 = Monday
}

export interface LocalizationSettings {
  language: Language;
  dateTimeFormat: DateTimeFormat;
  numberFormat: {
    decimalSeparator: string;
    thousandsSeparator: string;
    currency: string;
    currencyPosition: 'before' | 'after';
  };
}

interface LanguageContextType {
  language: Language;
  localization: LocalizationSettings;
  setLanguage: (lang: Language) => void;
  updateLocalization: (settings: Partial<LocalizationSettings>) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  formatDateTime: (date: Date | string, options?: Intl.DateTimeFormatOptions) => string;
  formatNumber: (num: number, options?: Intl.NumberFormatOptions) => string;
  formatCurrency: (amount: number) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Default localization settings
const defaultLocalization: Record<Language, LocalizationSettings> = {
  en: {
    language: 'en',
    dateTimeFormat: {
      dateFormat: 'MM/DD/YYYY',
      timeFormat: '12',
      timezone: 'America/New_York',
      firstDayOfWeek: 0
    },
    numberFormat: {
      decimalSeparator: '.',
      thousandsSeparator: ',',
      currency: 'USD',
      currencyPosition: 'before'
    }
  },
  de: {
    language: 'de',
    dateTimeFormat: {
      dateFormat: 'DD.MM.YYYY',
      timeFormat: '24',
      timezone: 'Europe/Berlin',
      firstDayOfWeek: 1
    },
    numberFormat: {
      decimalSeparator: ',',
      thousandsSeparator: '.',
      currency: 'EUR',
      currencyPosition: 'after'
    }
  },
  fr: {
    language: 'fr',
    dateTimeFormat: {
      dateFormat: 'DD/MM/YYYY',
      timeFormat: '24',
      timezone: 'Europe/Paris',
      firstDayOfWeek: 1
    },
    numberFormat: {
      decimalSeparator: ',',
      thousandsSeparator: ' ',
      currency: 'EUR',
      currencyPosition: 'after'
    }
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>('en');
  const [localization, setLocalization] = useState<LocalizationSettings>(defaultLocalization.en);

  // Load saved settings from localStorage
  useEffect(() => {
    const savedLanguage = localStorage.getItem('novaone-language') as Language;
    const savedLocalization = localStorage.getItem('novaone-localization');
    
    if (savedLanguage && ['en', 'de', 'fr'].includes(savedLanguage)) {
      setLanguageState(savedLanguage);
      if (savedLocalization) {
        try {
          setLocalization(JSON.parse(savedLocalization));
        } catch {
          setLocalization(defaultLocalization[savedLanguage]);
        }
      } else {
        setLocalization(defaultLocalization[savedLanguage]);
      }
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    setLocalization(defaultLocalization[lang]);
    localStorage.setItem('novaone-language', lang);
    localStorage.setItem('novaone-localization', JSON.stringify(defaultLocalization[lang]));
  };

  const updateLocalization = (settings: Partial<LocalizationSettings>) => {
    const newLocalization = { ...localization, ...settings };
    setLocalization(newLocalization);
    localStorage.setItem('novaone-localization', JSON.stringify(newLocalization));
  };

  const t = (key: string, params?: Record<string, string | number>): string => {
    const translations = getTranslations(language);
    let translation = getNestedTranslation(translations, key) || key;
    
    // Replace parameters
    if (params) {
      Object.entries(params).forEach(([param, value]) => {
        translation = translation.replace(`{{${param}}}`, String(value));
      });
    }
    
    return translation;
  };

  const formatDateTime = (date: Date | string, options?: Intl.DateTimeFormatOptions): string => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    const locale = getLocaleString(language);
    
    const defaultOptions: Intl.DateTimeFormatOptions = {
      timeZone: localization.dateTimeFormat.timezone,
      hour12: localization.dateTimeFormat.timeFormat === '12',
      ...options
    };
    
    return dateObj.toLocaleString(locale, defaultOptions);
  };

  const formatNumber = (num: number, options?: Intl.NumberFormatOptions): string => {
    const locale = getLocaleString(language);
    return num.toLocaleString(locale, options);
  };

  const formatCurrency = (amount: number): string => {
    const locale = getLocaleString(language);
    return amount.toLocaleString(locale, {
      style: 'currency',
      currency: localization.numberFormat.currency
    });
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        localization,
        setLanguage,
        updateLocalization,
        t,
        formatDateTime,
        formatNumber,
        formatCurrency
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

// Helper functions
function getLocaleString(language: Language): string {
  const localeMap = {
    en: 'en-US',
    de: 'de-DE',
    fr: 'fr-FR'
  };
  return localeMap[language];
}

function getNestedTranslation(obj: any, key: string): string | undefined {
  return key.split('.').reduce((current, keyPart) => {
    return current && current[keyPart];
  }, obj);
}

// Import translations
function getTranslations(language: Language) {
  switch (language) {
    case 'de':
      return germanTranslations;
    case 'fr':
      return frenchTranslations;
    default:
      return englishTranslations;
  }
}

// English translations
const englishTranslations = {
  common: {
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    close: 'Close',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    warning: 'Warning',
    info: 'Information',
    yes: 'Yes',
    no: 'No',
    ok: 'OK',
    apply: 'Apply',
    filter: 'Filter',
    export: 'Export',
    import: 'Import',
    refresh: 'Refresh',
    search: 'Search',
    select: 'Select',
    all: 'All',
    none: 'None',
    more: 'More',
    less: 'Less',
    today: 'Today',
    yesterday: 'Yesterday',
    thisWeek: 'This Week',
    lastWeek: 'Last Week',
    thisMonth: 'This Month',
    lastMonth: 'Last Month',
    thisYear: 'This Year',
    lastYear: 'Last Year'
  },
  navigation: {
    dashboard: 'Dashboard',
    data: 'Data',
    analytics: 'Analytics',
    configuration: 'Configuration',
    reports: 'Reports',
    settings: 'Settings & Profile'
  },
  dashboard: {
    title: 'Smart Energy Dashboard',
    subtitle: 'Real-time monitoring and analytics for your energy consumption',
    currentTime: 'Current Time',
    systemTime: 'System Time',
    localTime: 'Local Time',
    utcTime: 'UTC Time',
    energyFlow: 'Energy Flow',
    consumption: 'Consumption',
    generation: 'Generation',
    import: 'Import',
    export: 'Export',
    realtime: 'Real-time',
    historical: 'Historical',
    combined: 'Combined',
    totalConsumption: 'Total Consumption',
    maxDemand: 'Max Demand',
    actualDemand: 'Actual Demand',
    powerFactor: 'Power Factor',
    efficiency: 'Efficiency'
  },
  data: {
    title: 'Real-time Energy Data',
    subtitle: 'Monitor real-time energy flow with AI-powered predictions',
    dataControls: 'Data Controls',
    dataControlsDesc: 'Configure time range, data sources, and visualization options',
    timeRange: 'Time Range',
    dataSource: 'Data Source',
    showDataSeries: 'Show Data Series',
    zoomControls: 'Zoom Controls',
    zoom: 'Zoom: {{percent}}%',
    selectedMeter: 'Selected Meter',
    currentImport: 'Current Import',
    currentExport: 'Current Export',
    netEnergy: 'Net Energy',
    consuming: 'Consuming',
    producing: 'Producing',
    energyFlowVisualization: 'Energy Flow Visualization',
    energyFlowDesc: 'Real-time energy import/export with AI predictions. The vertical line separates historical data from forecasts.',
    fromGrid: 'From grid (1.8.0)',
    toGrid: 'To grid (2.8.0)',
    historicalData: 'Historical Data (Filled Areas)',
    aiPredictions: 'AI Predictions & Indicators',
    importForecast: 'Import Forecast',
    exportForecast: 'Export Forecast',
    currentTimeDivider: 'Current Time Divider',
    historicalStats: 'Historical Statistics',
    aiPredictionsTitle: 'AI Predictions',
    systemStatus: 'System Status',
    lastHour: 'Last Hour',
    lastDay: 'Last Day',
    lastWeek: 'Last Week',
    lastMonth: 'Last Month',
    lastYear: 'Last Year',
    avgImport: 'Avg Import',
    avgExport: 'Avg Export',
    totalImport: 'Total Import',
    totalExport: 'Total Export',
    predictionConfidence: 'Prediction Confidence',
    predictedImport: 'Predicted Import',
    predictedExport: 'Predicted Export',
    dataCollectionActive: 'Data Collection Active',
    aiModelsRunning: 'AI Models Running',
    meterInMaintenance: '{{count}} Meter in Maintenance',
    lastUpdated: 'Last updated: {{time}}',
    pauseRealtime: 'Pause Real-time',
    startRealtime: 'Start Real-time',
    realtimeEnabled: 'Real-time mode enabled',
    realtimeDisabled: 'Real-time mode disabled',
    exportingData: 'Exporting energy data...',
    live: 'Live',
    now: 'NOW',
    energyImport: 'Energy Import (1.8.0) - From Grid',
    energyExport: 'Energy Export (2.8.0) - To Grid (PV)',
    accuracyBasedOnHistorical: '{{percent}}% accuracy based on historical patterns',
    nextForecast: 'Next {{timeRange}} forecast analysis'
  },
  settings: {
    title: 'Settings & Profile',
    profile: 'Profile',
    security: 'Security',
    notifications: 'Notifications',
    preferences: 'Preferences',
    integrations: 'Integrations',
    privacy: 'Privacy',
    language: 'Language',
    languageDesc: 'Choose your preferred language',
    localization: 'Localization',
    localizationDesc: 'Configure date, time, and number formats',
    timezone: 'Timezone',
    timezoneDesc: 'Set your local timezone',
    dateFormat: 'Date Format',
    timeFormat: 'Time Format',
    time12h: '12-hour format',
    time24h: '24-hour format',
    firstDayOfWeek: 'First Day of Week',
    sunday: 'Sunday',
    monday: 'Monday',
    numberFormat: 'Number Format',
    decimalSeparator: 'Decimal Separator',
    thousandsSeparator: 'Thousands Separator',
    currency: 'Currency',
    currencyPosition: 'Currency Position',
    before: 'Before amount',
    after: 'After amount',
    systemTime: 'System Time',
    systemTimeDesc: 'Current system date and time information',
    currentSystemTime: 'Current System Time',
    userTimezone: 'User Timezone',
    systemTimezone: 'System Timezone',
    utcTime: 'UTC Time',
    languageSettings: 'Language Settings',
    languageSettingsDesc: 'Configure language and regional preferences',
    timeSettings: 'Time & Date Settings',
    timeSettingsDesc: 'Configure time display and timezone preferences',
    formatSettings: 'Format Settings',
    formatSettingsDesc: 'Configure number and currency display formats',
    english: 'English',
    german: 'German',
    french: 'French',
    languageChanged: 'Language changed to {{language}}',
    settingsSaved: 'Settings saved successfully'
  },
  units: {
    kwh: 'kWh',
    kva: 'kVA',
    kvar: 'kVAR',
    pf: 'PF',
    percent: '%',
    watts: 'W',
    kilowatts: 'kW',
    megawatts: 'MW',
    voltage: 'V',
    ampere: 'A',
    hertz: 'Hz'
  },
  status: {
    online: 'Online',
    offline: 'Offline',
    maintenance: 'Maintenance',
    active: 'Active',
    inactive: 'Inactive',
    connected: 'Connected',
    disconnected: 'Disconnected'
  },
  errors: {
    networkError: 'Network connection error',
    dataLoadError: 'Error loading data',
    saveError: 'Error saving settings',
    invalidInput: 'Invalid input provided',
    unauthorized: 'Unauthorized access',
    notFound: 'Resource not found',
    serverError: 'Internal server error'
  }
};

// German translations
const germanTranslations = {
  common: {
    save: 'Speichern',
    cancel: 'Abbrechen',
    delete: 'Löschen',
    edit: 'Bearbeiten',
    close: 'Schließen',
    loading: 'Lädt...',
    error: 'Fehler',
    success: 'Erfolgreich',
    warning: 'Warnung',
    info: 'Information',
    yes: 'Ja',
    no: 'Nein',
    ok: 'OK',
    apply: 'Anwenden',
    filter: 'Filter',
    export: 'Exportieren',
    import: 'Importieren',
    refresh: 'Aktualisieren',
    search: 'Suchen',
    select: 'Auswählen',
    all: 'Alle',
    none: 'Keine',
    more: 'Mehr',
    less: 'Weniger',
    today: 'Heute',
    yesterday: 'Gestern',
    thisWeek: 'Diese Woche',
    lastWeek: 'Letzte Woche',
    thisMonth: 'Dieser Monat',
    lastMonth: 'Letzter Monat',
    thisYear: 'Dieses Jahr',
    lastYear: 'Letztes Jahr'
  },
  navigation: {
    dashboard: 'Dashboard',
    data: 'Daten',
    analytics: 'Analytik',
    configuration: 'Konfiguration',
    reports: 'Berichte',
    settings: 'Einstellungen & Profil'
  },
  dashboard: {
    title: 'Smart Energy Dashboard',
    subtitle: 'Echtzeitüberwachung und Analytik für Ihren Energieverbrauch',
    currentTime: 'Aktuelle Zeit',
    systemTime: 'Systemzeit',
    localTime: 'Ortszeit',
    utcTime: 'UTC-Zeit',
    energyFlow: 'Energiefluss',
    consumption: 'Verbrauch',
    generation: 'Erzeugung',
    import: 'Import',
    export: 'Export',
    realtime: 'Echtzeit',
    historical: 'Historisch',
    combined: 'Kombiniert',
    totalConsumption: 'Gesamtverbrauch',
    maxDemand: 'Maximaler Bedarf',
    actualDemand: 'Aktueller Bedarf',
    powerFactor: 'Leistungsfaktor',
    efficiency: 'Effizienz'
  },
  data: {
    title: 'Echtzeit-Energiedaten',
    subtitle: 'Überwachen Sie den Energiefluss in Echtzeit mit KI-gestützten Prognosen',
    dataControls: 'Datensteuerung',
    dataControlsDesc: 'Zeitbereich, Datenquellen und Visualisierungsoptionen konfigurieren',
    timeRange: 'Zeitbereich',
    dataSource: 'Datenquelle',
    showDataSeries: 'Datenreihen anzeigen',
    zoomControls: 'Zoom-Steuerung',
    zoom: 'Zoom: {{percent}}%',
    selectedMeter: 'Ausgewähltes Messgerät',
    currentImport: 'Aktueller Import',
    currentExport: 'Aktueller Export',
    netEnergy: 'Nettoenergie',
    consuming: 'Verbrauchend',
    producing: 'Erzeugend',
    energyFlowVisualization: 'Energiefluss-Visualisierung',
    energyFlowDesc: 'Echtzeit-Energie-Import/Export mit KI-Prognosen. Die vertikale Linie trennt historische Daten von Vorhersagen.',
    fromGrid: 'Aus dem Netz (1.8.0)',
    toGrid: 'Ins Netz (2.8.0)',
    historicalData: 'Historische Daten (Gefüllte Bereiche)',
    aiPredictions: 'KI-Prognosen & Indikatoren',
    importForecast: 'Import-Prognose',
    exportForecast: 'Export-Prognose',
    currentTimeDivider: 'Aktuelle Zeit-Trennlinie',
    historicalStats: 'Historische Statistiken',
    aiPredictionsTitle: 'KI-Prognosen',
    systemStatus: 'Systemstatus',
    lastHour: 'Letzte Stunde',
    lastDay: 'Letzter Tag',
    lastWeek: 'Letzte Woche',
    lastMonth: 'Letzter Monat',
    lastYear: 'Letztes Jahr',
    avgImport: 'Ø Import',
    avgExport: 'Ø Export',
    totalImport: 'Gesamt Import',
    totalExport: 'Gesamt Export',
    predictionConfidence: 'Prognose-Vertrauen',
    predictedImport: 'Prognostizierter Import',
    predictedExport: 'Prognostizierter Export',
    dataCollectionActive: 'Datensammlung aktiv',
    aiModelsRunning: 'KI-Modelle laufen',
    meterInMaintenance: '{{count}} Messgerät in Wartung',
    lastUpdated: 'Zuletzt aktualisiert: {{time}}',
    pauseRealtime: 'Echtzeit pausieren',
    startRealtime: 'Echtzeit starten',
    realtimeEnabled: 'Echtzeit-Modus aktiviert',
    realtimeDisabled: 'Echtzeit-Modus deaktiviert',
    exportingData: 'Energiedaten werden exportiert...',
    live: 'Live',
    now: 'JETZT',
    energyImport: 'Energie-Import (1.8.0) - Aus dem Netz',
    energyExport: 'Energie-Export (2.8.0) - Ins Netz (PV)',
    accuracyBasedOnHistorical: '{{percent}}% Genauigkeit basierend auf historischen Mustern',
    nextForecast: 'Nächste {{timeRange}} Prognose-Analyse'
  },
  settings: {
    title: 'Einstellungen & Profil',
    profile: 'Profil',
    security: 'Sicherheit',
    notifications: 'Benachrichtigungen',
    preferences: 'Einstellungen',
    integrations: 'Integrationen',
    privacy: 'Datenschutz',
    language: 'Sprache',
    languageDesc: 'Wählen Sie Ihre bevorzugte Sprache',
    localization: 'Lokalisierung',
    localizationDesc: 'Datum-, Zeit- und Zahlenformate konfigurieren',
    timezone: 'Zeitzone',
    timezoneDesc: 'Stellen Sie Ihre lokale Zeitzone ein',
    dateFormat: 'Datumsformat',
    timeFormat: 'Zeitformat',
    time12h: '12-Stunden-Format',
    time24h: '24-Stunden-Format',
    firstDayOfWeek: 'Erster Wochentag',
    sunday: 'Sonntag',
    monday: 'Montag',
    numberFormat: 'Zahlenformat',
    decimalSeparator: 'Dezimaltrennzeichen',
    thousandsSeparator: 'Tausendertrennzeichen',
    currency: 'Währung',
    currencyPosition: 'Währungsposition',
    before: 'Vor dem Betrag',
    after: 'Nach dem Betrag',
    systemTime: 'Systemzeit',
    systemTimeDesc: 'Aktuelle System-Datum- und Zeitinformationen',
    currentSystemTime: 'Aktuelle Systemzeit',
    userTimezone: 'Benutzer-Zeitzone',
    systemTimezone: 'System-Zeitzone',
    utcTime: 'UTC-Zeit',
    languageSettings: 'Spracheinstellungen',
    languageSettingsDesc: 'Sprach- und regionale Einstellungen konfigurieren',
    timeSettings: 'Zeit- & Datumseinstellungen',
    timeSettingsDesc: 'Zeitanzeige und Zeitzone-Einstellungen konfigurieren',
    formatSettings: 'Format-Einstellungen',
    formatSettingsDesc: 'Zahlen- und Währungsanzeigeformate konfigurieren',
    english: 'Englisch',
    german: 'Deutsch',
    french: 'Französisch',
    languageChanged: 'Sprache geändert zu {{language}}',
    settingsSaved: 'Einstellungen erfolgreich gespeichert'
  },
  units: {
    kwh: 'kWh',
    kva: 'kVA',
    kvar: 'kVAR',
    pf: 'PF',
    percent: '%',
    watts: 'W',
    kilowatts: 'kW',
    megawatts: 'MW',
    voltage: 'V',
    ampere: 'A',
    hertz: 'Hz'
  },
  status: {
    online: 'Online',
    offline: 'Offline',
    maintenance: 'Wartung',
    active: 'Aktiv',
    inactive: 'Inaktiv',
    connected: 'Verbunden',
    disconnected: 'Getrennt'
  },
  errors: {
    networkError: 'Netzwerkverbindungsfehler',
    dataLoadError: 'Fehler beim Laden der Daten',
    saveError: 'Fehler beim Speichern der Einstellungen',
    invalidInput: 'Ungültige Eingabe',
    unauthorized: 'Unbefugter Zugriff',
    notFound: 'Ressource nicht gefunden',
    serverError: 'Interner Serverfehler'
  }
};

// French translations
const frenchTranslations = {
  common: {
    save: 'Enregistrer',
    cancel: 'Annuler',
    delete: 'Supprimer',
    edit: 'Modifier',
    close: 'Fermer',
    loading: 'Chargement...',
    error: 'Erreur',
    success: 'Succès',
    warning: 'Avertissement',
    info: 'Information',
    yes: 'Oui',
    no: 'Non',
    ok: 'OK',
    apply: 'Appliquer',
    filter: 'Filtrer',
    export: 'Exporter',
    import: 'Importer',
    refresh: 'Actualiser',
    search: 'Rechercher',
    select: 'Sélectionner',
    all: 'Tout',
    none: 'Aucun',
    more: 'Plus',
    less: 'Moins',
    today: 'Aujourd\'hui',
    yesterday: 'Hier',
    thisWeek: 'Cette semaine',
    lastWeek: 'Semaine dernière',
    thisMonth: 'Ce mois',
    lastMonth: 'Mois dernier',
    thisYear: 'Cette année',
    lastYear: 'Année dernière'
  },
  navigation: {
    dashboard: 'Tableau de bord',
    data: 'Données',
    analytics: 'Analytique',
    configuration: 'Configuration',
    reports: 'Rapports',
    settings: 'Paramètres & Profil'
  },
  dashboard: {
    title: 'Tableau de bord énergétique intelligent',
    subtitle: 'Surveillance en temps réel et analytique pour votre consommation énergétique',
    currentTime: 'Heure actuelle',
    systemTime: 'Heure système',
    localTime: 'Heure locale',
    utcTime: 'Heure UTC',
    energyFlow: 'Flux énergétique',
    consumption: 'Consommation',
    generation: 'Génération',
    import: 'Import',
    export: 'Export',
    realtime: 'Temps réel',
    historical: 'Historique',
    combined: 'Combiné',
    totalConsumption: 'Consommation totale',
    maxDemand: 'Demande maximale',
    actualDemand: 'Demande actuelle',
    powerFactor: 'Facteur de puissance',
    efficiency: 'Efficacité'
  },
  data: {
    title: 'Données énergétiques en temps réel',
    subtitle: 'Surveillez le flux énergétique en temps réel avec des prédictions alimentées par IA',
    dataControls: 'Contrôles des données',
    dataControlsDesc: 'Configurer la plage de temps, les sources de données et les options de visualisation',
    timeRange: 'Plage de temps',
    dataSource: 'Source de données',
    showDataSeries: 'Afficher les séries de données',
    zoomControls: 'Contrôles de zoom',
    zoom: 'Zoom: {{percent}}%',
    selectedMeter: 'Compteur sélectionné',
    currentImport: 'Import actuel',
    currentExport: 'Export actuel',
    netEnergy: 'Énergie nette',
    consuming: 'Consommation',
    producing: 'Production',
    energyFlowVisualization: 'Visualisation du flux énergétique',
    energyFlowDesc: 'Import/export d\'énergie en temps réel avec prédictions IA. La ligne verticale sépare les données historiques des prévisions.',
    fromGrid: 'Du réseau (1.8.0)',
    toGrid: 'Vers le réseau (2.8.0)',
    historicalData: 'Données historiques (Zones remplies)',
    aiPredictions: 'Prédictions IA & Indicateurs',
    importForecast: 'Prévision d\'import',
    exportForecast: 'Prévision d\'export',
    currentTimeDivider: 'Diviseur de temps actuel',
    historicalStats: 'Statistiques historiques',
    aiPredictionsTitle: 'Prédictions IA',
    systemStatus: 'État du système',
    lastHour: 'Dernière heure',
    lastDay: 'Dernier jour',
    lastWeek: 'Dernière semaine',
    lastMonth: 'Dernier mois',
    lastYear: 'Dernière année',
    avgImport: 'Import moyen',
    avgExport: 'Export moyen',
    totalImport: 'Import total',
    totalExport: 'Export total',
    predictionConfidence: 'Confiance des prédictions',
    predictedImport: 'Import prévu',
    predictedExport: 'Export prévu',
    dataCollectionActive: 'Collecte de données active',
    aiModelsRunning: 'Modèles IA en cours',
    meterInMaintenance: '{{count}} Compteur en maintenance',
    lastUpdated: 'Dernière mise à jour: {{time}}',
    pauseRealtime: 'Suspendre temps réel',
    startRealtime: 'Démarrer temps réel',
    realtimeEnabled: 'Mode temps réel activé',
    realtimeDisabled: 'Mode temps réel désactivé',
    exportingData: 'Exportation des données énergétiques...',
    live: 'En direct',
    now: 'MAINTENANT',
    energyImport: 'Import d\'énergie (1.8.0) - Du réseau',
    energyExport: 'Export d\'énergie (2.8.0) - Vers le réseau (PV)',
    accuracyBasedOnHistorical: '{{percent}}% de précision basée sur les modèles historiques',
    nextForecast: 'Prochaine analyse de prévision {{timeRange}}'
  },
  settings: {
    title: 'Paramètres & Profil',
    profile: 'Profil',
    security: 'Sécurité',
    notifications: 'Notifications',
    preferences: 'Préférences',
    integrations: 'Intégrations',
    privacy: 'Confidentialité',
    language: 'Langue',
    languageDesc: 'Choisissez votre langue préférée',
    localization: 'Localisation',
    localizationDesc: 'Configurer les formats de date, heure et nombres',
    timezone: 'Fuseau horaire',
    timezoneDesc: 'Définir votre fuseau horaire local',
    dateFormat: 'Format de date',
    timeFormat: 'Format de l\'heure',
    time12h: 'Format 12 heures',
    time24h: 'Format 24 heures',
    firstDayOfWeek: 'Premier jour de la semaine',
    sunday: 'Dimanche',
    monday: 'Lundi',
    numberFormat: 'Format des nombres',
    decimalSeparator: 'Séparateur décimal',
    thousandsSeparator: 'Séparateur des milliers',
    currency: 'Devise',
    currencyPosition: 'Position de la devise',
    before: 'Avant le montant',
    after: 'Après le montant',
    systemTime: 'Heure système',
    systemTimeDesc: 'Informations actuelles sur la date et l\'heure du système',
    currentSystemTime: 'Heure système actuelle',
    userTimezone: 'Fuseau horaire utilisateur',
    systemTimezone: 'Fuseau horaire système',
    utcTime: 'Heure UTC',
    languageSettings: 'Paramètres de langue',
    languageSettingsDesc: 'Configurer les préférences linguistiques et régionales',
    timeSettings: 'Paramètres de temps et date',
    timeSettingsDesc: 'Configurer l\'affichage de l\'heure et les préférences de fuseau horaire',
    formatSettings: 'Paramètres de format',
    formatSettingsDesc: 'Configurer les formats d\'affichage des nombres et de la devise',
    english: 'Anglais',
    german: 'Allemand',
    french: 'Français',
    languageChanged: 'Langue changée en {{language}}',
    settingsSaved: 'Paramètres enregistrés avec succès'
  },
  units: {
    kwh: 'kWh',
    kva: 'kVA',
    kvar: 'kVAR',
    pf: 'FP',
    percent: '%',
    watts: 'W',
    kilowatts: 'kW',
    megawatts: 'MW',
    voltage: 'V',
    ampere: 'A',
    hertz: 'Hz'
  },
  status: {
    online: 'En ligne',
    offline: 'Hors ligne',
    maintenance: 'Maintenance',
    active: 'Actif',
    inactive: 'Inactif',
    connected: 'Connecté',
    disconnected: 'Déconnecté'
  },
  errors: {
    networkError: 'Erreur de connexion réseau',
    dataLoadError: 'Erreur de chargement des données',
    saveError: 'Erreur de sauvegarde des paramètres',
    invalidInput: 'Entrée invalide fournie',
    unauthorized: 'Accès non autorisé',
    notFound: 'Ressource non trouvée',
    serverError: 'Erreur interne du serveur'
  }
};