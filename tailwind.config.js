/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f0b29",
        main: "var(--main)",
        pop: "var(--pop)",
        hot: "var(--hot)",
      },
      fontFamily: {
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        hero: ["clamp(2.7rem, 6.6vw, 6.2rem)", { lineHeight: "0.94", letterSpacing: "-0.035em" }],
        section: ["clamp(2.5rem, 6.2vw, 5.5rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
        project: ["clamp(2.75rem, 5vw, 4.5rem)", { lineHeight: "1", letterSpacing: "-0.03em" }],
      },
      maxWidth: { wide: "1320px" },
      minHeight: { 11: "2.75rem" },
      boxShadow: {
        nav: "0 10px 30px rgb(15 11 41 / 0.18)",
        lift: "0 30px 50px rgb(15 11 41 / 0.28)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
