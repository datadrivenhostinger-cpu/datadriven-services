/**
 * ServiceHeroAnim.tsx
 * Path-based animated hero visuals for every service page.
 * Pure CSS keyframes — no external animation libraries.
 */
import type { ReactNode } from 'react'

/* ─────────────────────────── shared CSS ─────────────────────────── */
const BASE_CSS = `
@keyframes saFloat  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
@keyframes saFadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
@keyframes saPulse  { 0%,100%{opacity:.6;transform:scale(1)} 50%{opacity:1;transform:scale(1.15)} }
@keyframes saSpinCW { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
@keyframes saSpinCC { from{transform:rotate(0deg)} to{transform:rotate(-360deg)} }
@keyframes saBar1   { from{height:0} to{height:55%} }
@keyframes saBar2   { from{height:0} to{height:78%} }
@keyframes saBar3   { from{height:0} to{height:42%} }
@keyframes saBar4   { from{height:0} to{height:88%} }
@keyframes saBar5   { from{height:0} to{height:65%} }
@keyframes saDraw   { from{stroke-dashoffset:300} to{stroke-dashoffset:0} }
@keyframes saBlink  { 0%,100%{opacity:1} 50%{opacity:0} }
@keyframes saSlide  { from{transform:translateX(-40px);opacity:0} to{transform:translateX(0);opacity:1} }
@keyframes saRing   { 0%{transform:scale(1);opacity:.7} 100%{transform:scale(2.2);opacity:0} }
@keyframes saType   { from{width:0} to{width:100%} }
@keyframes saOrb1   { from{transform:rotate(0deg) translateX(72px) rotate(0deg)}   to{transform:rotate(360deg) translateX(72px) rotate(-360deg)} }
@keyframes saOrb2   { from{transform:rotate(120deg) translateX(72px) rotate(-120deg)} to{transform:rotate(480deg) translateX(72px) rotate(-480deg)} }
@keyframes saOrb3   { from{transform:rotate(240deg) translateX(72px) rotate(-240deg)} to{transform:rotate(600deg) translateX(72px) rotate(-600deg)} }
@keyframes saEnv    { 0%{transform:translateY(0) translateX(0) rotate(0deg);opacity:1} 100%{transform:translateY(-80px) translateX(30px) rotate(20deg);opacity:0} }
@keyframes saEnv2   { 0%{transform:translateY(0) translateX(0) rotate(0deg);opacity:1} 100%{transform:translateY(-60px) translateX(-40px) rotate(-15deg);opacity:0} }
@keyframes saCount  { from{opacity:0} to{opacity:1} }
@keyframes saGlow   { 0%,100%{box-shadow:0 0 0 0 rgba(1,65,225,.2)} 50%{box-shadow:0 0 0 14px rgba(1,65,225,0)} }
@keyframes saFloat2 { 0%,100%{transform:translateY(0) translateX(0)} 33%{transform:translateY(-6px) translateX(4px)} 66%{transform:translateY(4px) translateX(-3px)} }
@keyframes saWave   { 0%,100%{transform:scaleY(1)} 50%{transform:scaleY(1.6)} }
@keyframes saNetwork{ 0%{stroke-dashoffset:60} to{stroke-dashoffset:0} }
@keyframes saFunnel { from{transform:scaleX(0);opacity:0} to{transform:scaleX(1);opacity:1} }
`

/* ─────────────────────────── primitives ─────────────────────────── */
function Wrap({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex items-center justify-center select-none py-4" aria-hidden>
      <style>{BASE_CSS}</style>
      <div style={{ animation: 'saFloat 4s ease-in-out infinite' }} className="relative w-full max-w-[400px]">
        {children}
      </div>
    </div>
  )
}

function Screen({ children, accent = '#0141e1' }: { children: ReactNode; accent?: string }) {
  return (
    <div className="relative mx-auto rounded-[1.4rem] p-[3px] shadow-[0_20px_56px_-10px_rgba(1,65,225,.5)]"
      style={{ background: `linear-gradient(135deg,${accent}88,#091b6588)` }}>
      <div className="rounded-[1.15rem] bg-[#0a1240] overflow-hidden">
        <div className="flex items-center gap-1.5 bg-[#07102e] px-4 py-2">
          <span className="h-2 w-2 rounded-full bg-red-400 opacity-70" />
          <span className="h-2 w-2 rounded-full bg-yellow-400 opacity-70" />
          <span className="h-2 w-2 rounded-full bg-green-400 opacity-70" />
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  )
}

