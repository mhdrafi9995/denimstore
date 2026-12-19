/**
 * Tailwind CSS Theme Configuration
 * Maps Tailwind font & color utilities directly to our separated CSS design tokens.
 */
if (typeof tailwind !== "undefined") {
  tailwind.config = {
    theme: {
      extend: {
        fontFamily: {
          serif: ['"Playfair Display"', "Georgia", "serif"],
          display: ['"Montserrat"', '"Inter"', "sans-serif"],
          sans: ['"Inter"', "system-ui", "sans-serif"],
        },
        colors: {
          brand: {
            dark: "#111111",
            terracotta: "#c8521a",
            "terracotta-hover": "#b24614",
            whatsapp: "#189a48",
            star: "#f5b52e",
          },
        },
      },
    },
  };
}
