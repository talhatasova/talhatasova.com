// Stylised Munich skyline for the profile cover: Alps, Frauenkirche, Neues Rathaus, Olympiaturm.
// Colours come from CSS variables so it follows light/dark theme.
export function MunichSkyline() {
  return (
    <svg
      aria-hidden="true"
      viewBox="-150 60 700 160"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 size-full"
    >
      <path
        d="M-150 150 L-110 122 L-80 138 L-40 112 L-10 140 L0 160 L40 128 L62 142 L96 108 L124 132 L150 116 L182 140 L214 104 L246 130 L276 112 L304 136 L338 110 L370 134 L400 120 L440 104 L470 128 L505 114 L550 136 L550 220 L-150 220Z"
        fill="var(--hills)"
      />
      <path
        d="M96 108 L108 118 L100 117 L92 121Z M214 104 L226 116 L216 114 L206 119Z M338 110 L349 120 L340 118 L331 122Z M-40 112 L-30 121 L-38 120 L-47 124Z M440 104 L451 114 L442 112 L432 117Z"
        fill="#fff"
        className="opacity-85 dark:opacity-30"
      />
      <g fill="var(--skyline-far)">
        <rect x="-150" y="180" width="40" height="40" /><rect x="-106" y="170" width="26" height="50" />
        <rect x="-76" y="184" width="36" height="36" /><rect x="-36" y="174" width="30" height="46" />
        <rect x="0" y="176" width="34" height="44" /><rect x="36" y="168" width="22" height="52" />
        <rect x="60" y="180" width="30" height="40" /><rect x="186" y="172" width="18" height="48" />
        <rect x="284" y="178" width="26" height="42" /><rect x="312" y="184" width="24" height="36" />
        <rect x="356" y="170" width="44" height="50" /><rect x="404" y="174" width="30" height="46" />
        <rect x="438" y="182" width="40" height="38" /><rect x="482" y="168" width="24" height="52" />
        <rect x="510" y="178" width="40" height="42" />
      </g>
      <g fill="var(--brand)">
        {/* Frauenkirche */}
        <rect x="104" y="150" width="76" height="70" /><path d="M104 150 L142 132 L180 150Z" />
        <rect x="110" y="92" width="17" height="128" /><rect x="157" y="92" width="17" height="128" />
        <path d="M110 93 C108 80 114 74 118.5 70 C123 74 129 80 127 93Z" />
        <path d="M157 93 C155 80 161 74 165.5 70 C170 74 176 80 174 93Z" />
        <rect x="117.5" y="62" width="2" height="9" /><rect x="164.5" y="62" width="2" height="9" />
        {/* Neues Rathaus */}
        <rect x="208" y="160" width="86" height="60" />
        <path d="M208 160 L214 152 L220 160 L226 152 L232 160Z M270 160 L276 152 L282 160 L288 152 L294 160Z" />
        <rect x="244" y="104" width="13" height="116" /><path d="M244 104 L250.5 72 L257 104Z" />
        <rect x="249.5" y="64" width="2" height="9" />
        {/* Olympiaturm */}
        <rect x="337" y="64" width="5" height="156" /><ellipse cx="339.5" cy="80" rx="11" ry="6" />
        <rect x="338.6" y="34" width="1.8" height="40" />
        <rect x="-150" y="206" width="700" height="14" />
      </g>
    </svg>
  );
}
