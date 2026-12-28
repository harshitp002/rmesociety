import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}", "./content/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-caveat)", "cursive"],
        title: ["var(--font-nunito)", "sans-serif"],
      },
      colors: {
        "golden-yellow": "#ffc107",
        lavender: "#e9e9e9",
        "white-smoke": "#edeeef",
        "white-smoke-1": "#f1f0ee",
        "white-smoke-2": "#efefef",
        "old-lace": "#fdf8ea",
        white: "#ffffff",
        "dark-gray": "#122f2a",
        teal: "#00715d",
        "burnt-orange": "#ff5528",
        charcoal: "#6b5103",
        "dim-gray": "#696969",
        "dim-gray-1": "#667471",
        "light-slate-gray": "#828a8d",
        "dark-gray-1": "#949d9c",
        black: "#000000",
        "ink-dark": "#16171a",
        "royal-blue": "#0055d4",
        "dark-gray-2": "#949d9c",
        "light-gray": "#d6d1d1",
        gainsboro: "#d8dde1",
        "gainsboro-1": "#dedede",
        forest: "#122f2a",
        leaf: "#00715d",
        marigold: "#ffc107",
        cream: "#fdf8ea",
      },
    },
  },
  plugins: [],
};

export default config;
