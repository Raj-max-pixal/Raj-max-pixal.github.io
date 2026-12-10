"use client";

import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { GALLERY_FILTERS, type GalleryCategory } from "@/data/projectGallery";

interface Props {
  filter: "all" | GalleryCategory;
  onFilter: (f: "all" | GalleryCategory) => void;
  query: string;
  onQuery: (q: string) => void;
  counts: Record<string, number>;
  shown: number;
  total: number;
}

export function ProjectFilters({ filter, onFilter, query, onQuery, counts, shown, total }: Props) {
  return (
    <div className="pg-filters-wrap">
      <div className="pg-filters glass">
        <div className="pg-filter-pills" role="group" aria-label="Filter projects by category">
          {GALLERY_FILTERS.map(f => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => onFilter(f.id)}
                aria-pressed={active}
                className={`pg-pill ${active ? "is-active" : ""}`}
              >
                {active && (
                  <motion.span layoutId="pg-pill-active" className="pg-pill-bg" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <span className="pg-pill-label">{f.label}</span>
                <span className="pg-pill-count">{counts[f.id] ?? 0}</span>
              </button>
            );
          })}
        </div>

        <div className="pg-filter-side">
          <label className="pg-search">
            <Search size={14} aria-hidden="true" />
            <span className="sr-only">Search projects by name</span>
            <input
              type="search"
              value={query}
              onChange={e => onQuery(e.target.value)}
              placeholder="Search projects…"
              autoComplete="off"
            />
            {query && (
              <button type="button" className="pg-search-clear" onClick={() => onQuery("")} aria-label="Clear search">
                <X size={13} />
              </button>
            )}
          </label>
          <p className="pg-result-count" aria-live="polite">
            Showing <strong>{String(shown).padStart(2, "0")}</strong> of {String(total).padStart(2, "0")}
          </p>
        </div>
      </div>
    </div>
  );
}
