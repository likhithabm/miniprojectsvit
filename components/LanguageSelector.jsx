import React, { useState } from 'react';
import { Globe, User } from 'lucide-react';

export default function LanguageSelector() {
  const [language, setLanguage] = useState('English');

  const languages = ['English', 'हिंदी'];

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <Globe className="w-4 h-4 text-slate-400" />
        <h3 className="text-slate-400 text-xs font-medium">Language / भाषा</h3>
      </div>
      <div className="flex gap-2">
        {languages.map((lang) => (
          <button
            key={lang}
            onClick={() => setLanguage(lang)}
            className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              language === lang
                ? 'bg-blue-600 text-white'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            <div className="flex items-center justify-center gap-1">
              <User className="w-3 h-3" />
              {lang}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

