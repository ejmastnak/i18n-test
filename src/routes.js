const routeGroups = {
  home: {
    "/": { type: "ambiguous", canonical: { "en": "/en", "sl": "/sl" } },
    "/en": { type: "explicit", },
    "/sl": { type: "explicit", },
  },
  about: {
    "/about": { type: "implicit", canonical: "/en/about"  },
    "/en/about": { type: "explicit", },
    "/o-nas": { type: 'implicit', canonical: "/sl/o-nas", },
    "/sl/o-nas": { type: 'explicit', },
  },
}

// Maps routes directly to their route object
// E.g. maps "/sl": { type: "explicit", },
const routes = Object.assign({}, ...Object.values(routeGroups));

// E.g. routes to their parent route group name
// E.g. mapes "/sl": "home"
const routesToGroups = Object.fromEntries(
  Object.entries(routeGroups).flatMap(([groupName, groupRoutes]) =>
    Object.keys(groupRoutes).map((route) => [route, groupName])
  )
);

export { routeGroups, routes, routesToGroups };
