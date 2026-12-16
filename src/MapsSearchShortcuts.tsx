import { useState } from "react";
import { useGrokTheme } from "./ui";
import type { Locale, Messages } from "./i18n";
import siteConfig from "./site-config.json";
import { buildFilteredMapsSearchUrl } from "./maps-search-url";
import { openExternalUrl } from "./open-external-url";

type ShortcutRow = {
  id: string;
  query: string;
  label_en: string;
  label_ru: string;
};

type ShortcutsConfig = {
  searchFilters?: { data?: string };
  shortcuts?: ShortcutRow[];
};

export function MapsSearchShortcuts({ t, locale }: { t: Messages; locale: Locale }) {
  const theme = useGrokTheme();
  const cfg = siteConfig as { mapsSearchShortcuts?: ShortcutsConfig };
  const block = cfg.mapsSearchShortcuts;
  const filtersData = block?.searchFilters?.data?.trim();
  const shortcuts = block?.shortcuts?.filter((s) => s?.query?.trim() && s?.id) ?? [];
  const [value, setValue] = useState("");
  if (!filtersData || shortcuts.length === 0) return null;

  const labelFor = (s: ShortcutRow) =>
    locale === "en" ? s.label_en || s.label_ru : s.label_ru || s.label_en;

  const onChange = (el: HTMLSelectElement) => {
    const id = el.value;
    if (!id) {
      setValue("");
      return;
    }
    const row = shortcuts.find((s) => s.id === id);
    if (row) {
      const href = buildFilteredMapsSearchUrl(row.query, filtersData);
      openExternalUrl(href);
    }
    el.selectedIndex = 0;
    setValue("");
  };

  return (
    <nav
      className="top-nav-maps-shortcuts"
      data-testid="maps-search-shortcuts"
      aria-label={t.nav.mapsSearchShortcuts}
    >
      <label className="field top-nav-maps-shortcuts-field">
        <span className="sr-only">{t.nav.mapsSearchShortcutsMenu}</span>
        <select
          className="maps-shortcuts-select"
          value={value}
          onChange={(e) => onChange(e.currentTarget)}
          aria-label={t.nav.mapsSearchShortcutsMenu}
          data-testid="maps-search-shortcuts-select"
          style={{
            border: `1px solid ${theme.border.default}`,
            background: theme.bg.elevated,
            color: theme.text.primary,
          }}
        >
          <option value="">{t.nav.mapsSearchShortcutsMenu}</option>
          {shortcuts.map((s) => (
            <option key={s.id} value={s.id} data-testid={`maps-shortcut-option-${s.id}`}>
              {labelFor(s)}
            </option>
          ))}
        </select>
      </label>
    </nav>
  );
}