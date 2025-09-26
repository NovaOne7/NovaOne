import { useState } from "react";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "./ui/dropdown-menu";
import { Badge } from "./ui/badge";
import { ChevronDown, Globe, Check } from "lucide-react";
import { useLanguage, Language } from "../contexts/LanguageContext";
import { toast } from "sonner@2.0.3";

const languageFlags = {
  en: "🇺🇸",
  de: "🇩🇪", 
  fr: "🇫🇷"
};

const languageNames = {
  en: "English",
  de: "Deutsch", 
  fr: "Français"
};

const languageNativeName = {
  en: "English",
  de: "German",
  fr: "French"
};

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const handleLanguageChange = (newLanguage: Language) => {
    if (newLanguage !== language) {
      setLanguage(newLanguage);
      toast.success(`Language changed to ${languageNames[newLanguage]}`, {
        duration: 2000,
      });
    }
    setIsOpen(false);
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="sm"
          className="h-9 w-9 p-0 bg-white/90 backdrop-blur-sm border-border/60 hover:bg-white hover:border-primary/30 transition-all duration-200 shadow-sm hover:shadow-md"
        >
          <span className="text-lg transition-transform duration-200 hover:scale-110">
            {languageFlags[language]}
          </span>
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent 
        align="end" 
        className="w-48 bg-white/95 backdrop-blur-sm border-border/60 shadow-lg"
        sideOffset={8}
      >
        <div className="px-3 py-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Globe className="w-3 h-3" />
            <span>{t("settings.language")}</span>
          </div>
        </div>
        
        <DropdownMenuSeparator />
        
        {Object.entries(languageFlags).map(([lang, flag]) => (
          <DropdownMenuItem
            key={lang}
            onClick={() => handleLanguageChange(lang as Language)}
            className="flex items-center gap-3 cursor-pointer py-2.5 px-3 hover:bg-primary/5 transition-colors focus:bg-primary/10"
          >
            <span className="text-lg transition-transform duration-200 hover:scale-110">
              {flag}
            </span>
            <div className="flex-1">
              <div className="font-medium text-sm">
                {languageNames[lang as Language]}
              </div>
              <div className="text-xs text-muted-foreground">
                {languageNativeName[lang as Language]}
              </div>
            </div>
            {language === lang && (
              <Check className="w-4 h-4 text-primary" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}