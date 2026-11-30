/**
 * DigitalMarketingAnim.tsx
 * Animated monitor showing digital marketing dashboard — no external deps.
 * Pure CSS keyframe animations via inline styles.
 */
import type { ReactNode } from 'react'

export default function DigitalMarketingAnim() {
  return (
    <div className="relative flex items-center justify-center select-none py-4" aria-hidden>
      <style>{`
        @keyframes dmFloat   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes dmFadeUp  { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        @keyframes dmBar1    { from{height:0} to{height:55%} }
        @keyframes dmBar2    { from{height:0} to{height:75%} }
        @keyframes dmBar3    { from{height:0} to{height:45%} }
        @keyframes dmBar4    { from{height:0} to{height:85%} }
        @keyframes dmBar5    { from{height:0} to{height:65%} }
        @keyframes dmPulse   { 0%,100%{opacity:.7;transform:scale(1)} 50%{opacity:1;transform:scale(1.15)} }
        @keyframes dmOrbit   { from{transform:rotate(0deg) translateX(80px) rotate(0deg)} to{transform:rotate(360deg) translateX(80px) rotate(-360deg)} }
        @keyframes dmOrbit2  { from{transform:rotate(120deg) translateX(80px) rotate(-120deg)} to{transform:rotate(480deg) translateX(80px) rotate(-480deg)} }
        @keyframes dmOrbit3  { from{transform:rotate(240deg) translateX(80px) rotate(-240deg)} to{transform:rotate(600deg) translateX(80px) rotate(-600deg)} }
        @keyframes dmOrbit4  { from{transform:rotate(60deg) translateX(118px) rotate(-60deg)} to{transform:rotate(420deg) translateX(118px) rotate(-420deg)} }
        @keyframes dmOrbit5  { from{transform:rotate(180deg) translateX(118px) rotate(-180deg)} to{transform:rotate(540deg) translateX(118px) rotate(-540deg)} }
        @keyframes dmOrbit6  { from{transform:rotate(300deg) translateX(118px) rotate(-300deg)} to{transform:rotate(660deg) translateX(118px) rotate(-660deg)} }
        @keyframes dmLine    { from{stroke-dashoffset:250} to{stroke-dashoffset:0} }
        @keyframes dmDot     { 0%,100%{r:3} 50%{r:5} }
        @keyframes dmGlow    { 0%,100%{box-shadow:0 0 0 0 rgba(1,65,225,.18)} 50%{box-shadow:0 0 0 12px rgba(1,65,225,0)} }
        @keyframes dmRing    { 0%{transform:scale(1);opacity:.5} 100%{transform:scale(2.4);opacity:0} }
      `}</style>

      {/* Floating wrapper — extra padding so orbits aren't clipped */}
      <div style={{ animation: "dmFloat 4s ease-in-out infinite", padding: "60px 70px" }}
        className="relative w-full max-w-[420px]">

        {/* Orbiting icons — positioned relative to the floating wrapper */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <OrbitIcon animName="dmOrbit"  dur="9s"  color="#10b981" label="SEO">
            <text x="12" y="15" textAnchor="middle" fontSize="9" fill="currentColor" fontWeight="bold">SEO</text>
          </OrbitIcon>
          <OrbitIcon animName="dmOrbit2" dur="9s"  color="#f59e0b" label="Email">
            <path d="M4 8l8 5 8-5M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </OrbitIcon>
          <OrbitIcon animName="dmOrbit3" dur="9s"  color="#0141e1" label="Ads">
            <path d="M3 3h7v7H3zm0 11h7v7H3zM14 3h7v7h-7zm0 11h7v7h-7z" fill="currentColor" opacity=".8" />
          </OrbitIcon>
          <OrbitIcon animName="dmOrbit4" dur="13s" color="#e1306c" label="Stats" outer>
            <path d="M4 20V14h4v6H4zm6 0V10h4v10h-4zm6 0V4h4v16h-4Z" fill="currentColor" />
          </OrbitIcon>
          <OrbitIcon animName="dmOrbit5" dur="13s" color="#f59e0b" label="Target" outer>
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="12" cy="12" r="2" fill="currentColor" />
          </OrbitIcon>
          <OrbitIcon animName="dmOrbit6" dur="13s" color="#6366f1" label="Growth" outer>
            <path d="M3 17l5-5 4 4 9-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M17 7h4v4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </OrbitIcon>
        </div>

        {/* ── Monitor shell ── */}
        <div className="relative mx-auto rounded-[1.5rem] p-[3px] shadow-[0_24px_60px_-12px_rgba(1,65,225,.55)]"
          style={{ background: "linear-gradient(135deg,#0141e1,#091b65)" }}>
          <div className="rounded-[1.3rem] bg-[#0a1240] overflow-hidden">

            {/* title bar */}
            <div className="flex items-center gap-1.5 bg-[#07102e] px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400 opacity-80" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400 opacity-80" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400 opacity-80" />
              <span className="ml-3 flex-1 rounded bg-[#ffffff12] px-3 py-0.5 text-[10px] text-white/40 font-mono">dashboard · digital marketing</span>
            </div>

            {/* screen content */}
            <div className="p-4 space-y-3">

              {/* KPI row */}
              <div className="grid grid-cols-3 gap-2" style={{ animation: "dmFadeUp .6s .3s both" }}>
                {[
                  { label: "Reach", val: "2.4M", color: "#0141e1" },
                  { label: "Leads", val: "1,840", color: "#10b981" },
                  { label: "ROI",   val: "318%",  color: "#f59e0b" },
                ].map((k) => (
                  <div key={k.label} className="rounded-xl bg-white/5 p-2.5 text-center" style={{ animation: "dmGlow 2.5s ease-in-out infinite" }}>
                    <div className="font-mono text-[11px] text-white/40 mb-0.5">{k.label}</div>
                    <div className="font-bold text-[15px]" style={{ color: k.color }}>{k.val}</div>
                  </div>
                ))}
              </div>

              {/* Bar chart */}
              <div className="rounded-xl bg-white/5 p-3" style={{ animation: "dmFadeUp .6s .5s both" }}>
                <div className="text-[10px] text-white/40 font-mono mb-2">Campaign Performance</div>
                <div className="flex items-end gap-2 h-16">
                  {[
                    { anim: "dmBar1", color: "#0141e1" },
                    { anim: "dmBar2", color: "#10b981" },
                    { anim: "dmBar3", color: "#f59e0b" },
                    { anim: "dmBar4", color: "#0141e1" },
                    { anim: "dmBar5", color: "#10b981" },
                    { anim: "dmBar2", color: "#f59e0b" },
                    { anim: "dmBar4", color: "#e1306c" },
                  ].map((b, i) => (
                    <div key={i} className="flex-1 rounded-t-md" style={{
                      backgroundColor: b.color,
                      animation: `${b.anim} 1s ${.6 + i * .1}s cubic-bezier(.22,1,.36,1) both`,
                      opacity: .85,
                    }} />
                  ))}
                </div>
              </div>

              {/* Line graph SVG */}
              <div className="rounded-xl bg-white/5 p-3" style={{ animation: "dmFadeUp .6s .8s both" }}>
                <div className="text-[10px] text-white/40 font-mono mb-1">Traffic Growth</div>
                <svg viewBox="0 0 200 50" className="w-full" style={{ height: 50 }}>
                  <defs>
                    <linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0141e1" stopOpacity=".4" />
                      <stop offset="100%" stopColor="#0141e1" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 40 Q30 30 50 25 T100 15 T150 8 T200 3" fill="none" stroke="#0141e1" strokeWidth="2"
                    strokeDasharray="250" style={{ animation: "dmLine 2s 1s ease both" }} />
                  <path d="M0 40 Q30 30 50 25 T100 15 T150 8 T200 3 V50 H0Z" fill="url(#lg1)"
                    style={{ animation: "dmFadeUp 1s 1.2s both" }} />
                  {[[50, 25], [100, 15], [150, 8]].map(([cx, cy], i) => (
                    <circle key={i} cx={cx} cy={cy} r="3" fill="#0141e1"
                      style={{ animation: `dmDot 1.5s ${1.5 + i * .3}s ease-in-out infinite` }} />
                  ))}
                </svg>
              </div>

              {/* Social icons row */}
              <div className="flex justify-around items-center pt-1 pb-0.5" style={{ animation: "dmFadeUp .6s 1s both" }}>
                <SocIcon color="#1877f2" delay="0s">
                  <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8Z" fill="currentColor" />
                </SocIcon>
                <SocIcon color="#e1306c" delay=".15s">
                  <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </SocIcon>
                <SocIcon color="#0a66c2" delay=".3s">
                  <path d="M5 9h4v11H5V9Zm2-5a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm4 5h4v1.5c.6-1 2-1.8 3.5-1.8 3.5 0 4.5 2.2 4.5 5.3V20h-4v-5.2c0-1.3-.5-2.3-1.8-2.3S15 13.5 15 14.8V20h-4V9Z" fill="currentColor" />
                </SocIcon>
                <SocIcon color="#ff0000" delay=".45s">
                  <path d="M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8Zm7 1.5v5l4.5-2.5L10 9.5Z" fill="currentColor" />
                </SocIcon>
                <SocIcon color="#ea4335" delay=".6s">
                  <path d="M21 12.2c0-.7-.1-1.4-.2-2H12v3.8h5a4.3 4.3 0 0 1-1.8 2.8v2.3h2.9C19.9 17.5 21 15 21 12.2Z" fill="#4285f4" />
                  <path d="M12 22c2.5 0 4.6-.8 6.1-2.2l-2.9-2.3c-.8.6-1.9.9-3.2.9-2.5 0-4.6-1.7-5.3-3.9H3.6v2.4A9 9 0 0 0 12 22Z" fill="#34a853" />
                  <path d="M6.7 14.6A5.5 5.5 0 0 1 6.4 13c0-.6.1-1.1.3-1.6V9H3.6A9 9 0 0 0 3 13c0 1.4.3 2.8.6 4l3.1-2.4Z" fill="#fbbc05" />
                  <path d="M12 7.5c1.4 0 2.6.5 3.6 1.4l2.7-2.7A9 9 0 0 0 12 4a9 9 0 0 0-8.4 5l3.1 2.4C7.4 9.1 9.5 7.5 12 7.5Z" fill="#ea4335" />
                </SocIcon>
              </div>

            </div>
          </div>
        </div>

        {/* Monitor stand */}
        <div className="mx-auto mt-0 w-10 h-4 bg-gradient-to-b from-[#1a2a80] to-[#0d1b65] rounded-b-sm" />
        <div className="mx-auto w-20 h-2 rounded-full bg-gradient-to-r from-transparent via-[#1a2a80] to-transparent" />

        {/* Floating tags */}
        <div className="absolute rounded-full px-2.5 py-1 text-[10px] font-bold text-white"
          style={{ background: "#10b981", top: 50, right: -10, animation: "dmFadeUp .6s .4s both, dmPulse 2.5s .4s ease-in-out infinite" }}>
          +318% ROI
        </div>
        <div className="absolute rounded-full px-2.5 py-1 text-[10px] font-bold text-white"
          style={{ background: "#0141e1", bottom: 50, left: -10, animation: "dmFadeUp .6s .7s both, dmPulse 2.5s .7s ease-in-out infinite" }}>
          2.4M Reach
        </div>

      </div>
    </div>
  )
}

function SocIcon({ color, delay, children }: { color: string; delay: string; children: ReactNode }) {
  return (
    <div style={{ animation: `dmPulse 2s ${delay} ease-in-out infinite` }}
      className="flex items-center justify-center rounded-xl w-9 h-9 bg-white/10">
      <svg viewBox="0 0 24 24" className="w-5 h-5" style={{ color }} aria-hidden>{children}</svg>
    </div>
  )
}

function OrbitIcon({ animName, dur, color, label, children, outer = false }: {
  animName: string; dur: string; color: string; label: string; children: ReactNode; outer?: boolean
}) {
  const size = outer ? 34 : 30
  return (
    <div style={{ position: "absolute", animation: `${animName} ${dur} linear infinite` }}>
      <div style={{ width: size, height: size, borderRadius: "50%", background: color + "22", border: `1.5px solid ${color}55`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 10px 2px ${color}44` }}
        title={label}>
        <svg viewBox="0 0 24 24" style={{ width: size * .55, height: size * .55, color }} aria-hidden>{children}</svg>
      </div>
    </div>
  )
}
