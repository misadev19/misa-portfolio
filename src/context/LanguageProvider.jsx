import { useEffect, useState } from "react";
import { LanguageContext } from "./LanguageContext";

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const browserLanguage = navigator.language.toLowerCase();
    return browserLanguage.startsWith("ja") ? "jp" : "en";
  });

  useEffect(() => {
    document.documentElement.lang = language === "jp" ? "ja" : "en";
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        changeLanguage: setLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
