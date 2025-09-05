'use client';

import { TSearchFilters, SavedSearch } from './schema';

const SAVED_SEARCHES_KEY = 'cardsearch-saved-searches';
const MAX_SAVED_SEARCHES = 10;

export function getSavedSearches(): SavedSearch[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const saved = localStorage.getItem(SAVED_SEARCHES_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error('Error loading saved searches:', error);
    return [];
  }
}

export function saveSearch(name: string, params: TSearchFilters): SavedSearch {
  const search: SavedSearch = {
    id: crypto.randomUUID(),
    name,
    params,
    createdAt: new Date().toISOString(),
  };

  const existing = getSavedSearches();
  const updated = [search, ...existing.slice(0, MAX_SAVED_SEARCHES - 1)];

  try {
    localStorage.setItem(SAVED_SEARCHES_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error saving search:', error);
  }

  return search;
}

export function deleteSavedSearch(id: string): void {
  const existing = getSavedSearches();
  const updated = existing.filter(search => search.id !== id);

  try {
    localStorage.setItem(SAVED_SEARCHES_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error deleting saved search:', error);
  }
}

export function getRecentSearches(): string[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const recent = localStorage.getItem('cardsearch-recent-searches');
    return recent ? JSON.parse(recent) : [];
  } catch (error) {
    console.error('Error loading recent searches:', error);
    return [];
  }
}

export function addRecentSearch(query: string): void {
  if (!query.trim()) return;

  const existing = getRecentSearches();
  const updated = [query.trim(), ...existing.filter(q => q !== query.trim())].slice(0, 5);

  try {
    localStorage.setItem('cardsearch-recent-searches', JSON.stringify(updated));
  } catch (error) {
    console.error('Error saving recent search:', error);
  }
}

export function deleteRecentSearch(query: string): void {
  const existing = getRecentSearches();
  const updated = existing.filter(q => q !== query);

  try {
    localStorage.setItem('cardsearch-recent-searches', JSON.stringify(updated));
  } catch (error) {
    console.error('Error deleting recent search:', error);
  }
}

