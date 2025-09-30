(function redirectByLocale() {
  try {
    const locale = localStorage.getItem("user-locale");
    if (locale && !window.location.pathname.startsWith(`/${locale}/`)) {
      window.location.replace(`/${locale}${window.location.pathname}`);
    }
  } catch {}
})();
