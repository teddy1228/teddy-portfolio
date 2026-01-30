 export const JourneyMap = () => {
  return (
    <div className="mt-16">
      <div className="glass rounded-2xl p-6">
        <svg
          viewBox="0 0 900 420"
          className="w-full max-w-5xl mx-auto"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background */}
          <rect
            x="0"
            y="0"
            width="900"
            height="420"
            rx="24"
            fill="var(--color-surface)"
          />

          {/* Subtle world map silhouette (abstract, light gray) */}
          <g opacity="0.22" fill="var(--color-foreground)">
            {/* Americas */}
            <path d="M120 150c35-25 80-30 110-12 18 10 28 30 18 48-12 22-40 26-62 32-30 8-52 20-66 42-10 16-6 32 12 44 18 12 42 12 66 6 18-4 36-10 54-10 16 0 30 6 38 18 10 14 6 30-10 42-30 22-86 30-132 18-52-14-78-56-64-92 10-26 30-44 52-56-18-6-30-18-32-34-2-18 8-34 16-44z" />
            {/* Europe/Africa */}
            <path d="M380 120c36-18 86-18 118 2 20 12 18 30 2 44-14 12-34 14-50 22-20 10-26 24-18 44 8 22 10 44-8 64-18 20-52 30-84 26-36-4-60-26-58-54 2-24 16-42 34-56-14-8-20-20-16-34 6-24 46-46 80-58z" />
            {/* Asia/Oceania */}
            <path d="M560 130c44-26 120-22 156 10 20 18 10 40-14 48-22 8-52 6-74 14-26 10-28 28-10 46 18 18 42 22 66 24 22 2 42 8 46 26 4 18-14 32-40 38-34 8-78 2-110-18-28-18-44-44-38-70 4-18 18-32 36-40-22-6-38-18-40-34-2-16 10-32 22-44z" />
            <path d="M730 300c26-16 62-14 78 6 12 14 4 28-14 32-16 4-34 0-48 6-14 6-12 18 2 26 14 8 32 10 48 10 14 0 26 4 28 14 2 12-10 22-28 26-26 6-56 0-78-14-20-12-30-30-24-46 4-12 16-22 30-28-12-4-22-10-22-18 0-8 10-18 28-24z" />
          </g>

          {/* Labels (optional, subtle) */}
          <text
            x="70"
            y="55"
            fontSize="14"
            fill="var(--color-muted-foreground)"
            style={{ letterSpacing: "0.08em" }}
          >
            CHINA → NEW ZEALAND
          </text>

          {/* Points */}
          {/* China point (roughly East Asia) */}
          <g>
            <circle cx="610" cy="170" r="7" fill="var(--color-primary)" />
            <circle
              cx="610"
              cy="170"
              r="16"
              fill="var(--color-primary)"
              opacity="0.15"
            />
            <text
              x="625"
              y="165"
              fontSize="14"
              fill="var(--color-foreground)"
            >
              China
            </text>
          </g>

          {/* New Zealand point (roughly SE) */}
          <g>
            <circle cx="720" cy="310" r="7" fill="var(--color-primary)" />
            <circle
              cx="720"
              cy="310"
              r="16"
              fill="var(--color-primary)"
              opacity="0.15"
            />
            <text
              x="735"
              y="320"
              fontSize="14"
              fill="var(--color-foreground)"
            >
              New Zealand
            </text>
          </g>

          {/* Curved arrow */}
          <path
            d="M622 178 C 690 210, 730 245, 725 300"
            stroke="var(--color-primary)"
            strokeWidth="2.5"
            fill="none"
            opacity="0.95"
            markerEnd="url(#arrowhead)"
          />

          {/* Dotted guide (optional: aviation feel) */}
          <path
            d="M622 178 C 690 210, 730 245, 725 300"
            stroke="var(--color-foreground)"
            strokeWidth="1"
            fill="none"
            opacity="0.18"
            strokeDasharray="6 8"
          />

          {/* Arrow marker */}
          <defs>
            <marker
              id="arrowhead"
              markerWidth="12"
              markerHeight="12"
              refX="10"
              refY="6"
              orient="auto"
            >
              <path
                d="M0,0 L0,12 L12,6 z"
                fill="var(--color-primary)"
              />
            </marker>
          </defs>
        </svg>
      </div>
    </div>
  );
};
