const { i18n } = require("./next-i18next.config");
const withTM = require("next-transpile-modules")(["pdfjs-dist"]);

const securityHeaders = [
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'",
  },
];

module.exports = {
  reactStrictMode: true,
  i18n: {
    defaultLocale: i18n.defaultLocale, // Keep the properties you need
    locales: i18n.locales,
    localeDetection: i18n.localeDetection,
  },
  images: {
    domains: ["ik.imagekit.io", "www.notion.so"],
  },
  // Commented out for now, as it breaks lti apps
  // async headers() {
  //   return [
  //     {
  //       // Apply these headers to all routes in your application.
  //       source: "/(.*)",
  //       headers: securityHeaders,
  //     },
  //   ];
  // },
};
