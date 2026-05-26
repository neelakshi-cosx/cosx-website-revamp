"use client";

import NeuralMesh from "./NeuralMesh";

export default function HeroViz() {
  return (
    <div className="opacity-0 [animation:rise_1s_var(--ease-expo)_.4s_forwards]">
      <svg
        className="viz"
        viewBox="0 0 660 510"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="coreG" cx="38%" cy="32%" r="80%">
            <stop offset="0%" stopColor="#8b85ff" />
            <stop offset="52%" stopColor="#5b5cf6" />
            <stop offset="100%" stopColor="#3730b8" />
          </radialGradient>
          <filter id="coreGlow" x="-70%" y="-70%" width="240%" height="240%">
            <feGaussianBlur stdDeviation="11" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="soft" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <filter id="purpleTint" colorInterpolationFilters="sRGB">
            <feFlood floodColor="#5b5cf6" result="color"/>
            <feComposite in="color" in2="SourceGraphic" operator="in"/>
          </filter>
        </defs>

        {/* Connectors: brain → each function */}
        <g>
          <line className="conn" x1="320" y1="256" x2="320" y2="46" />
          <line className="conn" x1="320" y1="256" x2="498" y2="150" />
          <line className="conn" x1="320" y1="256" x2="498" y2="354" />
          <line className="conn" x1="320" y1="256" x2="320" y2="458" />
          <line className="conn" x1="320" y1="256" x2="142" y2="354" />
          <line className="conn" x1="320" y1="256" x2="142" y2="150" />
        </g>

        {/* Pulses: intelligence deployed outward */}
        <g>
          <circle className="pulse rev"  cx="320" cy="256" r="4.5" style={{ "--dx": "0px",    "--dy": "-210px", animationDelay: "0s"   } as React.CSSProperties} />
          <circle className="pulse cost" cx="320" cy="256" r="4.5" style={{ "--dx": "178px",  "--dy": "-106px", animationDelay: ".6s"  } as React.CSSProperties} />
          <circle className="pulse rev"  cx="320" cy="256" r="4.5" style={{ "--dx": "178px",  "--dy": "98px",   animationDelay: "1.2s" } as React.CSSProperties} />
          <circle className="pulse cost" cx="320" cy="256" r="4.5" style={{ "--dx": "0px",    "--dy": "202px",  animationDelay: "1.8s" } as React.CSSProperties} />
          <circle className="pulse rev"  cx="320" cy="256" r="4.5" style={{ "--dx": "-178px", "--dy": "98px",   animationDelay: "2.4s" } as React.CSSProperties} />
          <circle className="pulse cost" cx="320" cy="256" r="4.5" style={{ "--dx": "-178px", "--dy": "-106px", animationDelay: "3s"   } as React.CSSProperties} />
        </g>

        {/* Core brain area */}
        <ellipse className="ring r1" cx="318" cy="256" rx="78" ry="62" />
        <ellipse className="ring r2" cx="318" cy="256" rx="64" ry="78" />
        <circle  className="ring r3" cx="318" cy="256" r="82" />

        <image href="/brain.png" x="249" y="194" width="138" height="125" filter="url(#purpleTint)" />
        <NeuralMesh />

        {/* Function chips */}
        <g className="chip d0">
          <rect className="chip-box" x="240" y="14" width="160" height="64" rx="15" />
          <text className="chip-label" x="254" y="42">Sales</text>
          <text className="chip-sub rev" x="254" y="58">↑ revenue</text>
          {/* TrendUp */}
          <path className="ph rev" transform="translate(369,37) scale(0.075)" d="M240,56v64a8,8,0,0,1-16,0V75.31l-82.34,82.35a8,8,0,0,1-11.32,0L96,123.31,29.66,189.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0L136,140.69,212.69,64H168a8,8,0,0,1,0-16h64A8,8,0,0,1,240,56Z" />
        </g>

        <g className="chip d1">
          <rect className="chip-box" x="418" y="118" width="160" height="64" rx="15" />
          <text className="chip-label" x="432" y="146">Operations</text>
          <text className="chip-sub cost" x="432" y="162">↓ cost</text>
          {/* GearSix */}
          <path className="ph cost" transform="translate(547,140) scale(0.075)" d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a8.09,8.09,0,0,0,6.47.6,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Z" />
        </g>

        <g className="chip d2">
          <rect className="chip-box" x="418" y="322" width="160" height="64" rx="15" />
          <text className="chip-label" x="432" y="350">Marketing</text>
          <text className="chip-sub rev" x="432" y="366">↑ revenue</text>
          {/* Megaphone */}
          <path className="ph rev" transform="translate(547,344) scale(0.075)" d="M248,120a48.05,48.05,0,0,0-48-48H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48.07,48.07,0,0,0,248,120ZM48,199.93V40h0c42.81,35.91,86.63,45,104,47.24v65.48C134.65,155,90.84,164.07,48,199.93Zm131,8,0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z" />
        </g>

        <g className="chip d3">
          <rect className="chip-box" x="240" y="426" width="160" height="64" rx="15" />
          <text className="chip-label" x="254" y="454">Finance</text>
          <text className="chip-sub cost" x="254" y="470">↓ cost</text>
          {/* CurrencyDollar */}
          <path className="ph cost" transform="translate(369,448) scale(0.075)" d="M152,120H136V56h8a32,32,0,0,1,32,32,8,8,0,0,0,16,0,48.05,48.05,0,0,0-48-48h-8V24a8,8,0,0,0-16,0V40h-8a48,48,0,0,0,0,96h8v64H104a32,32,0,0,1-32-32,8,8,0,0,0-16,0,48.05,48.05,0,0,0,48,48h16v16a8,8,0,0,0,16,0V216h16a48,48,0,0,0,0-96Zm-40,0a32,32,0,0,1,0-64h8v64Zm40,80H136V136h16a32,32,0,0,1,0,64Z" />
        </g>

        <g className="chip d4">
          <rect className="chip-box" x="62" y="322" width="160" height="64" rx="15" />
          <text className="chip-label" x="76" y="350">Support</text>
          <text className="chip-sub rev" x="76" y="366">↑ revenue</text>
          {/* Headset */}
          <path className="ph rev" transform="translate(191,344) scale(0.075)" d="M201.89,54.66A103.43,103.43,0,0,0,128.79,24H128A104,104,0,0,0,24,128v56a24,24,0,0,0,24,24H64a24,24,0,0,0,24-24V144a24,24,0,0,0-24-24H40.36A88.12,88.12,0,0,1,190.54,65.93,87.39,87.39,0,0,1,215.65,120H192a24,24,0,0,0-24,24v40a24,24,0,0,0,24,24h24a24,24,0,0,1-24,24H136a8,8,0,0,0,0,16h56a40,40,0,0,0,40-40V128A103.41,103.41,0,0,0,201.89,54.66ZM64,136a8,8,0,0,1,8,8v40a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V136Zm128,56a8,8,0,0,1-8-8V144a8,8,0,0,1,8-8h24v56Z" />
        </g>

        <g className="chip d5">
          <rect className="chip-box" x="62" y="118" width="160" height="64" rx="15" />
          <text className="chip-label" x="76" y="146">Supply chain</text>
          <text className="chip-sub cost" x="76" y="162">↓ cost</text>
          {/* Package */}
          <path className="ph cost" transform="translate(191,140) scale(0.075)" d="M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" />
        </g>
      </svg>

      <p className="text-center mt-4 text-lg font-medium tracking-[-0.02em] text-(--color-text-primary)">
        One brain. <em className="italic text-primary">Every function.</em>
      </p>
      <div className="flex gap-5 justify-center mt-2 text-xs font-normal text-(--color-text-muted)">
        <span className="inline-flex items-center gap-1.5 text-[#5b5cf6]">
          <span className="text-xs font-medium">↑</span> Revenue unlocked
        </span>
        <span className="inline-flex items-center gap-1.5 text-[rgba(91,92,246,0.60)]">
          <span className="text-xs font-medium">↓</span> Cost reduced
        </span>
      </div>
    </div>
  );
}
