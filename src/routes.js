const routeGroups = {
  index: {
    "/": { type: "ambiguous", canonical: { "en": "/en", "sl": "/sl" } },
    "/en": { type: "explicit", locale: "en", },
    "/sl": { type: "explicit", locale: "sl", },
  },
  about: {
    "/about": { type: "implicit", locale: "en", canonical: "/en/about"  },
    "/en/about": { type: "explicit", locale: "en", },
    "/o-nas": { type: 'implicit', locale: "sl", canonical: "/sl/o-nas", },
    "/sl/o-nas": { type: 'explicit', locale: "sl", },
  },
  qr: {
    "/qr": { type: "ambiguous", canonical: { "en": "/en/qr", "sl": "/sl/qr" } },
    "/en/qr": { type: "explicit", locale: "en", },
    "/sl/qr": { type: "explicit", locale: "sl", },
  },
  404: {
    "/404": { type: "ambiguous", canonical: { "en": "/en/404", "sl": "/sl/404" }, excludeFromSitemap: true, },
    "/en/404": { type: "explicit", locale: "en", excludeFromSitemap: true, },
    "/sl/404": { type: "explicit", locale: "sl", excludeFromSitemap: true, },
  },
}

// Maps routes directly to their route object
// E.g. maps "/sl": { type: "explicit", },
const routes = Object.assign({}, ...Object.values(routeGroups));

// E.g. routes to their parent route group name
// E.g. maps "/sl": "index"
const routesToGroups = Object.fromEntries(
  Object.entries(routeGroups).flatMap(([groupName, groupRoutes]) =>
    Object.keys(groupRoutes).map((route) => [route, groupName])
  )
);

export { routeGroups, routes, routesToGroups };
