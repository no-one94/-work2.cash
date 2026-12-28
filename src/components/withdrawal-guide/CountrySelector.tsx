import React from "react";
import type { CountryWithdrawalGuide } from "../../data/localWithdrawalGuides";
import { useLanguage } from "../../i18n/LanguageContext";

export interface CountrySelectorProps {
  countries: CountryWithdrawalGuide[];
  selectedCountryId: string;
  onSelectCountry: (countryId: string) => void;
}

export const CountrySelector: React.FC<CountrySelectorProps> = ({
  countries,
  selectedCountryId,
  onSelectCountry,
}) => {
  const { lang, t } = useLanguage();

  return (
    <div className="space-y-2">
      {/* Mobile Select Dropdown */}
      <div className="sm:hidden">
        <label htmlFor="withdrawal-country-select" className="sr-only">
          {t("اختر الدولة", "Select Country")}
        </label>
        <select
          id="withdrawal-country-select"
          value={selectedCountryId}
          onChange={(e) => onSelectCountry(e.target.value)}
          className="w-full px-3.5 py-2.5 text-sm font-semibold bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
        >
          {countries.map((country) => (
            <option key={country.id} value={country.id}>
              {country.flag} {lang === "en" ? country.countryNameEn : country.countryName}
            </option>
          ))}
        </select>
      </div>

      {/* Tablet/Desktop Segmented Buttons */}
      <div className="hidden sm:flex flex-wrap items-center gap-2">
        {countries.map((country) => {
          const isSelected = selectedCountryId === country.id;
          return (
            <button
              key={country.id}
              type="button"
              onClick={() => onSelectCountry(country.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSelected
                  ? "bg-teal-700 text-white shadow-xs"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              <span aria-hidden="true">{country.flag}</span>
              <span>{lang === "en" ? country.countryNameEn : country.countryName}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
