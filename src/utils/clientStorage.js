import { CLIENTS } from '../data/clients';

const STORAGE_KEY = 'jervix_custom_demos_v1';

/**
 * Returns built-in repository demos merged with any custom drafts saved in localStorage.
 */
export function getAllClients() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return CLIENTS;
    const custom = JSON.parse(raw);
    if (!Array.isArray(custom)) return CLIENTS;
    const builtInSlugs = new Set(CLIENTS.map((c) => c.slug));
    const filteredCustom = custom.filter((c) => c?.slug && !builtInSlugs.has(c.slug));
    return [...CLIENTS, ...filteredCustom];
  } catch {
    return CLIENTS;
  }
}

export function saveCustomClient(newClient) {
  const existing = getAllClients().filter((c) => c.isCustom);
  const updated = [newClient, ...existing.filter((c) => c.slug !== newClient.slug)];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function removeCustomClient(slug) {
  const existing = getAllClients().filter((c) => c.isCustom && c.slug !== slug);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
}