function OrbBadge({ anim, dur, color, children }: { anim: string; dur: string; color: string; children: ReactNode }) {
  return (
    <div style={{ position: 'absolute', animation: `${anim} ${dur} linear infinite` }}>
      <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 10px 2px ${color}55` }}>
        <svg viewBox="0 0 24 24" style={{ width: 16, height: 16, color }} fill="currentColor" aria-hidden>{children}</svg>
      </div>
    </div>
  )
}

function Tag({ text, color = '#0141e1', delay = '0s', top = 0, left = 0 }: { text: string; color?: string; delay?: string; top?: number; left?: number }) {
  return (
    <div className="absolute rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
      style={{ background: color, top, left, animation: `saFadeUp .6s ${delay} both, saPulse 2.5s ${delay} ease-in-out infinite` }}>
      {text}
    </div>
  )
}

function Bar({ pct, color, delay }: { pct: string; color: string; delay: string }) {
  return <div className="flex-1 rounded-t" style={{ height: pct, background: color, animation: `saFadeUp .7s ${delay} both`, opacity: .85 }} />
}

/* ─────────────────────── individual animations ─────────────────────── */

// 1. Email Marketing
function EmailMarketingAnim() {
  return (
    <Wrap>
      <Screen>
        <div style={{ animation: 'saFadeUp .5s .2s both' }} className="text-[10px] text-white/40 font-mono mb-2">Email Dashboard</div>
        {/* Inbox rows */}
        {[
          { from: 'Karthik S.', sub: 'Campaign Results — 42% open rate', dot: '#10b981', delay: '.3s' },
          { from: 'Priya M.', sub: 'Weekly Newsletter — Live', dot: '#0141e1', delay: '.5s' },
          { from: 'DataDriven', sub: 'Welcome sequence — Step 3/5', dot: '#f59e0b', delay: '.7s' },
          { from: 'Campaign Bot', sub: 'Automation triggered ✓', dot: '#10b981', delay: '.9s' },
        ].map((r) => (
          <div key={r.from} style={{ animation: `saSlide .5s ${r.delay} both` }}
            className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2 mb-2">
            <span className="h-2 w-2 rounded-full flex-shrink-0" style={{ background: r.dot }} />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-white/80 truncate">{r.from}</div>
              <div className="text-[10px] text-white/40 truncate">{r.sub}</div>
            </div>
          </div>
        ))}
        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 mt-3" style={{ animation: 'saFadeUp .6s 1.1s both' }}>
          {[{ l: 'Open Rate', v: '42%', c: '#10b981' }, { l: 'CTR', v: '8.3%', c: '#0141e1' }, { l: 'Delivered', v: '99%', c: '#f59e0b' }].map((k) => (
            <div key={k.l} className="rounded-lg bg-white/5 p-2 text-center">
              <div className="text-[9px] text-white/40">{k.l}</div>
              <div className="font-bold text-[13px]" style={{ color: k.c }}>{k.v}</div>
            </div>
          ))}
        </div>
      </Screen>
      {/* Floating envelopes */}
      <div className="absolute top-6 right-0" style={{ animation: 'saEnv 2.5s 0s ease-in-out infinite' }}>
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 6l8 5 8-5M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" />
        </svg>
      </div>
      <div className="absolute top-16 right-4" style={{ animation: 'saEnv2 2.5s .8s ease-in-out infinite' }}>
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 6l8 5 8-5M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" />
        </svg>
      </div>
    </Wrap>
  )
}

// 2. Outbound Email Marketing
function OutboundEmailAnim() {
  return (
    <Wrap>
      <Screen accent="#0141e1">
        <div className="text-[10px] text-white/40 font-mono mb-3" style={{ animation: 'saFadeUp .5s .2s both' }}>Outbound Sequence</div>
        {/* Pipeline steps */}
        {[
          { step: '01', label: 'Prospect List', status: 'Done', color: '#10b981', delay: '.3s' },
          { step: '02', label: 'Cold Email Sent', status: 'Sending…', color: '#0141e1', delay: '.5s' },
          { step: '03', label: 'Follow Up #1', status: 'Scheduled', color: '#f59e0b', delay: '.7s' },
          { step: '04', label: 'Reply & Convert', status: 'Pending', color: '#6366f1', delay: '.9s' },
        ].map((s) => (
          <div key={s.step} style={{ animation: `saSlide .5s ${s.delay} both` }}
            className="flex items-center gap-3 mb-2.5">
            <span className="font-mono text-[10px] text-white/40 w-5">{s.step}</span>
            <div className="flex-1 h-1.5 rounded-full bg-white/10">
              <div className="h-full rounded-full" style={{ width: s.status === 'Done' ? '100%' : s.status === 'Sending…' ? '55%' : s.status === 'Scheduled' ? '30%' : '10%', background: s.color, transition: 'width 1s ease' }} />
            </div>
            <span className="text-[9px] font-mono" style={{ color: s.color }}>{s.status}</span>
          </div>
        ))}
        <div className="mt-3 rounded-xl bg-[#0141e120] border border-[#0141e140] p-2.5" style={{ animation: 'saFadeUp .6s 1.1s both' }}>
          <div className="text-[10px] text-white/40 mb-1">Emails Sent Today</div>
          <div className="font-bold text-[18px] text-[#0141e1]">1,284</div>
          <div className="text-[9px] text-emerald-400">↑ 23% vs yesterday</div>
        </div>
      </Screen>
      <Tag text="Cold Outreach" color="#0141e1" delay=".4s" top={-14} left={20} />
      <Tag text="12% Reply Rate" color="#10b981" delay=".8s" top={-14} left={150} />
    </Wrap>
  )
}

// 3. Inbound Email Marketing
function InboundEmailAnim() {
  return (
    <Wrap>
      <Screen accent="#10b981">
        <div className="text-[10px] text-white/40 font-mono mb-2" style={{ animation: 'saFadeUp .5s .2s both' }}>Inbound Funnel</div>
        {/* Funnel visual */}
        <div className="flex flex-col items-center gap-1 mb-3" style={{ animation: 'saFadeUp .6s .4s both' }}>
          {[
            { label: 'Website Visitors', w: '100%', color: '#6366f1', n: '12,400' },
            { label: 'Lead Magnet Download', w: '72%', color: '#0141e1', n: '8,928' },
            { label: 'Email Subscribers', w: '48%', color: '#10b981', n: '5,952' },
            { label: 'Qualified Leads', w: '28%', color: '#f59e0b', n: '3,472' },
            { label: 'Customers', w: '14%', color: '#ef4444', n: '1,736' },
          ].map((f, i) => (
            <div key={f.label} className="w-full flex flex-col items-center" style={{ animation: `saFunnel .6s ${.4 + i * .15}s both` }}>
              <div className="rounded text-[9px] text-white/70 py-1 text-center font-mono" style={{ width: f.w, background: f.color + '33', borderLeft: `3px solid ${f.color}` }}>
                {f.label} — <span style={{ color: f.color }}>{f.n}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-lg bg-white/5 p-2 text-center" style={{ animation: 'saGlow 2s ease-in-out infinite' }}>
          <div className="text-[9px] text-white/40">Conversion Rate</div>
          <div className="font-bold text-[16px] text-emerald-400">14.0%</div>
        </div>
      </Screen>
      <Tag text="Automated Flows" color="#10b981" delay=".3s" top={-14} left={30} />
    </Wrap>
  )
}

// 4. LinkedIn Marketing
function LinkedInAnim() {
  return (
    <Wrap>
      <Screen accent="#0a66c2">
        {/* Profile card */}
        <div className="rounded-xl bg-[#0a66c218] border border-[#0a66c244] p-3 mb-3" style={{ animation: 'saFadeUp .5s .2s both' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0a66c2] to-[#0141e1] flex items-center justify-center font-bold text-white text-[14px]">DD</div>
            <div>
              <div className="font-semibold text-white text-[12px]">DataDriven Services</div>
              <div className="text-[10px] text-white/50">Digital Marketing Agency · Chennai</div>
            </div>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {[{ l: 'Followers', v: '8.2K', c: '#0a66c2' }, { l: 'Impressions', v: '48K', c: '#10b981' }, { l: 'Connections', v: '2.1K', c: '#f59e0b' }].map((k) => (
              <div key={k.l} className="rounded-lg bg-white/5 p-1.5 text-center">
                <div className="font-bold text-[12px]" style={{ color: k.c }}>{k.v}</div>
                <div className="text-[8px] text-white/40">{k.l}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Connection requests */}
        <div className="text-[10px] text-white/40 font-mono mb-1.5" style={{ animation: 'saFadeUp .5s .6s both' }}>New Connections</div>
        {['CEO · TechCorp', 'CMO · StartupHub', 'Director · B2B Inc'].map((n, i) => (
          <div key={n} style={{ animation: `saSlide .5s ${.7 + i * .15}s both` }}
            className="flex items-center gap-2 mb-1.5">
            <div className="w-6 h-6 rounded-full bg-[#0a66c255] flex items-center justify-center text-[9px] text-white font-bold">{n[0]}</div>
            <span className="text-[10px] text-white/70 flex-1">{n}</span>
            <span className="text-[9px] text-[#0a66c2] font-semibold">Connect</span>
          </div>
        ))}
      </Screen>
      {/* LinkedIn icon orbiting */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <OrbBadge anim="saOrb1" dur="8s" color="#0a66c2">
          <path d="M5 9h4v11H5V9Zm2-5a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm4 5h4v1.5c.6-1 2-1.8 3.5-1.8 3.5 0 4.5 2.2 4.5 5.3V20h-4v-5.2c0-1.3-.5-2.3-1.8-2.3S15 13.5 15 14.8V20h-4V9Z" />
        </OrbBadge>
        <OrbBadge anim="saOrb2" dur="8s" color="#10b981">
          <path d="M17 7l-10 10M7 7h10v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
        </OrbBadge>
        <OrbBadge anim="saOrb3" dur="8s" color="#f59e0b">
          <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </OrbBadge>
      </div>
    </Wrap>
  )
}

// 5. Organic Social Media Marketing
function OrganicSocialAnim() {
  return (
    <Wrap>
      <Screen accent="#e1306c">
        <div className="text-[10px] text-white/40 font-mono mb-2" style={{ animation: 'saFadeUp .4s .2s both' }}>Social Feed</div>
        {/* Post cards */}
        {[
          { platform: 'Instagram', icon: '📸', engagement: '4.2K likes', color: '#e1306c', delay: '.3s' },
          { platform: 'Facebook', icon: '👍', engagement: '1.8K shares', color: '#1877f2', delay: '.5s' },
          { platform: 'Twitter/X', icon: '🔁', engagement: '920 retweets', color: '#1da1f2', delay: '.7s' },
        ].map((p) => (
          <div key={p.platform} style={{ animation: `saSlide .5s ${p.delay} both` }}
            className="flex items-center gap-2 rounded-xl bg-white/5 p-2.5 mb-2">
            <span className="text-[16px]">{p.icon}</span>
            <div className="flex-1">
              <div className="text-[11px] font-semibold text-white/80">{p.platform}</div>
              <div className="text-[10px]" style={{ color: p.color }}>{p.engagement}</div>
            </div>
            <div className="h-1.5 w-16 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full rounded-full" style={{ width: '75%', background: p.color }} />
            </div>
          </div>
        ))}
        {/* Growth bars */}
        <div className="mt-2 rounded-xl bg-white/5 p-3" style={{ animation: 'saFadeUp .6s .9s both' }}>
          <div className="text-[9px] text-white/40 mb-1.5">Organic Reach Growth</div>
          <div className="flex items-end gap-1.5 h-10">
            {['saBar3','saBar1','saBar4','saBar2','saBar5','saBar2','saBar4'].map((a, i) => (
              <div key={i} className="flex-1 rounded-t" style={{ animation: `${a} .8s ${.9 + i * .08}s both`, background: i % 2 ? '#e1306c' : '#1877f2', opacity: .8 }} />
            ))}
          </div>
        </div>
      </Screen>
      <Tag text="❤️ 4.2K" color="#e1306c" delay=".3s" top={-10} left={10} />
      <Tag text="↗ Organic" color="#10b981" delay=".6s" top={-10} left={110} />
    </Wrap>
  )
}

// 6. Social Media Ads
function SocialAdsAnim() {
  return (
    <Wrap>
      <Screen accent="#f59e0b">
        <div className="text-[10px] text-white/40 font-mono mb-2" style={{ animation: 'saFadeUp .4s .2s both' }}>Ad Campaign Manager</div>
        {/* Ad preview */}
        <div className="rounded-xl bg-gradient-to-br from-[#0141e122] to-[#10b98122] border border-white/10 p-3 mb-3" style={{ animation: 'saFadeUp .5s .3s both' }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-5 h-5 rounded bg-[#1877f2] flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-3 h-3" fill="white"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8Z"/></svg>
            </div>
            <span className="text-[9px] text-white/50">Sponsored</span>
          </div>
          <div className="text-[11px] text-white/80 font-semibold">Boost Your Business Today →</div>
          <div className="text-[9px] text-white/40 mt-0.5">Reach 50K+ targeted customers</div>
        </div>
        {/* Campaign metrics */}
        <div className="grid grid-cols-2 gap-2 mb-2" style={{ animation: 'saFadeUp .6s .6s both' }}>
          {[{ l: 'Budget', v: '₹25,000', c: '#f59e0b' }, { l: 'ROAS', v: '4.8×', c: '#10b981' }, { l: 'CPL', v: '₹89', c: '#0141e1' }, { l: 'Clicks', v: '8,420', c: '#e1306c' }].map((k) => (
            <div key={k.l} className="rounded-lg bg-white/5 p-2">
              <div className="text-[9px] text-white/40">{k.l}</div>
              <div className="font-bold text-[13px]" style={{ color: k.c }}>{k.v}</div>
            </div>
          ))}
        </div>
        {/* Targeting rings */}
        <div className="flex justify-center" style={{ animation: 'saFadeUp .6s .9s both' }}>
          <div className="relative w-16 h-16 flex items-center justify-center">
            {[{ r: 28, op: .2, dur: '2s' }, { r: 20, op: .35, dur: '2.5s' }, { r: 12, op: .6, dur: '3s' }].map((c, i) => (
              <div key={i} className="absolute rounded-full border-2 border-[#f59e0b]"
                style={{ width: c.r * 2, height: c.r * 2, opacity: c.op, animation: `saRing ${c.dur} ${i * .4}s ease-out infinite` }} />
            ))}
            <span className="text-[14px]">🎯</span>
          </div>
        </div>
      </Screen>
      <Tag text="ROAS 4.8×" color="#10b981" delay=".4s" top={-14} left={20} />
      <Tag text="Targeted Ads" color="#f59e0b" delay=".7s" top={-14} left={130} />
    </Wrap>
  )
}

// 7. SEO
function SeoAnim() {
  return (
    <Wrap>
      <Screen accent="#10b981">
        <div className="text-[10px] text-white/40 font-mono mb-2" style={{ animation: 'saFadeUp .4s .2s both' }}>Search Rankings</div>
        {/* SERP results */}
        {[
          { rank: '#1', kw: 'Digital Marketing Chennai', url: 'datadriven-services.co.in', color: '#10b981', delay: '.3s' },
          { rank: '#2', kw: 'SEO Agency Chennai', url: 'datadriven-services.co.in', color: '#0141e1', delay: '.5s' },
          { rank: '#3', kw: 'Lead Generation Services', url: 'datadriven-services.co.in', color: '#f59e0b', delay: '.7s' },
        ].map((r) => (
          <div key={r.kw} style={{ animation: `saSlide .5s ${r.delay} both` }}
            className="flex items-start gap-2.5 rounded-xl bg-white/5 p-2.5 mb-2">
            <span className="font-bold text-[14px] w-7 text-center" style={{ color: r.color }}>{r.rank}</span>
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-white/80 truncate">{r.kw}</div>
              <div className="text-[9px] text-emerald-400 truncate">{r.url}</div>
            </div>
            <span className="text-[9px] text-white/30 ml-auto">↑</span>
          </div>
        ))}
        {/* DA/PA */}
        <div className="grid grid-cols-3 gap-2 mt-2" style={{ animation: 'saFadeUp .6s .9s both' }}>
          {[{ l: 'Domain Auth', v: '68', c: '#10b981' }, { l: 'Backlinks', v: '4.2K', c: '#0141e1' }, { l: 'Keywords', v: '1,840', c: '#f59e0b' }].map((k) => (
            <div key={k.l} className="rounded-lg bg-white/5 p-1.5 text-center">
              <div className="font-bold text-[13px]" style={{ color: k.c }}>{k.v}</div>
              <div className="text-[8px] text-white/40">{k.l}</div>
            </div>
          ))}
        </div>
      </Screen>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <OrbBadge anim="saOrb1" dur="10s" color="#10b981"><path d="M11 3a8 8 0 1 0 0 16A8 8 0 0 0 11 3Zm10 10-3-3" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/></OrbBadge>
        <OrbBadge anim="saOrb2" dur="10s" color="#f59e0b"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8Z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/></OrbBadge>
        <OrbBadge anim="saOrb3" dur="10s" color="#0141e1"><path d="M3 17l5-5 4 4 9-9" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/></OrbBadge>
      </div>
    </Wrap>
  )
}

// 8. Search Engine Marketing (PPC/Google Ads)
function SemAnim() {
  return (
    <Wrap>
      <Screen accent="#4285f4">
        <div className="text-[10px] text-white/40 font-mono mb-2" style={{ animation: 'saFadeUp .4s .2s both' }}>Google Ads Dashboard</div>
        {/* Ad auction */}
        <div className="rounded-xl bg-[#4285f420] border border-[#4285f440] p-3 mb-3" style={{ animation: 'saFadeUp .5s .3s both' }}>
          <div className="flex items-center gap-1.5 mb-1">
            <span className="text-[9px] font-bold text-white/40 bg-[#4285f4] rounded px-1">Ad</span>
            <span className="text-[10px] text-[#4285f4]">datadriven-services.co.in</span>
          </div>
          <div className="text-[11px] font-semibold text-white/80">Best Digital Marketing Agency in Chennai</div>
          <div className="text-[9px] text-white/40 mt-0.5">Lead Generation · ROI-Focused · Free Consultation</div>
        </div>
        {/* Bid metrics */}
        <div className="space-y-1.5 mb-3" style={{ animation: 'saFadeUp .6s .5s both' }}>
          {[{ l: 'Quality Score', v: 9.2, max: 10, c: '#10b981' }, { l: 'Ad Rank', v: 7.8, max: 10, c: '#4285f4' }, { l: 'Impression Share', v: 8.5, max: 10, c: '#f59e0b' }].map((m) => (
            <div key={m.l} className="flex items-center gap-2">
              <span className="text-[9px] text-white/40 w-24 shrink-0">{m.l}</span>
              <div className="flex-1 h-1.5 rounded-full bg-white/10">
                <div className="h-full rounded-full" style={{ width: `${(m.v / m.max) * 100}%`, background: m.c, animation: 'saFunnel .8s .5s both' }} />
              </div>
              <span className="text-[10px] font-bold w-7 text-right" style={{ color: m.c }}>{m.v}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2" style={{ animation: 'saFadeUp .6s .8s both' }}>
          {[{ l: 'CPC', v: '₹24', c: '#4285f4' }, { l: 'CTR', v: '11.4%', c: '#10b981' }].map((k) => (
            <div key={k.l} className="rounded-lg bg-white/5 p-2 text-center">
              <div className="font-bold text-[14px]" style={{ color: k.c }}>{k.v}</div>
              <div className="text-[9px] text-white/40">{k.l}</div>
            </div>
          ))}
        </div>
      </Screen>
      <Tag text="Quality Score 9.2" color="#10b981" delay=".3s" top={-14} left={10} />
    </Wrap>
  )
}

// 9. Content Marketing
function ContentMarketingAnim() {
  return (
    <Wrap>
      <Screen accent="#6366f1">
        <div className="text-[10px] text-white/40 font-mono mb-2" style={{ animation: 'saFadeUp .4s .2s both' }}>Content Calendar</div>
        {/* Content types */}
        {[
          { type: '📝 Blog Post', topic: 'Top 10 SEO Tips for 2025', status: 'Published', c: '#10b981', delay: '.3s' },
          { type: '🎥 Video', topic: 'How to Generate B2B Leads', status: 'In Review', c: '#f59e0b', delay: '.5s' },
          { type: '📧 Newsletter', topic: 'Digital Marketing Digest', status: 'Scheduled', c: '#6366f1', delay: '.7s' },
          { type: '📊 Infographic', topic: 'Email Marketing Stats 2025', status: 'Draft', c: '#e1306c', delay: '.9s' },
        ].map((c) => (
          <div key={c.type} style={{ animation: `saSlide .5s ${c.delay} both` }}
            className="flex items-center gap-2 rounded-xl bg-white/5 p-2 mb-1.5">
            <span className="text-[12px] w-5">{c.type.split(' ')[0]}</span>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] text-white/70 truncate">{c.topic}</div>
            </div>
            <span className="text-[9px] rounded-full px-1.5 py-0.5 font-semibold" style={{ background: c.c + '22', color: c.c }}>{c.status}</span>
          </div>
        ))}
        {/* Stats */}
        <div className="grid grid-cols-3 gap-1.5 mt-2" style={{ animation: 'saFadeUp .6s 1s both' }}>
          {[{ l: 'Articles', v: '48', c: '#6366f1' }, { l: 'Avg. Read', v: '4:12', c: '#10b981' }, { l: 'Shares', v: '12K', c: '#f59e0b' }].map((k) => (
            <div key={k.l} className="rounded-lg bg-white/5 p-1.5 text-center">
              <div className="font-bold text-[13px]" style={{ color: k.c }}>{k.v}</div>
              <div className="text-[8px] text-white/40">{k.l}</div>
            </div>
          ))}
        </div>
      </Screen>
    </Wrap>
  )
}

// 10. Webinar Marketing
function WebinarAnim() {
  return (
    <Wrap>
      <Screen accent="#6366f1">
        {/* Webinar screen */}
        <div className="rounded-xl bg-gradient-to-br from-[#1a1a4e] to-[#0d1b65] p-3 mb-3" style={{ animation: 'saFadeUp .5s .2s both' }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9px] font-bold text-red-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 inline-block" style={{ animation: 'saBlink 1s infinite' }} />
              LIVE
            </span>
            <span className="text-[9px] text-white/40">👁 1,284 watching</span>
          </div>
          {/* Presenter placeholder */}
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0141e1] to-[#6366f1] flex items-center justify-center font-bold text-white text-[11px]">K</div>
            <div>
              <div className="text-[11px] font-semibold text-white/80">Karthik S.</div>
              <div className="text-[9px] text-white/40">DataDriven CEO</div>
            </div>
          </div>
          <div className="text-[10px] font-semibold text-[#6366f1]">B2B Lead Generation Masterclass 2025</div>
        </div>
        {/* Chat messages */}
        <div className="space-y-1.5" style={{ animation: 'saFadeUp .6s .6s both' }}>
          {[
            { user: 'Priya', msg: 'Amazing insights! 🔥', delay: '.6s' },
            { user: 'Rahul', msg: 'When is next session?', delay: '.8s' },
            { user: 'Meena', msg: 'Very helpful! Thank you', delay: '1s' },
          ].map((c) => (
            <div key={c.user} style={{ animation: `saSlide .4s ${c.delay} both` }}
              className="flex items-center gap-2 text-[10px]">
              <span className="font-bold text-[#6366f1]">{c.user}:</span>
              <span className="text-white/60">{c.msg}</span>
            </div>
          ))}
        </div>
        {/* Stats */}
        <div className="grid grid-cols-3 gap-1.5 mt-3" style={{ animation: 'saFadeUp .6s 1s both' }}>
          {[{ l: 'Registrants', v: '2.4K', c: '#6366f1' }, { l: 'Attended', v: '82%', c: '#10b981' }, { l: 'Leads', v: '340', c: '#f59e0b' }].map((k) => (
            <div key={k.l} className="rounded-lg bg-white/5 p-1.5 text-center">
              <div className="font-bold text-[12px]" style={{ color: k.c }}>{k.v}</div>
              <div className="text-[8px] text-white/40">{k.l}</div>
            </div>
          ))}
        </div>
      </Screen>
      <Tag text="🔴 LIVE" color="#ef4444" delay=".2s" top={-14} left={20} />
      <Tag text="1,284 Watching" color="#6366f1" delay=".5s" top={-14} left={90} />
    </Wrap>
  )
}

// 11. Video Marketing
function VideoMarketingAnim() {
  return (
    <Wrap>
      <Screen accent="#ef4444">
        {/* Video player */}
        <div className="rounded-xl bg-black aspect-video flex items-center justify-center mb-3 relative overflow-hidden" style={{ animation: 'saFadeUp .5s .2s both' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a0a0a] to-[#0a0a1a]" />
          {/* Play button */}
          <div className="relative z-10 w-12 h-12 rounded-full bg-[#ef4444] flex items-center justify-center shadow-[0_0_20px_#ef4444aa]"
            style={{ animation: 'saPulse 2s ease-in-out infinite' }}>
            <svg viewBox="0 0 24 24" className="w-6 h-6 ml-1" fill="white"><path d="M5 3l14 9-14 9V3Z"/></svg>
          </div>
          {/* Progress bar */}
          <div className="absolute bottom-2 left-2 right-2">
            <div className="h-1 rounded-full bg-white/20">
              <div className="h-full w-[62%] rounded-full bg-[#ef4444]" style={{ animation: 'saFunnel 2s .5s both' }} />
            </div>
          </div>
        </div>
        {/* Video stats */}
        <div className="grid grid-cols-3 gap-2 mb-3" style={{ animation: 'saFadeUp .6s .5s both' }}>
          {[{ l: 'Views', v: '128K', c: '#ef4444' }, { l: 'Watch Time', v: '4:42', c: '#f59e0b' }, { l: 'Shares', v: '3.2K', c: '#10b981' }].map((k) => (
            <div key={k.l} className="rounded-lg bg-white/5 p-2 text-center">
              <div className="font-bold text-[13px]" style={{ color: k.c }}>{k.v}</div>
              <div className="text-[8px] text-white/40">{k.l}</div>
            </div>
          ))}
        </div>
        {/* Platform icons */}
        <div className="flex justify-around" style={{ animation: 'saFadeUp .6s .8s both' }}>
          {[{ bg: '#ff0000', icon: '▶', label: 'YouTube' }, { bg: '#e1306c', icon: '📹', label: 'Instagram' }, { bg: '#1877f2', icon: '📺', label: 'Facebook' }].map((p) => (
            <div key={p.label} className="flex flex-col items-center gap-1">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center text-[14px] text-white" style={{ background: p.bg, animation: 'saPulse 2s ease-in-out infinite' }}>{p.icon}</div>
              <span className="text-[8px] text-white/40">{p.label}</span>
            </div>
          ))}
        </div>
      </Screen>
      <Tag text="128K Views" color="#ef4444" delay=".3s" top={-14} left={20} />
    </Wrap>
  )
}

// 12. Graphic Design
function GraphicDesignAnim() {
  return (
    <Wrap>
      <Screen accent="#f59e0b">
        {/* Design canvas */}
        <div className="rounded-xl bg-white/5 p-3 mb-3 relative" style={{ animation: 'saFadeUp .5s .2s both' }}>
          <div className="text-[9px] text-white/40 mb-2">Design Canvas</div>
          {/* Color palette */}
          <div className="flex gap-1.5 mb-3">
            {['#0141e1','#10b981','#f59e0b','#e1306c','#6366f1','#091b65'].map((c) => (
              <div key={c} className="w-6 h-6 rounded-lg shadow-sm" style={{ background: c, animation: `saPulse 2s ${Math.random().toFixed(1)}s ease-in-out infinite` }} />
            ))}
          </div>
          {/* Shapes */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-[#0141e1] opacity-80" style={{ animation: 'saFloat2 3s ease-in-out infinite' }} />
            <div className="w-10 h-10 bg-[#10b981] opacity-80 rotate-45" style={{ animation: 'saFloat2 3.5s .5s ease-in-out infinite' }} />
            <div className="w-0 h-0 border-l-[16px] border-l-transparent border-b-[28px] border-b-[#f59e0b] border-r-[16px] border-r-transparent opacity-80" style={{ animation: 'saFloat2 4s 1s ease-in-out infinite' }} />
          </div>
          {/* Typography */}
          <div className="font-bold text-[18px] text-white/80" style={{ fontFamily: 'serif' }}>Aa Bb</div>
          <div className="text-[11px] text-white/40">Typography · Layout · Brand</div>
        </div>
        {/* Tools */}
        <div className="flex gap-2 justify-center" style={{ animation: 'saFadeUp .6s .7s both' }}>
          {['✏️','🎨','📐','✂️','🖼️'].map((t, i) => (
            <div key={t} className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-[14px]"
              style={{ animation: `saPulse 2s ${i * .3}s ease-in-out infinite` }}>{t}</div>
          ))}
        </div>
      </Screen>
      <Tag text="Brand Identity" color="#f59e0b" delay=".3s" top={-14} left={20} />
      <Tag text="Creative Design" color="#6366f1" delay=".6s" top={-14} left={140} />
    </Wrap>
  )
}

// 13. Web Development
function WebDevAnim() {
  return (
    <Wrap>
      <Screen accent="#10b981">
        {/* Code editor */}
        <div className="rounded-xl bg-[#0d1117] p-3 mb-3 font-mono text-[10px]" style={{ animation: 'saFadeUp .5s .2s both' }}>
          <div className="text-white/30 mb-1">{'// DataDriven Website'}</div>
          <div style={{ animation: 'saSlide .5s .3s both' }}><span className="text-[#79c0ff]">const</span> <span className="text-[#e3b341]">site</span> <span className="text-white/60">= {'{'}</span></div>
          <div style={{ animation: 'saSlide .5s .5s both' }} className="ml-4"><span className="text-[#7ee787]">fast</span><span className="text-white/60">: </span><span className="text-[#79c0ff]">true</span><span className="text-white/40">,</span></div>
          <div style={{ animation: 'saSlide .5s .7s both' }} className="ml-4"><span className="text-[#7ee787]">seo</span><span className="text-white/60">: </span><span className="text-[#79c0ff]">true</span><span className="text-white/40">,</span></div>
          <div style={{ animation: 'saSlide .5s .9s both' }} className="ml-4"><span className="text-[#7ee787]">score</span><span className="text-white/60">: </span><span className="text-[#e3b341]">98</span></div>
          <div style={{ animation: 'saSlide .5s 1.1s both' }}><span className="text-white/60">{'}'}</span></div>
          {/* Cursor */}
          <span className="inline-block w-1.5 h-3 bg-white/60" style={{ animation: 'saBlink 1s step-end infinite' }} />
        </div>
        {/* Performance scores */}
        <div className="grid grid-cols-4 gap-1.5" style={{ animation: 'saFadeUp .6s .8s both' }}>
          {[{ l: 'Perf.', v: '98', c: '#10b981' }, { l: 'SEO', v: '100', c: '#10b981' }, { l: 'A11y', v: '95', c: '#f59e0b' }, { l: 'Best', v: '100', c: '#10b981' }].map((k) => (
            <div key={k.l} className="rounded-lg bg-white/5 p-1.5 text-center">
              <div className="font-bold text-[14px]" style={{ color: k.c }}>{k.v}</div>
              <div className="text-[8px] text-white/40">{k.l}</div>
            </div>
          ))}
        </div>
        {/* Tech stack */}
        <div className="flex justify-center gap-2 mt-3" style={{ animation: 'saFadeUp .6s 1s both' }}>
          {['⚛️','🔷','🌐','📱'].map((t, i) => (
            <div key={t} className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[13px]"
              style={{ animation: `saFloat2 ${3 + i * .5}s ${i * .3}s ease-in-out infinite` }}>{t}</div>
          ))}
        </div>
      </Screen>
      <Tag text="PageSpeed 98" color="#10b981" delay=".4s" top={-14} left={20} />
      <Tag text="Responsive" color="#0141e1" delay=".7s" top={-14} left={140} />
    </Wrap>
  )
}

// 14. B2B Email Marketing
function B2BEmailAnim() {
  return (
    <Wrap>
      <Screen accent="#0141e1">
        <div className="text-[10px] text-white/40 font-mono mb-2" style={{ animation: 'saFadeUp .4s .2s both' }}>B2B Pipeline</div>
        {/* Decision maker cards */}
        {[
          { title: 'CEO', company: 'TechCorp Ltd', status: 'Interested', c: '#10b981', delay: '.3s' },
          { title: 'CMO', company: 'GrowthHub', status: 'Demo Booked', c: '#0141e1', delay: '.5s' },
          { title: 'Director', company: 'Scale.io', status: 'Proposal Sent', c: '#f59e0b', delay: '.7s' },
        ].map((m) => (
          <div key={m.company} style={{ animation: `saSlide .5s ${m.delay} both` }}
            className="flex items-center gap-2.5 rounded-xl bg-white/5 p-2.5 mb-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0141e1] to-[#091b65] flex items-center justify-center text-white font-bold text-[11px]">{m.title[0]}</div>
            <div className="flex-1">
              <div className="text-[11px] font-semibold text-white/80">{m.title} · {m.company}</div>
              <div className="text-[9px]" style={{ color: m.c }}>{m.status}</div>
            </div>
          </div>
        ))}
        <div className="grid grid-cols-3 gap-1.5 mt-2" style={{ animation: 'saFadeUp .6s .9s both' }}>
          {[{ l: 'Prospects', v: '5.2K', c: '#6366f1' }, { l: 'Reply Rate', v: '18%', c: '#10b981' }, { l: 'Meetings', v: '84', c: '#f59e0b' }].map((k) => (
            <div key={k.l} className="rounded-lg bg-white/5 p-1.5 text-center">
              <div className="font-bold text-[13px]" style={{ color: k.c }}>{k.v}</div>
              <div className="text-[8px] text-white/40">{k.l}</div>
            </div>
          ))}
        </div>
      </Screen>
      <Tag text="B2B Outreach" color="#0141e1" delay=".3s" top={-14} left={20} />
      <Tag text="18% Reply Rate" color="#10b981" delay=".6s" top={-14} left={130} />
    </Wrap>
  )
}

// 15. B2C Email Marketing
function B2CEmailAnim() {
  return (
    <Wrap>
      <Screen accent="#e1306c">
        <div className="text-[10px] text-white/40 font-mono mb-2" style={{ animation: 'saFadeUp .4s .2s both' }}>Customer Journey</div>
        {/* Journey steps */}
        <div className="flex flex-col gap-1.5 mb-3" style={{ animation: 'saFadeUp .5s .3s both' }}>
          {[
            { step: 'Welcome Email', icon: '👋', c: '#6366f1', delay: '.3s' },
            { step: 'Product Showcase', icon: '🛍️', c: '#e1306c', delay: '.5s' },
            { step: 'Cart Recovery', icon: '🛒', c: '#f59e0b', delay: '.7s' },
            { step: 'Loyalty Reward', icon: '⭐', c: '#10b981', delay: '.9s' },
          ].map((s) => (
            <div key={s.step} style={{ animation: `saSlide .5s ${s.delay} both` }}
              className="flex items-center gap-2 rounded-xl bg-white/5 p-2">
              <span className="text-[14px]">{s.icon}</span>
              <span className="text-[10px] text-white/70 flex-1">{s.step}</span>
              <div className="h-1.5 w-14 rounded-full bg-white/10">
                <div className="h-full rounded-full" style={{ width: '80%', background: s.c }} />
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1.5" style={{ animation: 'saFadeUp .6s 1s both' }}>
          {[{ l: 'Subscribers', v: '28K', c: '#e1306c' }, { l: 'Conversion', v: '6.8%', c: '#10b981' }, { l: 'Revenue', v: '₹8.4L', c: '#f59e0b' }].map((k) => (
            <div key={k.l} className="rounded-lg bg-white/5 p-1.5 text-center">
              <div className="font-bold text-[12px]" style={{ color: k.c }}>{k.v}</div>
              <div className="text-[8px] text-white/40">{k.l}</div>
            </div>
          ))}
        </div>
      </Screen>
      <Tag text="Personalized" color="#e1306c" delay=".3s" top={-14} left={20} />
    </Wrap>
  )
}

// 16. Email Deliverability
function EmailDelivAnim() {
  return (
    <Wrap>
      <Screen accent="#10b981">
        <div className="text-[10px] text-white/40 font-mono mb-3" style={{ animation: 'saFadeUp .4s .2s both' }}>Deliverability Audit</div>
        {/* Inbox vs Spam */}
        <div className="flex gap-2 mb-3" style={{ animation: 'saFadeUp .5s .3s both' }}>
          <div className="flex-1 rounded-xl bg-[#10b98120] border border-[#10b98140] p-2.5 text-center">
            <div className="text-[18px] mb-0.5">📥</div>
            <div className="font-bold text-[16px] text-[#10b981]">97%</div>
            <div className="text-[9px] text-white/40">Inbox Rate</div>
          </div>
          <div className="flex-1 rounded-xl bg-[#ef444420] border border-[#ef444440] p-2.5 text-center">
            <div className="text-[18px] mb-0.5">🚫</div>
            <div className="font-bold text-[16px] text-[#ef4444]">3%</div>
            <div className="text-[9px] text-white/40">Spam Rate</div>
          </div>
        </div>
        {/* Checks */}
        {[
          { check: 'SPF Record', status: '✓', c: '#10b981', delay: '.4s' },
          { check: 'DKIM Configured', status: '✓', c: '#10b981', delay: '.55s' },
          { check: 'DMARC Policy', status: '✓', c: '#10b981', delay: '.7s' },
          { check: 'Domain Reputation', status: '98/100', c: '#f59e0b', delay: '.85s' },
        ].map((c) => (
          <div key={c.check} style={{ animation: `saSlide .5s ${c.delay} both` }}
            className="flex items-center gap-2 mb-1.5">
            <span className="text-[9px] text-white/60 flex-1">{c.check}</span>
            <span className="font-bold text-[11px]" style={{ color: c.c }}>{c.status}</span>
          </div>
        ))}
      </Screen>
      <Tag text="97% Inbox Rate" color="#10b981" delay=".3s" top={-14} left={20} />
    </Wrap>
  )
}

// 17. Virtual Assistant
function VirtualAssistantAnim() {
  return (
    <Wrap>
      <Screen accent="#6366f1">
        <div className="text-[10px] text-white/40 font-mono mb-2" style={{ animation: 'saFadeUp .4s .2s both' }}>VA Task Board</div>
        {/* Tasks */}
        {[
          { task: 'Schedule client calls', done: true, delay: '.3s' },
          { task: 'CRM data entry — 48 leads', done: true, delay: '.5s' },
          { task: 'Email follow-ups drafted', done: false, delay: '.7s' },
          { task: 'Research report — Q4 2025', done: false, delay: '.9s' },
        ].map((t) => (
          <div key={t.task} style={{ animation: `saSlide .5s ${t.delay} both` }}
            className="flex items-center gap-2 mb-2">
            <div className={`w-4 h-4 rounded flex items-center justify-center text-[10px] flex-shrink-0 ${t.done ? 'bg-[#10b981]' : 'bg-white/10 border border-white/20'}`}>
              {t.done && '✓'}
            </div>
            <span className={`text-[10px] ${t.done ? 'text-white/40 line-through' : 'text-white/70'}`}>{t.task}</span>
          </div>
        ))}
        {/* Stats */}
        <div className="grid grid-cols-3 gap-1.5 mt-2" style={{ animation: 'saFadeUp .6s 1s both' }}>
          {[{ l: 'Tasks Done', v: '94%', c: '#10b981' }, { l: 'Hours Saved', v: '40h/wk', c: '#6366f1' }, { l: 'Response', v: '<2 hrs', c: '#f59e0b' }].map((k) => (
            <div key={k.l} className="rounded-lg bg-white/5 p-1.5 text-center">
              <div className="font-bold text-[11px]" style={{ color: k.c }}>{k.v}</div>
              <div className="text-[8px] text-white/40">{k.l}</div>
            </div>
          ))}
        </div>
      </Screen>
      <Tag text="40 hrs/week saved" color="#6366f1" delay=".4s" top={-14} left={20} />
    </Wrap>
  )
}

// 18. Relationship Building
function RelationshipAnim() {
  return (
    <Wrap>
      <Screen accent="#f59e0b">
        <div className="text-[10px] text-white/40 font-mono mb-3" style={{ animation: 'saFadeUp .4s .2s both' }}>Network Map</div>
        {/* Network SVG */}
        <div className="flex justify-center mb-3" style={{ animation: 'saFadeUp .5s .3s both' }}>
          <svg viewBox="0 0 200 140" className="w-full max-w-[200px]" style={{ height: 140 }}>
            {/* connections */}
            {[
              [100, 70, 50, 30], [100, 70, 150, 30], [100, 70, 40, 100],
              [100, 70, 160, 100], [100, 70, 100, 130],
              [50, 30, 40, 100], [150, 30, 160, 100],
            ].map(([x1, y1, x2, y2], i) => (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f59e0b" strokeWidth="1.5" strokeOpacity=".4"
                strokeDasharray="80" style={{ animation: `saNetwork 1s ${.3 + i * .1}s both` }} />
            ))}
            {/* nodes */}
            {[
              { cx: 100, cy: 70, r: 14, c: '#f59e0b', label: 'DD', delay: '.2s' },
              { cx: 50, cy: 30, r: 10, c: '#0141e1', label: 'CEO', delay: '.4s' },
              { cx: 150, cy: 30, r: 10, c: '#10b981', label: 'CMO', delay: '.5s' },
              { cx: 40, cy: 100, r: 9, c: '#6366f1', label: 'Dir', delay: '.6s' },
              { cx: 160, cy: 100, r: 9, c: '#e1306c', label: 'VP', delay: '.7s' },
              { cx: 100, cy: 130, r: 9, c: '#f59e0b', label: 'MD', delay: '.8s' },
            ].map((n) => (
              <g key={n.label}>
                <circle cx={n.cx} cy={n.cy} r={n.r} fill={n.c} opacity=".85" style={{ animation: `saFadeUp .5s ${n.delay} both` }} />
                <text x={n.cx} y={n.cy + 4} textAnchor="middle" fontSize="7" fill="white" fontWeight="bold">{n.label}</text>
              </g>
            ))}
          </svg>
        </div>
        <div className="grid grid-cols-3 gap-1.5" style={{ animation: 'saFadeUp .6s .9s both' }}>
          {[{ l: 'Connections', v: '2.8K', c: '#f59e0b' }, { l: 'Retained', v: '94%', c: '#10b981' }, { l: 'Referrals', v: '320', c: '#0141e1' }].map((k) => (
            <div key={k.l} className="rounded-lg bg-white/5 p-1.5 text-center">
              <div className="font-bold text-[13px]" style={{ color: k.c }}>{k.v}</div>
              <div className="text-[8px] text-white/40">{k.l}</div>
            </div>
          ))}
        </div>
      </Screen>
      <Tag text="2.8K Network" color="#f59e0b" delay=".3s" top={-14} left={20} />
      <Tag text="94% Retention" color="#10b981" delay=".6s" top={-14} left={130} />
    </Wrap>
  )
}

/* ─────────────────────── main export ─────────────────────── */
const MAP: Record<string, () => JSX.Element> = {
  '/digital-marketing':                                    () => <DigitalMarketingPlaceholder />,
  '/email-marketing':                                      EmailMarketingAnim,
  '/outbound-email-marketing':                             OutboundEmailAnim,
  '/inbound-email-marketing':                              InboundEmailAnim,
  '/linkedin-marketing':                                   LinkedInAnim,
  '/organic-social-media-marketing-services-in-india':     OrganicSocialAnim,
  '/social-media-marketing-ads':                           SocialAdsAnim,
  '/search-engine-optimization-seo':                       SeoAnim,
  '/search-engine-marketing':                              SemAnim,
  '/content-marketing-company-in-chennai':                 ContentMarketingAnim,
  '/webinar-marketing-services':                           WebinarAnim,
  '/video-marketing':                                      VideoMarketingAnim,
  '/graphic-design-services':                              GraphicDesignAnim,
  '/web-development-services':                             WebDevAnim,
  '/b2b-email-marketing-services':                         B2BEmailAnim,
  '/b2c-email-marketing-services':                         B2CEmailAnim,
  '/email-deliverability-consulting':                      EmailDelivAnim,
  '/virtual-assistant-services':                           VirtualAssistantAnim,
  '/relationship-building-services':                       RelationshipAnim,
}

// fallback placeholder (keeps existing DigitalMarketingAnim for /digital-marketing)
function DigitalMarketingPlaceholder() { return <div /> }

export default function ServiceHeroAnim({ path }: { path: string }) {
  const Comp = MAP[path]
  if (!Comp) return null
  return <Comp />
}
