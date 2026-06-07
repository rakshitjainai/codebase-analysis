const path = require("path");

module.exports = {
  i18n: {
    defaultLocale: "en",
    locales: [
      "en",
      "de",
      "es",
      "fr",
      "hi",
      "ru",
      "vi",
      "ar",
      "ro",
      "uk",
      "pt",
      "pt-BR",
      "el",
    ],
    localeDetection: false,
    localePath: path.resolve("./public/locales"), // Keep this here
  },
};
