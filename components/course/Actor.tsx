import { motion } from "framer-motion";

export function Actor({
  right = false,
  talking,
  place,
  glad,
}: {
  right?: boolean;
  talking: boolean;
  place: number;
  glad: boolean;
}) {
  const skin = right ? "#b86548" : "#ffba88",
    nose = right ? "#8f4735" : "#e78062",
    hair = right ? "#281d3d" : place === 0 ? "#803b34" : "#382251";
  const shirt = right
    ? "#6740e4"
    : ["#fff4d8", "#4350af", "#20885f", "#e2506a"][place];
  const sleeve = right
    ? "#5133ba"
    : ["#f8dbb3", "#343e91", "#187452", "#ba3553"][place];
  const loop = {
    duration: talking ? 0.52 : 3.4,
    repeat: Infinity,
    ease: "easeInOut" as const,
  };
  return (
    <svg
      viewBox="0 0 270 320"
      aria-hidden
      className={right ? "actor guest" : "actor host"}
    >
      <g transform={right ? "translate(270 0) scale(-1 1)" : ""}>
        {!right && (
          <>
            <path d="M40 107C40 -2 184 -10 200 94L201 233H34Z" fill={hair} />
            <circle cx="71" cy="47" r="41" fill={hair} />
            <path
              d="M47 48q15-9 36 0"
              fill="none"
              stroke={shirt}
              strokeWidth="12"
            />
          </>
        )}
        <path d="M35 323v-60q0-61 69-71h42q62 8 62 67v64" fill={shirt} />
        <path d="M88 197q35 84 78-1" fill={sleeve} />
        <path d="M100 154v51q22 28 51-2v-50" fill={skin} />
        <path d="M100 164v30q29 18 51-9v-32" fill={nose} />
        {!right && place === 0 ? (
          <path d="M70 202h16l8 40h62l9-45 16 6-8 119H73Z" fill="#1e715f" />
        ) : right ? (
          <>
            <path
              d="M69 202q-4 28 50 42q51-5 63-41"
              fill="none"
              stroke="#9683ff"
              strokeWidth="16"
            />
            <path
              d="M99 243v42m46-42v38"
              stroke="#efe8ff"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </>
        ) : (
          <g>
            <path
              d="M88 200l27 70h19l26-70"
              stroke="#f3e8ce"
              strokeWidth="6"
              fill="none"
            />
            <rect x="101" y="257" width="46" height="40" rx="5" fill="white" />
            <circle cx="124" cy="272" r="8" fill={shirt} />
          </g>
        )}
        <path
          d="M59 248q-20 23-19 71"
          fill="none"
          stroke={sleeve}
          strokeWidth="38"
          strokeLinecap="round"
        />
        <motion.g
          animate={{ rotate: talking ? [0, -9, 3, 0] : [0, 2, 0] }}
          transition={loop}
          style={{ transformOrigin: "125px 180px" }}
        >
          <ellipse cx="128" cy="108" rx="85" ry="78" fill={hair} />
          <ellipse cx="133" cy="115" rx="77" ry="72" fill={skin} />
          <circle cx="61" cy="129" r="21" fill={skin} />
          <circle cx="61" cy="129" r="10" fill={nose} />
          {!right ? (
            <>
              <path
                d="M49 117q4-94 70-89q78-5 93 66q-47-5-82-36q-9 38-58 56v24H60z"
                fill={hair}
              />
              <circle cx="56" cy="148" r="7" fill="#ffdb49" />
              <path
                d="M61 80q10-26 35-33"
                stroke="#ffffff28"
                strokeWidth="10"
                fill="none"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <circle
                  key={i}
                  cx={57 + 22 * i}
                  cy={76 - 32 * Math.sin((i / 6) * Math.PI)}
                  r={30 + (i % 3) * 3}
                  fill={hair}
                />
              ))}
              <path d="M45 95h32v29H69" fill={hair} />
            </>
          )}
          <path
            d="M101 99q12-8 24-3m39-1q12-5 23 3"
            stroke={hair}
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
          />
          <motion.g
            style={{ transformOrigin: "center" }}
            animate={{ scaleY: [1, 1, 0.04, 1, 1] }}
            transition={{
              times: [0, 0.43, 0.46, 0.49, 1],
              duration: right ? 3.7 : 4.7,
              repeat: Infinity,
            }}
          >
            {[117, 178].map((x) => (
              <g key={x}>
                <ellipse cx={x} cy="119" rx="8.5" ry="12" fill="#281933" />
                <circle cx={x + 2} cy="115" r="3" fill="white" />
              </g>
            ))}
          </motion.g>
          {right && (
            <path
              d="M82 112h10m52 1h10m-63-7h50v16q0 17-25 17t-25-17zM154 106h49v16q0 17-24 17t-25-17z"
              stroke="#241837"
              strokeWidth="5"
              fill="none"
            />
          )}
          <path
            d="M148 118l7 14-9 1"
            stroke={nose}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="94" cy="141" rx="14" ry="7" fill="#fc746d99" />
          <motion.g
            animate={{
              scaleY: talking ? [0.4, 1, 0.55, 1.15, 0.4] : glad ? 1 : 0.24,
            }}
            transition={
              talking ? { ...loop, duration: 0.32 } : { duration: 0.2 }
            }
            style={{ transformOrigin: "146px 149px" }}
          >
            <path
              d="M124 147q20 6 43-2q-4 24-23 23q-15 0-20-21"
              fill="#562035"
            />
            <path d="M132 163q12-10 24 1q-11 9-24-1" fill="#fd8286" />
          </motion.g>
        </motion.g>
        <motion.g
          animate={{ rotate: talking ? [-13, -46, -26, -13] : glad ? -49 : 18 }}
          style={{ transformOrigin: "186px 264px" }}
          transition={{
            ...loop,
            duration: talking ? 1.6 : 0.4,
            repeat: talking ? Infinity : 0,
          }}
        >
          <path
            d="M174 244q4 70 60 15"
            fill="none"
            stroke={sleeve}
            strokeWidth="37"
            strokeLinecap="round"
          />
          <path
            d="M224 243q-4-26 5-23l7 9 10-19q8-11 11 2l-1 22q1 23-21 25Z"
            fill={skin}
          />
        </motion.g>
      </g>
    </svg>
  );
}
