// The site's colourways. The knob on the 3D keyboard (and the navbar button)
// steps through them. `main` carries white text; `pop` and `hot` carry ink text.
export const INK = "#0f0b29";

export const colorways = [
  { name: "Cobalt", main: "#2a35ff", pop: "#ffa6dc", hot: "#ff5a36" },
  { name: "Raspberry", main: "#b8104f", pop: "#ffc7a1", hot: "#ffd02e" },
  { name: "Forest", main: "#0a5c3e", pop: "#c8f07a", hot: "#ff7a45" },
];

export const cssVars = (c) => ({ "--main": c.main, "--pop": c.pop, "--hot": c.hot });
