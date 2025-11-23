import { routeGroups, routes } from "@/routes.js";
import { LOCALES, DEFAULT_LOCALE, } from "@/i18n/config"

export function extractLocaleFromRoute(route) {
  if (route.length >= 3) {
    const maybeLocale = route.substring(1, 3);
    if (LOCALES.includes(maybeLocale)) {
      return maybeLocale;
    }
  }
  return DEFAULT_LOCALE;
}

/**
  Input a route group key (e.g. "home", "about") and a locale.
  Returns the explicit route for that locale and route group.
  End up with something like "/en/about"
*/
export function getExplicitRoute(routeGroupName, locale) {
  const routeGroup = routeGroups[routeGroupName];
  for (const [route, val] of Object.entries(routeGroup)) {
    if (val.type === "explicit" && route.substring(1, 3) === locale) {
      return route;
    }
  }
  return "#"; // no match found
}
