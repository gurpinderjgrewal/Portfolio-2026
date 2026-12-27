import { results } from "@/content/portfolio";
import { accentStyle } from "@/lib/accent";

/** Below this width the number is centred, because the bar is barely wider than the text. */
const SHORT_BAR = 30;

export function Results() {
  return (
    <section id="results">
      <h2 className="g" style={accentStyle("lav")}>
        What changed because of my work
      </h2>
      <div className="res">
        {results.map((result) => (
          <div key={result.headline} style={accentStyle(result.accent)}>
            <div className="mono big g">{result.headline}</div>
            <p>{result.text}</p>
            {result.bars.map((bar) => (
              <div className="bar" key={bar.label}>
                <span>{bar.label}</span>
                <i
                  className={[bar.label === "after" && "n", bar.width < SHORT_BAR && "short"]
                    .filter(Boolean)
                    .join(" ")}
                  style={{ width: `${bar.width}%` }}
                >
                  {bar.value}
                </i>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
