/**
  * A collection of helper functions for extracting locales from routes
  * and converting between explicit-locale and ambiguous-locale routes.
  *
  * This script does not involve any redirect or routing logic itself.
*/

import { routeGroups, routes, routesToGroups, } from "@/routes.js";
import { LOCALES, DEFAULT_LOCALE, } from "@/i18n/config";

/**
 * Extracts the locale from the first segment of a URL pathname.
 *
 * Only explicitly configured locales (LOCALES) are recognized. A locale
 * must occupy the entire first path segment, meaning it must be followed
 * by a slash or the end of the pathname. This prevents false positives
 * for routes such as "/enter" or "/slovenia".
 *
 * Supports BCP 47 locale identifiers (e.g. "en", "en-US", "zh-Hans").
 * Locale matching is case-insensitive, while the returned value preserves
 * the canonical casing defined in LOCALES.
 *
 * Examples:
 *   "/en"           -> "en"
 *   "/en/about"     -> "en"
 *   "/en-US"        -> "en-US"
 *   "/en-us/about"  -> "en-US" (if configured as "en-US")
 *   "/enter"        -> DEFAULT_LOCALE
 *   "/about"        -> DEFAULT_LOCALE
 *
 * Considerations:
 * - LOCALES is the source of truth; syntactically valid BCP 47 identifiers
 *   are not automatically accepted unless explicitly configured.
 * - normalizeRoute() removes trailing slashes but preserves the root "/".
 * - This function expects a pathname, not a full URL or query string.
 * - DEFAULT_LOCALE is returned when no configured locale matches.
 *
 * @param {string} route URL pathname to inspect.
 * @returns {string} The matching configured locale or DEFAULT_LOCALE.
 */
export function extractLocaleFromRoute(route) {
  const normalized = normalizeRoute(route);
  const match = normalized.match(/^\/([^/]+)(?:\/|$)/);
  if (!match) return DEFAULT_LOCALE;
  return (
    LOCALES.find(locale => locale.toLowerCase() === match[1].toLowerCase()) ?? DEFAULT_LOCALE
  );
}

/**
  Returns the explicit route for a given route group and locale.

  Input a route group key (e.g. "index", "about") and a locale.
  Returns the explicit route for that locale and route group.
  End up with something like "/en/about"
*/
export function getExplicitRoute(routeGroupName, locale) {
  const routeGroup = routeGroups[routeGroupName];

  if (!routeGroup) return null;  // no match found

  for (const [route, val] of Object.entries(routeGroup)) {
    if (val.type === "explicit" && val.locale === locale) return route;
  }

  return null; // no match found
}

/**
 * Normalizes Astro pathnames for route matching.
 *
 * Removes the ".html" suffix produced by Astro when using
 * build.format = "file".
 *
 * Treats "/index.html" as the root pathname ("/").
 * Does not otherwise modify trailing slashes.
 */
export function normalizeRoute(pathname) {
  if (pathname === "/index.html") return "/";
  return pathname.replace(/\.html$/, "");
}

/**
   Maps routes to their parent group 
*/
export function routeToGroupName(route) {
  const normalized = normalizeRoute(route);
  return (normalized in routesToGroups) ? routesToGroups[normalized] : undefined;
}

/**
  Returns the canonical routes for a given given ambiguous-locale route.
  E.g. input "/" and get back `{ "en": "/en", "sl": "/sl" }`
*/
export function explicitRoutesForAmbiguousRoute(ambiguousRoute) {
  const normalized = normalizeRoute(ambiguousRoute)
  if (normalized in routes) {
    return ("canonical" in routes[normalized]) ? routes[normalized].canonical : undefined;
  }
  return undefined;
}
