type GraphicKind = "request" | "rank" | "settle";
type ApiGraphicKind = "Install" | "Request" | "Response";

export function FlowGraphic({ kind }: { kind: GraphicKind }) {
  switch (kind) {
    case "request":
      return <RequestGraphic />;
    case "rank":
      return <RankGraphic />;
    case "settle":
      return <SettleGraphic />;
    default:
      return <RequestGraphic />;
  }
}

export function ApiTabGraphic({ kind }: { kind: ApiGraphicKind }) {
  switch (kind) {
    case "Install":
      return <InstallGraphic />;
    case "Request":
      return <RequestTraceGraphic />;
    case "Response":
      return <ResponseGraphic />;
    default:
      return <InstallGraphic />;
  }
}

function RequestGraphic() {
  return (
    <svg viewBox="0 0 220 160" className="h-full w-full" fill="none">
      <rect x="30" y="20" width="160" height="120" rx="16" stroke="currentColor" strokeOpacity="0.2" />
      {[0, 1, 2, 3, 4].map((index) => (
        <rect
          key={index}
          x="46"
          y={36 + index * 18}
          width="128"
          height="10"
          rx="5"
          fill="currentColor"
          opacity="0.12"
        >
          <animate
            attributeName="width"
            values="24;128;24"
            dur="2.8s"
            begin={`${index * 0.14}s`}
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="0.12;0.48;0.12"
            dur="2.8s"
            begin={`${index * 0.14}s`}
            repeatCount="indefinite"
          />
        </rect>
      ))}
      <circle cx="110" cy="132" r="4" fill="currentColor" opacity="0.5">
        <animate attributeName="opacity" values="0.4;1;0.4" dur="1.1s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

function RankGraphic() {
  return (
    <svg viewBox="0 0 220 160" className="h-full w-full" fill="none">
      <circle cx="110" cy="80" r="14" fill="currentColor" />
      {[0, 1, 2, 3, 4, 5].map((index) => {
        const angle = (index * 60 * Math.PI) / 180;
        const x = 110 + Math.cos(angle) * 54;
        const y = 80 + Math.sin(angle) * 54;
        return (
          <g key={index}>
            <line
              x1="110"
              y1="80"
              x2={x}
              y2={y}
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeWidth="1.5"
            >
              <animate
                attributeName="stroke-opacity"
                values="0.18;0.6;0.18"
                dur="2.2s"
                begin={`${index * 0.18}s`}
                repeatCount="indefinite"
              />
            </line>
            <circle cx={x} cy={y} r="8" stroke="currentColor" strokeWidth="2">
              <animate
                attributeName="r"
                values="7;10;7"
                dur="2.2s"
                begin={`${index * 0.18}s`}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        );
      })}
      <circle cx="110" cy="80" r="26" stroke="currentColor" strokeOpacity="0.24">
        <animate attributeName="r" values="18;56" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="stroke-opacity" values="0.4;0" dur="2.4s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

function SettleGraphic() {
  return (
    <svg viewBox="0 0 220 160" className="h-full w-full" fill="none">
      <rect x="34" y="36" width="52" height="44" rx="12" stroke="currentColor" strokeOpacity="0.28" />
      <rect x="136" y="80" width="52" height="44" rx="12" stroke="currentColor" strokeOpacity="0.28" />
      <path
        d="M86 58 H116 V102 H136"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="5 5"
        strokeOpacity="0.45"
      >
        <animate attributeName="stroke-dashoffset" values="0;-20" dur="0.8s" repeatCount="indefinite" />
      </path>
      <circle r="5" fill="currentColor">
        <animateMotion dur="1.6s" repeatCount="indefinite" path="M86 58 H116 V102 H136" />
      </circle>
      <circle cx="60" cy="58" r="7" fill="currentColor" opacity="0.45" />
      <circle cx="162" cy="102" r="7" fill="currentColor" opacity="0.85">
        <animate attributeName="opacity" values="0.45;1;0.45" dur="1.1s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

function InstallGraphic() {
  return (
    <svg viewBox="0 0 240 180" className="h-full w-full" fill="none">
      <rect x="28" y="30" width="184" height="118" rx="20" stroke="currentColor" strokeOpacity="0.15" />
      <rect x="54" y="56" width="56" height="56" rx="14" stroke="currentColor" strokeWidth="2" />
      <path d="M82 64 V104" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M68 78 L82 64 L96 78" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {[0, 1, 2].map((index) => (
        <rect
          key={index}
          x="126"
          y={58 + index * 20}
          width="58"
          height="10"
          rx="5"
          fill="currentColor"
          opacity="0.14"
        >
          <animate
            attributeName="width"
            values="24;58;24"
            dur="2.1s"
            begin={`${index * 0.18}s`}
            repeatCount="indefinite"
          />
        </rect>
      ))}
    </svg>
  );
}

function RequestTraceGraphic() {
  return (
    <svg viewBox="0 0 240 180" className="h-full w-full" fill="none">
      <rect x="30" y="28" width="180" height="124" rx="20" stroke="currentColor" strokeOpacity="0.15" />
      <circle cx="58" cy="70" r="9" fill="currentColor" opacity="0.5" />
      <circle cx="122" cy="58" r="9" fill="currentColor" opacity="0.75" />
      <circle cx="182" cy="108" r="9" fill="currentColor" opacity="0.9" />
      <path d="M67 70 H98 V58 H113" stroke="currentColor" strokeWidth="2" strokeOpacity="0.45" />
      <path d="M131 58 H152 V108 H173" stroke="currentColor" strokeWidth="2" strokeOpacity="0.45" />
      <circle r="4.5" fill="currentColor">
        <animateMotion dur="1.8s" repeatCount="indefinite" path="M67 70 H98 V58 H113" />
      </circle>
      <circle r="4.5" fill="currentColor" opacity="0.6">
        <animateMotion dur="1.8s" begin="0.9s" repeatCount="indefinite" path="M131 58 H152 V108 H173" />
      </circle>
    </svg>
  );
}

function ResponseGraphic() {
  return (
    <svg viewBox="0 0 240 180" className="h-full w-full" fill="none">
      <rect x="34" y="36" width="172" height="108" rx="22" stroke="currentColor" strokeOpacity="0.15" />
      {[0, 1, 2].map((index) => (
        <g key={index} transform={`translate(${54 + index * 46} 64)`}>
          <rect width="32" height="52" rx="10" fill="currentColor" opacity={index === 0 ? "0.85" : "0.18"}>
            <animate
              attributeName="opacity"
              values={index === 0 ? "0.85;1;0.85" : "0.16;0.42;0.16"}
              dur="2s"
              begin={`${index * 0.2}s`}
              repeatCount="indefinite"
            />
          </rect>
          <rect x="8" y="12" width="16" height="4" rx="2" fill={index === 0 ? "white" : "currentColor"} opacity="0.9" />
          <rect x="8" y="24" width="12" height="4" rx="2" fill={index === 0 ? "white" : "currentColor"} opacity="0.7" />
        </g>
      ))}
      <path d="M58 136 H182" stroke="currentColor" strokeOpacity="0.2" />
    </svg>
  );
}
