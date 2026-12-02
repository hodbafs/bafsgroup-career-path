import React from 'react';
import { Compass, Network, Sparkles, CheckCircle } from 'lucide-react';

export const HeroAscent: React.FC = () => {
  return (
    <section className="relative overflow-hidden hero-grid pt-12 pb-20 lg:pt-16 lg:pb-28 border-b border-brand-border bg-brand-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column (Editorial Typography) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-brand-blue uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-brand-cyan" />
              <span>Next-Gen Enterprise Talent Mobility</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-brand-dark tracking-tight leading-tight">
              HIGHER IDEAS.<br />
              <span className="bg-gradient-to-r from-brand-blue to-brand-cyan bg-clip-text text-transparent">
                STRONGER TOMORROW.
              </span>
            </h1>

            <p className="text-lg sm:text-xl font-normal text-slate-600 leading-relaxed max-w-xl">
              เห็นเส้นทางของคุณ เติบโตไปได้ไกลกว่าเดิมในสายงาน{' '}
              <span className="font-semibold text-brand-dark">Marketing / PR / Communication</span>{' '}
              เปลี่ยนศักยภาพให้เป็นความก้าวหน้าที่จับต้องได้ด้วยสมรรถนะมาตรฐาน 4 ระดับ และแผนพัฒนาแบบ 70:20:10
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#simulator"
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-brand-blue text-white font-semibold text-base shadow-portal hover:bg-brand-hover hover:scale-[1.02] transition"
              >
                <Compass className="w-5 h-5 text-brand-cyan" />
                <span>ทดลองจำลองเส้นทางอาชีพ</span>
              </a>
              <a
                href="#explorer"
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-800 font-semibold text-base hover:bg-slate-50 transition shadow-sm"
              >
                <Network className="w-5 h-5 text-brand-blue" />
                <span>สำรวจผัง 16 ตำแหน่งงาน</span>
              </a>
            </div>

            <div className="pt-4 flex items-center space-x-3 text-xs text-slate-500">
              <span className="inline-flex items-center space-x-1 text-emerald-600 font-semibold">
                <CheckCircle className="w-4 h-4" />
                <span>100% Provenance Verified</span>
              </span>
              <span>•</span>
              <span>Source: <code>20261005_MKT Career_MC.xlsx (Sheet 3)</code></span>
            </div>
          </div>

          {/* Right Column: Architectural Ascent Scene */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full aspect-[4/3] rounded-3xl bg-gradient-to-tr from-slate-900 via-brand-dark to-brand-blue p-8 overflow-hidden shadow-2xl border border-blue-900/40">
              
              {/* Perspective Floor Grid */}
              <div 
                className="absolute inset-0 opacity-20 pointer-events-none" 
                style={{
                  backgroundImage: 'linear-gradient(to right, #00E5FF 1px, transparent 1px), linear-gradient(to bottom, #00E5FF 1px, transparent 1px)',
                  backgroundSize: '50px 50px',
                  transform: 'perspective(400px) rotateX(60deg) translateY(60px)'
                }} 
              />

              {/* Radiant Light Portal */}
              <div className="absolute right-12 top-10 w-28 h-48 rounded-t-full bg-white shadow-[0_0_80px_20px_rgba(255,255,255,0.9),0_0_120px_40px_rgba(0,229,255,0.6)] flex items-center justify-center border-4 border-white">
                <div className="w-20 h-40 rounded-t-full bg-gradient-to-b from-white via-cyan-100 to-white flex flex-col items-center justify-center text-center p-2">
                  <Sparkles className="w-6 h-6 text-brand-blue animate-bounce" />
                  <span className="text-[10px] font-black tracking-widest text-brand-dark uppercase mt-1">FUTURE PORTAL</span>
                </div>
              </div>

              {/* Sculptural Royal Blue Ribbon Road */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 500 380" fill="none">
                <path d="M 40 370 C 140 320, 200 240, 240 200 C 290 150, 360 140, 420 120" stroke="#00E5FF" strokeWidth="18" strokeLinecap="round" opacity="0.4" />
                <path d="M 40 370 C 140 320, 200 240, 240 200 C 290 150, 360 140, 420 120" stroke="url(#ribbonGrad)" strokeWidth="12" strokeLinecap="round" />
                <defs>
                  <linearGradient id="ribbonGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0B25B7" />
                    <stop offset="60%" stopColor="#175CE5" />
                    <stop offset="100%" stopColor="#00E5FF" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Milestone 1 */}
              <div className="absolute left-8 bottom-12 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-slate-200 max-w-[170px]">
                <div className="flex items-center space-x-1.5 text-xs font-bold text-brand-blue">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan shadow-cyan-glow" />
                  <span>1. DISCOVER</span>
                </div>
                <div className="text-[11px] font-medium text-slate-700 mt-1 leading-snug">
                  ประเมิน 67 Atomic Skills ระดับ BARS (1-4)
                </div>
              </div>

              {/* Milestone 2 */}
              <div className="absolute left-1/3 top-1/2 -translate-y-6 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-slate-200 max-w-[170px]">
                <div className="flex items-center space-x-1.5 text-xs font-bold text-brand-blue">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span>2. BUILD</span>
                </div>
                <div className="text-[11px] font-medium text-slate-700 mt-1 leading-snug">
                  พัฒนาด้วยโครงงานจริงตามหลัก 70:20:10 IDP
                </div>
              </div>

              {/* Milestone 3 */}
              <div className="absolute right-36 top-16 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-slate-200 max-w-[170px]">
                <div className="flex items-center space-x-1.5 text-xs font-bold text-brand-blue">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span>3. GROW</span>
                </div>
                <div className="text-[11px] font-medium text-slate-700 mt-1 leading-snug">
                  ก้าวสู่ Deputy-Director & C-Suite Executive
                </div>
              </div>

              <div className="absolute left-6 top-6 text-white font-black tracking-tight text-xl opacity-90">
                ONE PATH.<br />
                <span className="text-brand-cyan">MANY POSSIBILITIES.</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
