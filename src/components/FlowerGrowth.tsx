import type { CSSProperties } from "react";

const flowers = [
  { x: 70, height: 145, petal: "#d3aa78", center: "#8e7753" },
  { x: 139, height: 190, petal: "#d6c38c", center: "#82784e" },
  { x: 220, height: 165, petal: "#c89786", center: "#8e6e5f" },
  { x: 303, height: 218, petal: "#c9b9cf", center: "#786b7b" },
];

export function FlowerGrowth({ reduced }: { reduced: boolean }) {
  return (
    <div className={`flower-growth${reduced ? " flower-growth--reduced" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 380 280" fill="none">
        {flowers.map((flower, index) => (
          <g key={flower.x} transform={`translate(${flower.x} 270)`}>
            <g
              className="flower-growth__stem"
              style={{ "--flower-delay": `${index * 180}ms` } as CSSProperties}
            >
              <path
                className="flower-growth__stem-line"
                d={`M0 0C${index % 2 === 0 ? -8 : 9} -48 ${index % 2 === 0 ? 8 : -8} -105 0 -${flower.height}`}
              />
              <path
                className="flower-growth__leaf"
                d="M-1-48C-17-67-36-63-31-51c5 11 19 13 30 9Z"
              />
              <path
                className="flower-growth__leaf flower-growth__leaf--right"
                d="M1-77C18-96 35-91 30-79c-5 11-18 13-29 9Z"
              />
              <g transform={`translate(0 -${flower.height})`}>
                <g className="flower-growth__bloom" style={{ fill: flower.petal } as CSSProperties}>
                  <ellipse cx="0" cy="-10" rx="6" ry="12" />
                  <ellipse cx="0" cy="-10" rx="6" ry="12" transform="rotate(60)" />
                  <ellipse cx="0" cy="-10" rx="6" ry="12" transform="rotate(120)" />
                  <ellipse cx="0" cy="-10" rx="6" ry="12" transform="rotate(180)" />
                  <ellipse cx="0" cy="-10" rx="6" ry="12" transform="rotate(240)" />
                  <ellipse cx="0" cy="-10" rx="6" ry="12" transform="rotate(300)" />
                  <circle r="5" style={{ fill: flower.center }} />
                </g>
              </g>
            </g>
          </g>
        ))}
        <path className="flower-growth__ground" d="M20 270h340" />
      </svg>
    </div>
  );
}
