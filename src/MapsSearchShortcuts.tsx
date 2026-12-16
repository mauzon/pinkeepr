import { useEffect, useId, useRef, useState } from "react";
import { useGrokTheme } from "./ui";
import type { Locale, Messages } from "./i18n";
import siteConfig from "./site-config.json";
import { buildFilteredMapsSearchUrl } from "./maps-search-url";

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
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onDocPointer = (ev: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(ev.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDocPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDocPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!filtersData || shortcuts.length === 0) return null;

  const labelFor = (s: ShortcutRow) =>
    locale === "en" ? s.label_en || s.label_ru : s.label_ru || s.label_en;

  const controlStyle = {
    border: `1px solid ${theme.border.default}`,
    background: theme.bg.elevated,
    color: theme.text.primary,
  };

  return (
    <nav
      className="top-nav-maps-shortcuts"
      data-testid="maps-search-shortcuts"
      aria-label={t.nav.mapsSearchShortcuts}
    >
      <div
        ref={rootRef}
        className="field top-nav-maps-shortcuts-field maps-shortcuts-dropdown"
      >
        <button
          type="button"
          className="maps-shortcuts-trigger field-control"
          aria-expanded={open}
          aria-haspopup="menu"
          aria-controls={menuId}
          data-testid="maps-search-shortcuts-select"
          style={controlStyle}
          onClick={() => setOpen((v) => !v)}
        >
          {t.nav.mapsSearchShortcutsMenu}
        </button>
        {open ? (
          <ul
            id={menuId}
            className="maps-shortcuts-menu"
            role="menu"
            style={{
              border: `1px solid ${theme.border.default}`,
              background: theme.bg.elevated,
              color: theme.text.primary,
            }}
          >
            {shortcuts.map((s) => (
              <li key={s.id} role="none">
                <a
                  role="menuitem"
                  href={buildFilteredMapsSearchUrl(s.query, filtersData)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="maps-shortcuts-menu-link"
                  data-testid={`maps-shortcut-option-${s.id}`}
                  onClick={() => setOpen(false)}
                >
                  {labelFor(s)}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </nav>
  );
}