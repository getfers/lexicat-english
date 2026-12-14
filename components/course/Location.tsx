import { useId } from "react";

function Skyline({ sun, sky }: { sun: string; sky: string }) {
  return (
    <>
      <rect width="1000" height="500" fill={sky} />
      <circle cx="723" cy="155" r="95" fill={sun} />
      {[42, 268, 485, 806].map((x, i) => (
        <path
          key={x}
          transform={`translate(${x} ${85 + (i % 3) * 46})`}
          d="M0 0q1-23 32-19q18-52 57-10q26-7 36 11q33-2 34 18"
          fill="#ffffff85"
        />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
        <g key={i} transform={`translate(${i * 89} ${185 + ((i * 53) % 89)})`}>
          <path fill={i % 2 ? "#857fc0" : "#8c94c4"} d="M0 200V0H96V200" />
          <path
            stroke="#ffe0bd"
            strokeWidth="8"
            strokeDasharray="9 13"
            d="M12 18h76M12 40h76M12 62h76M12 84h76M12 106h76"
          />
        </g>
      ))}
      <g fill="#4a5088">
        <path d="M778 354V198h8v-25l16-40 16 40v25h8v156M801 139v-27h3v27" />
        <circle cx="802" cy="220" r="16" fill="#ffdfaa" />
        <path
          d="M802 207v13l7 6"
          fill="none"
          stroke="#4a5088"
          strokeWidth="4"
        />
      </g>
    </>
  );
}
function Plant({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y})scale(${scale})`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <g
          key={i}
          transform={`rotate(${i * 29 - 58}) scale(1 ${0.7 + (i % 3) * 0.17})`}
        >
          <path d="M0 0v-84" stroke="#2f7260" strokeWidth="5" />
          <path
            d="M0 -30Q-45 -68 0 -115Q40 -71 0 -30"
            fill={i % 2 ? "#237565" : "#55b575"}
          />
          <path d="M0 -32V-90" stroke="#96d58b" strokeWidth="3" />
        </g>
      ))}
      <path d="M-36 0h72l-9 60h-54" fill="#ef815e" />
      <rect x="-41" y="-3" width="82" height="13" rx="4" fill="#ffae7b" />
    </g>
  );
}
function Interior({ place }: { place: number }) {
  if (place === 0)
    return (
      <>
        <path fill="#fcb887" d="M0 0h430v400H0zM886 0h114v440H886z" />
        <path
          d="M425 0v400M888 0v400M656 0v400M430 120h460"
          stroke="#603747"
          strokeWidth="19"
        />
        <path d="M0 0h1000v46H0" fill="#6b3848" />
        <rect
          x="35"
          y="95"
          width="325"
          height="231"
          rx="7"
          fill="#34615c"
          stroke="#8c4550"
          strokeWidth="12"
        />
        <text
          x="195"
          y="155"
          textAnchor="middle"
          fill="#fff5c7"
          fontWeight="800"
          fontSize="39"
          letterSpacing="4"
        >
          CAFÉ
        </text>
        <path
          d="M75 186h150m36 0h48M75 217h89m97 0h47M75 250h128m58 0h47M75 283h120m66 0h47"
          stroke="#bce3d6"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path fill="#ab5650" d="M0 363h1000v137H0z" />
        <path
          stroke="#783844"
          strokeWidth="8"
          strokeDasharray="5 23"
          d="M0 411h1000M0 452h1000"
        />
        <rect y="354" width="1000" height="20" fill="#763b4b" />
        <Plant x={935} y={294} scale={1} />
        {[478, 834].map((x, i) => (
          <g key={x} transform={`translate(${x},${68 + i * 22})`}>
            <path d="M0 0V-100" stroke="#482842" strokeWidth="7" />
            <circle cy="20" r="26" fill="#fff4b1" />
            <path d="M-56 17Q-44 -39 0 -39T56 17" fill="#dc5648" />
          </g>
        ))}
      </>
    );
  if (place === 1)
    return (
      <>
        <path fill="#c1d5e5" d="M0 303h1000v197H0z" />
        <path
          d="M0 331h1000"
          stroke="white"
          strokeWidth="9"
          strokeDasharray="60 22"
        />
        <g transform="translate(504 262) rotate(-7)">
          <g className="airliner">
            <path
              d="M-182 1h-35l-23-67h34l41 43H64q60 0 81 20t-61 24h-252z"
              fill="#fffbf2"
            />
            <path
              d="M-174 -23l-35-43h-30l18 57zM-20 -7l-91 70h51L37 -2"
              fill="#3360c9"
            />
            <path
              d="M-128 -9h204"
              stroke="#45547c"
              strokeWidth="9"
              strokeDasharray="8 11"
            />
          </g>
        </g>
        <path
          d="M0 0h1000M50 0v368M365 0v368M662 0v368M963 0v368M0 75h1000"
          fill="none"
          stroke="#466498"
          strokeWidth="17"
        />
        <path d="M0 369h1000v131H0" fill="#879fd3" />
        <path
          d="M0 410h1000M350 366l-130 144M675 369l130 144"
          stroke="#bed4ff"
          strokeWidth="5"
        />
        <rect x="25" y="86" width="248" height="105" rx="9" fill="#23285a" />
        <text
          x="149"
          y="151"
          fill="#ffde55"
          textAnchor="middle"
          fontWeight="800"
          fontSize="42"
        >
          LHR ↑
        </text>
        <rect x="755" y="95" width="208" height="94" rx="7" fill="#ffdc4c" />
        <text
          x="859"
          y="157"
          fill="#252051"
          textAnchor="middle"
          fontSize="40"
          fontWeight="850"
        >
          B 12
        </text>
      </>
    );
  if (place === 2)
    return (
      <>
        <path
          fill="#30536a"
          d="M0 0h1000v28H0zM699 0h301v405H699zM0 0h91v405H0z"
        />
        <path
          d="M92 336h610M345 0v330M90 73h611"
          stroke="#315572"
          strokeWidth="16"
        />
        <path d="M0 340h1000v160H0" fill="#6e6f99" />
        <rect x="740" y="83" width="220" height="173" rx="14" fill="#d2fff3" />
        <path
          d="M762 209l44-54 42 21 78-64m-30 0h30v30"
          fill="none"
          stroke="#08bc91"
          strokeWidth="10"
        />
        <rect
          x="350"
          y="214"
          width="278"
          height="153"
          rx="14"
          fill="#262950"
          stroke="#48437a"
          strokeWidth="10"
        />
        {["#46eaaa", "#ffb5a7", "#738aff", "#c294fb", "#4adcff"].map((c, i) => (
          <rect
            className="terminal-row"
            style={{ animationDelay: i * 0.35 + "s" }}
            key={c}
            x={377 + (i % 3) * 19}
            y={242 + i * 21}
            width={156 - (i % 3) * 26}
            height="9"
            rx="4"
            fill={c}
          />
        ))}
        <path d="M491 369v29" stroke="#28345f" strokeWidth="38" />
        <rect x="0" y="395" width="1000" height="21" rx="5" fill="#ffbe92" />
        <Plant x={65} y={331} scale={1.4} />
        <Plant x={915} y={332} />
        <path d="M192 0v55m372-55v55" stroke="#34355e" strokeWidth="5" />
        <rect x="127" y="49" width="506" height="16" rx="8" fill="#e7fff6" />
      </>
    );
  return (
    <>
      <path d="M0 0h1000v500H0" fill="#f0dcdf" />
      <path d="M0 374h1000v126H0" fill="#caadc7" />
      <path d="M0 0l132 66v308L0 433M1000 0L870 66v308l130 63" fill="#dfbed4" />
      <path stroke="#634d6a" strokeWidth="9" d="M0 32h1000" />
      {[205, 500, 795].map((x, i) => (
        <g key={x} transform={`translate(${x},125)`}>
          <path d="M-26-96h52v29h-52" fill="#4b3760" />
          <path
            className="beam"
            style={{ animationDelay: i + "s" }}
            d="M-21 -69l-88 236h218L21-69"
            fill="#fffbe490"
          />
          <rect
            x="-91"
            width="182"
            height="194"
            rx="2"
            fill="#fff5eb"
            stroke="#604361"
            strokeWidth="8"
          />
          <rect
            x="-74"
            y="16"
            width="148"
            height="160"
            fill={["#fd8359", "#6048c3", "#ffc452"][i]}
          />
          <circle
            cx={i === 2 ? 24 : -26}
            cy={70 + i * 11}
            r="43"
            fill={["#ffdb68", "#ff88aa", "#ec4472"][i]}
          />
          <path
            d="M-74 176V89L5 154l69-74v96"
            fill={["#6d46bc", "#38d1bc", "#572f84"][i]}
          />
          <rect x="-24" y="210" width="48" height="14" fill="#fff" />
        </g>
      ))}
    </>
  );
}
export function Location({ place }: { place: number }) {
  const id = useId().replace(/\W/g, "");
  return (
    <svg
      viewBox="0 0 1000 500"
      preserveAspectRatio="xMidYMid slice"
      className="location"
      aria-hidden
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop
            stopColor={["#faa699", "#69bafa", "#a986f8", "#ffa1ba"][place]}
          />
          <stop
            offset=".69"
            stopColor={["#ffe9b2", "#d8f6ff", "#ffcbb6", "#fce2e5"][place]}
          />
        </linearGradient>
      </defs>
      <g className="far">
        <Skyline sky={`url(#${id})`} sun="#ffefb6" />
      </g>
      <g className="near">
        <Interior place={place} />
      </g>
    </svg>
  );
}
