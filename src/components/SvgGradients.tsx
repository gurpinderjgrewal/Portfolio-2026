const GRADIENTS: Record<string, string[]> = {
  lav: ["#a585f8", "#d3a6ec"],
  lime: ["#b9ff8f", "#efe59c"],
  sky: ["#8fb5fb", "#c9efff"],
  sun: ["#fde29b", "#f7bd86"],
  pink: ["#f7ad97", "#f08be4"],
  star: ["#cdf3a5", "#fde29b", "#f7bd86"],
};

/** Shared gradients. Any drawing on the page can use them with `url(#lav)` and so on. */
export function SvgGradients() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        {Object.entries(GRADIENTS).map(([id, stops]) => (
          <linearGradient id={id} key={id}>
            {stops.map((color, i) => (
              <stop key={color} offset={i / (stops.length - 1)} stopColor={color} />
            ))}
          </linearGradient>
        ))}
      </defs>
    </svg>
  );
}
