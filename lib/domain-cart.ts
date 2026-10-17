"use client";

/**
 * Browser-side domain cart for the registration flow.
 *
 * The cart lives in sessionStorage only — nothing is persisted server-side
 * until checkout submits the registration. It is exposed as an external store
 * via `useSyncExternalStore` so server rendering and hydration always see the
 * same (empty) snapshot, and components subscribe to changes after that.
 */

export type DomainCartItem = {
  domain: string;
  /** Catalogue TLD including the dot, e.g. `.com`. */
  tld: string;
  years: number;
};

const STORAGE_KEY = "loxamail.domain-cart.v1";
const EMPTY: DomainCartItem[] = [];

/** Cached store value; null means "not loaded from storage yet". */
let cachedCart: DomainCartItem[] | null = null;
const listeners = new Set<() => void>();

function isCartItem(value: unknown): value is DomainCartItem {
  if (!value || typeof value !== "object") {
    return false;
  }

  const item = value as Record<string, unknown>;

  return (
    typeof item.domain === "string" &&
    typeof item.tld === "string" &&
    typeof item.years === "number" &&
    Number.isInteger(item.years) &&
    item.years > 0 &&
    item.domain.endsWith(item.tld)
  );
}

function loadFromStorage(): DomainCartItem[] {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return EMPTY;
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return EMPTY;
    }

    const items = parsed.filter(isCartItem);
    return items.length > 0 ? items : EMPTY;
  } catch {
    // Storage can be unavailable (private mode, quota) or hold garbage —
    // the cart then starts empty instead of breaking the page.
    return EMPTY;
  }
}

function persist(items: DomainCartItem[]): void {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Best effort: the in-memory store still works for this page view.
  }
}

function commit(items: DomainCartItem[]): DomainCartItem[] {
  const next = items.length > 0 ? items : EMPTY;
  cachedCart = next;

  if (typeof window !== "undefined") {
    persist(next);
  }

  for (const listener of Array.from(listeners)) {
    listener();
  }

  return next;
}

/** Current cart. `getSnapshot` for `useSyncExternalStore` — must return a stable reference. */
export function getCart(): DomainCartItem[] {
  if (cachedCart) {
    return cachedCart;
  }

  cachedCart = typeof window === "undefined" ? EMPTY : loadFromStorage();
  return cachedCart;
}

/** `getServerSnapshot` for `useSyncExternalStore`: the cart is always empty during SSR/hydration. */
export function getServerCart(): DomainCartItem[] {
  return EMPTY;
}

/** Subscription for `useSyncExternalStore`; updates arrive through `commit`. */
export function subscribeToCart(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function replaceCart(items: DomainCartItem[]): DomainCartItem[] {
  return commit(items);
}

export function addToCart(item: DomainCartItem): DomainCartItem[] {
  const cart = getCart();

  if (cart.some((entry) => entry.domain === item.domain)) {
    return cart;
  }

  return commit([...cart, item]);
}

export function removeFromCart(domain: string): DomainCartItem[] {
  const cart = getCart();
  const next = cart.filter((entry) => entry.domain !== domain);

  return next.length === cart.length ? cart : commit(next);
}

export function setCartYears(domain: string, years: number): DomainCartItem[] {
  const cart = getCart();
  const next = cart.map((entry) =>
    entry.domain === domain ? { ...entry, years } : entry,
  );

  return commit(next);
}

export function clearCart(): void {
  commit(EMPTY);
}
