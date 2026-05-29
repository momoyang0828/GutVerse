import type { TrendPoint } from "@/lib/comparison";

type TrendChartProps = {
  title: string;
  description: string;
  data: TrendPoint[];
  valueLabel: string;
};

const CHART_WIDTH = 640;
const CHART_HEIGHT = 220;
const PADDING = 28;

export default function TrendChart({
  title,
  description,
  data,
  valueLabel
}: TrendChartProps) {
  const scenarioAPath = buildLinePath(data, "scenarioA");
  const scenarioBPath = buildLinePath(data, "scenarioB");
  const latest = data.at(-1);

  return (
    <section className="rounded-lg border border-ink/10 bg-white p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-base font-semibold text-ink">{title}</h3>
          <p className="mt-1 text-sm leading-6 text-ink/60">{description}</p>
        </div>
        {latest ? (
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold tabular-nums">
            <span className="rounded-md border border-moss/20 bg-mint px-2 py-1 text-moss">
              A {latest.scenarioA}
            </span>
            <span className="rounded-md border border-coral/20 bg-coral/10 px-2 py-1 text-coral">
              B {latest.scenarioB}
            </span>
          </div>
        ) : null}
      </div>

      <div className="mt-4 overflow-hidden rounded-lg border border-ink/10 bg-paper">
        {data.length > 0 ? (
          <svg
            aria-label={`${title} trend chart`}
            className="h-56 w-full"
            viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
            role="img"
          >
            <ChartGrid />
            <path
              d={scenarioAPath}
              fill="none"
              stroke="#557264"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="4"
            />
            <path
              d={scenarioBPath}
              fill="none"
              stroke="#d76f56"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="4"
            />
            <text
              fill="#1d211f"
              fontSize="11"
              opacity="0.48"
              x={PADDING}
              y={CHART_HEIGHT - 10}
            >
              Day 1
            </text>
            <text
              fill="#1d211f"
              fontSize="11"
              opacity="0.48"
              textAnchor="end"
              x={CHART_WIDTH - PADDING}
              y={CHART_HEIGHT - 10}
            >
              Day 30
            </text>
            <text fill="#1d211f" fontSize="11" opacity="0.48" x={PADDING} y="18">
              {valueLabel}
            </text>
          </svg>
        ) : (
          <div className="flex h-56 items-center justify-center px-4 text-center text-sm leading-6 text-ink/55">
            Run both scenarios to generate a 30-day chart.
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink/50">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-moss" />
          Scenario A
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-coral" />
          Scenario B
        </span>
      </div>
    </section>
  );
}

function ChartGrid() {
  return (
    <>
      {[0, 25, 50, 75, 100].map((score) => {
        const y = scoreToY(score);

        return (
          <g key={score}>
            <line
              stroke="#1d211f"
              strokeOpacity="0.08"
              x1={PADDING}
              x2={CHART_WIDTH - PADDING}
              y1={y}
              y2={y}
            />
            <text
              fill="#1d211f"
              fontSize="10"
              opacity="0.4"
              textAnchor="end"
              x={PADDING - 8}
              y={y + 3}
            >
              {score}
            </text>
          </g>
        );
      })}
    </>
  );
}

function buildLinePath(
  data: TrendPoint[],
  key: "scenarioA" | "scenarioB"
): string {
  if (data.length === 0) {
    return "";
  }

  return data
    .map((point, index) => {
      const x =
        PADDING +
        (index / Math.max(data.length - 1, 1)) *
          (CHART_WIDTH - PADDING * 2);
      const y = scoreToY(point[key]);

      return `${index === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(" ");
}

function scoreToY(score: number): number {
  const drawableHeight = CHART_HEIGHT - PADDING * 2;
  const clampedScore = Math.max(0, Math.min(100, score));

  return PADDING + (1 - clampedScore / 100) * drawableHeight;
}
