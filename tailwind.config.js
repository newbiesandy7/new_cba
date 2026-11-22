/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./components/*.html",
    "./js/*.js"
  ],
  theme: {
    extend: {
      colors: {
        "on-background": "#1a1c1c",
        "surface-container-high": "#e8e8e8",
        "on-surface": "#1a1c1c",
        "inverse-primary": "#ffb68c",
        "surface-container-highest": "#e2e2e2",
        "on-tertiary-fixed": "#201c00",
        "primary": "#6c2f00",
        "secondary-container": "#fbdcce",
        "inverse-on-surface": "#f1f1f1",
        "on-secondary-fixed-variant": "#574238",
        "primary-fixed-dim": "#ffb68c",
        "espresso-black": "#1A1A1A",
        "on-primary-fixed-variant": "#753401",
        "on-primary-fixed": "#321200",
        "on-surface-variant": "#54433a",
        "crema-white": "#FFFCF7",
        "primary-container": "#8b4513",
        "surface": "#f9f9f9",
        "on-error-container": "#93000a",
        "outline-variant": "#dac2b6",
        "on-error": "#ffffff",
        "surface-bright": "#f9f9f9",
        "on-secondary": "#ffffff",
        "on-primary-container": "#ffc29f",
        "surface-dim": "#dadada",
        "roasted-bean": "#4E342E",
        "latte-gold": "#C6A664",
        "secondary": "#705a4f",
        "surface-container-low": "#f3f3f3",
        "on-tertiary-fixed-variant": "#4e471d",
        "on-tertiary": "#ffffff",
        "tertiary-container": "#b6ac78",
        "tertiary": "#675f32",
        "inverse-surface": "#2f3131",
        "tertiary-fixed-dim": "#d2c791",
        "background": "#f9f9f9",
        "surface-tint": "#934b19",
        "surface-variant": "#e2e2e2",
        "on-secondary-fixed": "#281810",
        "on-secondary-container": "#766055",
        "on-primary": "#ffffff",
        "primary-fixed": "#ffdbc9",
        "surface-container-lowest": "#ffffff",
        "tertiary-fixed": "#efe3ab",
        "surface-container": "#eeeeee",
        "error": "#ba1a1a",
        "on-tertiary-container": "#474016",
        "outline": "#877369",
        "error-container": "#ffdad6",
        "secondary-fixed-dim": "#dec1b3"
      },
      spacing: {
        "margin-desktop": "64px",
        "section-gap": "80px",
        "content-gap": "32px",
        "margin-mobile": "20px"
      },
      fontFamily: {
        "headline-md": ["Cormorant Garamond", "serif"],
        "headline-lg": ["Cormorant Garamond", "serif"],
        "headline-display": ["Cormorant Garamond", "serif"],
        "body-lg": ["Poppins", "sans-serif"],
        "body-md": ["Poppins", "sans-serif"],
        "label-caps": ["Poppins", "sans-serif"],
        "label-code": ["Poppins", "sans-serif"]
      }
    }
  },
  plugins: []
};
