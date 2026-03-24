// ─────────────────────────────────────────
//  useFilter — Custom hook for category-based filtering
//  Works with services, gallery items, or any array
//  with a { category } field.
// ─────────────────────────────────────────

import { useState, useMemo, useCallback } from "react";

/**
 * useFilter
 *
 * @param {Array}  items          - Full array of items to filter (must have a `category` field)
 * @param {string} defaultCategory - Initial active category (default: "all")
 * @returns {{
 *   activeCategory : string,
 *   filteredItems  : Array,
 *   setCategory    : (id: string) => void,
 *   resetFilter    : () => void,
 *   counts         : Record<string, number>,
 *   isEmpty        : boolean,
 * }}
 */
export function useFilter(items = [], defaultCategory = "all") {
  const [activeCategory, setActiveCategory] = useState(defaultCategory);

  // ── Set a new category ─────────────────
  const setCategory = useCallback((id) => {
    setActiveCategory(id);
  }, []);

  // ── Reset back to "all" ────────────────
  const resetFilter = useCallback(() => {
    setActiveCategory("all");
  }, []);

  // ── Filtered items (memoised) ──────────
  const filteredItems = useMemo(() => {
    if (!activeCategory || activeCategory === "all") return items;
    return items.filter(
      (item) =>
        item.category?.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [items, activeCategory]);

  // ── Count per category (memoised) ──────
  //    Useful for showing badge numbers on filter tabs
  const counts = useMemo(() => {
    const map = { all: items.length };
    items.forEach((item) => {
      if (item.category) {
        map[item.category] = (map[item.category] || 0) + 1;
      }
    });
    return map;
  }, [items]);

  // ── Is the filtered list empty? ────────
  const isEmpty = filteredItems.length === 0;

  return {
    activeCategory,
    filteredItems,
    setCategory,
    resetFilter,
    counts,
    isEmpty,
  };
}

// ─────────────────────────────────────────
//  useSearchFilter
//  Extends useFilter with a text search on
//  `title` and `description` fields.
// ─────────────────────────────────────────

/**
 * useSearchFilter
 *
 * @param {Array}  items          - Full array of items
 * @param {string} defaultCategory - Initial active category
 * @returns {{
 *   activeCategory : string,
 *   searchQuery    : string,
 *   filteredItems  : Array,
 *   setCategory    : (id: string) => void,
 *   setSearchQuery : (q: string) => void,
 *   resetFilter    : () => void,
 *   counts         : Record<string, number>,
 *   isEmpty        : boolean,
 *   totalResults   : number,
 * }}
 */
export function useSearchFilter(items = [], defaultCategory = "all") {
  const [activeCategory, setActiveCategory] = useState(defaultCategory);
  const [searchQuery, setSearchQuery] = useState("");

  const setCategory = useCallback((id) => {
    setActiveCategory(id);
  }, []);

  const resetFilter = useCallback(() => {
    setActiveCategory("all");
    setSearchQuery("");
  }, []);

  // ── Apply category filter first, then text search ──
  const filteredItems = useMemo(() => {
    let result = items;

    // Step 1: category
    if (activeCategory && activeCategory !== "all") {
      result = result.filter(
        (item) =>
          item.category?.toLowerCase() === activeCategory.toLowerCase()
      );
    }

    // Step 2: text search across title + description
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (item) =>
          item.title?.toLowerCase().includes(q) ||
          item.description?.toLowerCase().includes(q) ||
          item.tag?.toLowerCase().includes(q)
      );
    }

    return result;
  }, [items, activeCategory, searchQuery]);

  const counts = useMemo(() => {
    const map = { all: items.length };
    items.forEach((item) => {
      if (item.category) {
        map[item.category] = (map[item.category] || 0) + 1;
      }
    });
    return map;
  }, [items]);

  const isEmpty = filteredItems.length === 0;
  const totalResults = filteredItems.length;

  return {
    activeCategory,
    searchQuery,
    filteredItems,
    setCategory,
    setSearchQuery,
    resetFilter,
    counts,
    isEmpty,
    totalResults,
  };
}

export default useFilter;
