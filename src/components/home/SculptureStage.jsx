/**
 * Independent placeholder stage for DEVINTCO's future interactive 3D sculpture.
 * Uses lightweight CSS and SVG geometry (interlocking metallic/translucent forms,
 * angled orbital planes, and restrained technical details) so it can later be
 * replaced with a React Three Fiber scene without changing HeroSection.
 */
function SculptureStage() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
      {/* Outer laboratory viewport frame */}
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-lab-border bg-lab-navy/60 p-4 shadow-[0_24px_80px_rgba(5,7,13,0.85)] backdrop-blur-md sm:p-6">
        {/* Corner metallic brackets */}
        <span
          aria-hidden="true"
          className="absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-lab-cyan/70"
        />
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-lab-silver/40"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-lab-silver/40"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-lab-violet-glow/70"
        />

        {/* Restrained top telemetry bar */}
        <div className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-widest text-lab-muted uppercase">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-lab-cyan-glow" />
            STAGE // 01
          </span>
          <span>SPECIMEN: GYRO-CORE</span>
        </div>

        {/* Central CSS + SVG experimental sculpture */}
        <div
          aria-hidden="true"
          className="relative flex h-full w-full items-center justify-center"
        >
          {/* Restrained ambient depth glow behind sculpture */}
          <div
            className="absolute h-52 w-52 rounded-full blur-2xl sm:h-64 sm:w-64"
            style={{
              background:
                'radial-gradient(circle, rgba(124, 58, 237, 0.28) 0%, rgba(6, 182, 212, 0.14) 48%, transparent 72%)',
            }}
          />

          {/* Soft floor shadow to ground the floating artifact */}
          <div
            className="absolute bottom-[13%] h-5 w-40 rounded-full opacity-55 blur-md sm:w-48"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(6, 182, 212, 0.22) 0%, rgba(5, 7, 13, 0.9) 75%)',
            }}
          />

          {/* Outer rotating calibration ring */}
          <div className="lab-orbit-slow absolute h-[80%] w-[80%] rounded-full border border-dashed border-lab-silver/20">
            <span className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-lab-silver/70" />
            <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-lab-cyan/70" />
          </div>

          {/* Inner counter-rotating orbital ring */}
          <div className="lab-orbit-reverse absolute h-[62%] w-[62%] rounded-full border border-lab-violet-glow/25">
            <span className="absolute top-1/2 -right-1 h-2 w-2 -translate-y-1/2 rounded-full bg-lab-cyan-glow shadow-[0_0_8px_rgba(34,211,238,0.75)]" />
            <span className="absolute top-1/2 -left-1 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-lab-violet-glow/90" />
          </div>

          {/* Interlocking 3D-inspired SVG sculpture */}
          <svg
            viewBox="0 0 300 300"
            className="lab-float-slow relative z-10 h-[76%] w-[76%] drop-shadow-[0_18px_32px_rgba(5,7,13,0.75)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Brushed metallic titanium gradients */}
              <linearGradient id="gyroMetalTop" x1="85" y1="45" x2="215" y2="155" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.92" />
                <stop offset="48%" stopColor="#94a3b8" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#1e293b" stopOpacity="0.9" />
              </linearGradient>

              <linearGradient id="gyroMetalSide" x1="75" y1="115" x2="170" y2="235" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#0b1020" stopOpacity="0.95" />
              </linearGradient>

              {/* Translucent glass shard gradients */}
              <linearGradient id="glassCyan" x1="150" y1="60" x2="235" y2="205" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.42" />
                <stop offset="55%" stopColor="#0b1020" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.18" />
              </linearGradient>

              <linearGradient id="glassViolet" x1="65" y1="90" x2="160" y2="230" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.48" />
                <stop offset="60%" stopColor="#11182b" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.2" />
              </linearGradient>

              {/* Central energy core */}
              <radialGradient id="gyroCoreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#7c3aed" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#05070d" stopOpacity="0" />
              </radialGradient>

              {/* Orbital ring gradients */}
              <linearGradient id="orbitCyan" x1="30" y1="150" x2="270" y2="150" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.15" />
                <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.2" />
              </linearGradient>

              <linearGradient id="orbitViolet" x1="30" y1="150" x2="270" y2="150" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.15" />
                <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            {/* 1. Outer precision wireframe cage */}
            <g stroke="rgba(148,163,184,0.22)" strokeWidth="1">
              <polygon points="150,28 248,88 232,208 150,266 68,208 52,88" />
              <line x1="150" y1="28" x2="150" y2="266" strokeDasharray="3 4" />
              <line x1="52" y1="88" x2="232" y2="208" strokeOpacity="0.14" />
              <line x1="248" y1="88" x2="68" y2="208" strokeOpacity="0.14" />
            </g>

            {/* 2. Rear halves of tilted orbital ellipses (behind the sculpture) */}
            <g>
              <path
                d="M 42 150 A 108 34 0 0 1 258 150"
                transform="rotate(-28 150 150)"
                stroke="url(#orbitCyan)"
                strokeWidth="1.25"
                strokeOpacity="0.4"
              />
              <path
                d="M 46 150 A 104 30 0 0 1 254 150"
                transform="rotate(34 150 150)"
                stroke="url(#orbitViolet)"
                strokeWidth="1.25"
                strokeOpacity="0.4"
              />
            </g>

            {/* 3. Interlocking translucent glass prism (secondary angled form) */}
            <g>
              <polygon
                points="150,48 228,136 150,174 84,122"
                fill="url(#glassCyan)"
                stroke="rgba(34,211,238,0.45)"
                strokeWidth="1"
              />
              <polygon
                points="84,122 150,174 142,244 76,184"
                fill="url(#glassViolet)"
                stroke="rgba(139,92,246,0.45)"
                strokeWidth="1"
              />
            </g>

            {/* 4. Primary metallic polyhedron core */}
            <g>
              {/* Upper metallic crown */}
              <polygon
                points="150,54 214,108 150,144 86,108"
                fill="url(#gyroMetalTop)"
                stroke="rgba(248,250,252,0.55)"
                strokeWidth="1.2"
              />

              {/* Left violet-reflected metallic facet */}
              <polygon
                points="86,108 150,144 150,236 96,184"
                fill="url(#gyroMetalSide)"
                stroke="rgba(139,92,246,0.55)"
                strokeWidth="1.15"
              />

              {/* Right cyan-reflected metallic facet */}
              <polygon
                points="214,108 204,184 150,236 150,144"
                fill="url(#glassCyan)"
                stroke="rgba(34,211,238,0.6)"
                strokeWidth="1.15"
              />

              {/* Crisp specular center ridge */}
              <line
                x1="150"
                y1="54"
                x2="150"
                y2="236"
                stroke="rgba(248,250,252,0.45)"
                strokeWidth="1"
              />
              <line
                x1="86"
                y1="108"
                x2="214"
                y2="108"
                stroke="rgba(226,232,240,0.28)"
                strokeWidth="1"
              />
            </g>

            {/* 5. Central energy node */}
            <circle cx="150" cy="144" r="28" fill="url(#gyroCoreGlow)" />
            <circle
              cx="150"
              cy="144"
              r="7"
              fill="#f8fafc"
              stroke="#22d3ee"
              strokeWidth="2"
            />

            {/* 6. Front halves of tilted orbital ellipses (passing in front of sculpture) */}
            <g>
              <path
                d="M 258 150 A 108 34 0 0 1 42 150"
                transform="rotate(-28 150 150)"
                stroke="url(#orbitCyan)"
                strokeWidth="1.5"
              />
              <circle
                cx="228"
                cy="168"
                r="2.8"
                transform="rotate(-28 150 150)"
                fill="#22d3ee"
              />

              <path
                d="M 254 150 A 104 30 0 0 1 46 150"
                transform="rotate(34 150 150)"
                stroke="url(#orbitViolet)"
                strokeWidth="1.5"
              />
              <circle
                cx="78"
                cy="166"
                r="2.5"
                transform="rotate(34 150 150)"
                fill="#8b5cf6"
              />
            </g>

            {/* 7. Fine technical crosshairs & restrained ambient particles */}
            <g stroke="rgba(226,232,240,0.35)" strokeWidth="1">
              {/* Top crosshair */}
              <line x1="146" y1="28" x2="154" y2="28" />
              <line x1="150" y1="24" x2="150" y2="32" />
              {/* Bottom crosshair */}
              <line x1="146" y1="266" x2="154" y2="266" />
              <line x1="150" y1="262" x2="150" y2="270" />
            </g>

            {/* Restrained suspended particles */}
            <g>
              <circle cx="58" cy="134" r="1.5" fill="#22d3ee" fillOpacity="0.65" />
              <circle cx="242" cy="118" r="1.4" fill="#e2e8f0" fillOpacity="0.55" />
              <circle cx="222" cy="228" r="1.8" fill="#8b5cf6" fillOpacity="0.6" />
              <circle cx="76" cy="224" r="1.3" fill="#94a3b8" fillOpacity="0.5" />
              <circle cx="192" cy="54" r="1.4" fill="#22d3ee" fillOpacity="0.55" />
              <circle cx="104" cy="62" r="1.2" fill="#e2e8f0" fillOpacity="0.45" />
            </g>
          </svg>
        </div>

        {/* Restrained bottom telemetry bar */}
        <div className="relative z-10 -mt-5 flex items-center justify-between font-mono text-[11px] tracking-wider text-lab-muted">
          <span>RENDER: SVG/CSS</span>
          <span className="text-lab-cyan/80">3D SLOT READY</span>
        </div>
      </div>
    </div>
  )
}

export default SculptureStage
