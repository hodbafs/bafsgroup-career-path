'use client';

import React, { useState, useMemo } from 'react';
import { Cpu, Radar, AlertTriangle, Layers } from 'lucide-react';
import { Role, RoleSkillRequirement, AtomicSkill } from '../../domain/types';

interface SimulatorProps {
  roles: Role[];
  skills: AtomicSkill[];
  requirements: RoleSkillRequirement[];
}

export const SimulatorSection: React.FC<SimulatorProps> = ({ roles, skills, requirements }) => {
  const [currentRoleId, setCurrentRoleId] = useState<string>(roles[0]?.roleId || '');
  const [targetRoleId, setTargetRoleId] = useState<string>(roles[1]?.roleId || '');

  const currentRole = roles.find(r => r.roleId === currentRoleId);
  const targetRole = roles.find(r => r.roleId === targetRoleId);

  const analysis = useMemo(() => {
    const curMap = new Map(requirements.filter(r => r.roleId === currentRoleId).map(r => [r.skillId, r.requiredLevel]));
    const tgtReqs = requirements.filter(r => r.roleId === targetRoleId);

    let meetingCount = 0;
    let gapCount = 0;
    const criticalGaps: { skill: AtomicSkill; curLvl: number; tgtLvl: number; delta: number }[] = [];

    tgtReqs.forEach(tReq => {
      const curLvl = curMap.get(tReq.skillId) || 0;
      if (curLvl >= tReq.requiredLevel) {
        meetingCount++;
      } else {
        gapCount++;
        const s = skills.find(sk => sk.id === tReq.skillId);
        if (s) {
          criticalGaps.push({
            skill: s,
            curLvl,
            tgtLvl: tReq.requiredLevel,
            delta: tReq.requiredLevel - curLvl
          });
        }
      }
    });

    const total = tgtReqs.length || 1;
    const pct = Math.round((meetingCount / total) * 100);

    return {
      meetingCount,
      gapCount,
      total,
      readinessPct: pct,
      criticalGaps: criticalGaps.sort((a, b) => b.delta - a.delta)
    };
  }, [currentRoleId, targetRoleId, requirements, skills]);

  return (
    <section id="simulator" className="py-16 lg:py-20 bg-brand-canvas border-b border-brand-border scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-100 text-brand-blue text-xs font-bold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>Interactive Simulator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">จำลองเส้นทางและวิเคราะห์ช่องว่างทักษะ (Skill Gap)</h2>
          <p className="text-base text-slate-600">
            เลือกตำแหน่งปัจจุบันและตำแหน่งเป้าหมาย ระบบจะประเมินความพร้อมและระบุช่องว่างทักษะ BARS ให้ทันที
          </p>
        </div>

        {/* Selectors */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card-elevated border border-brand-border space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex justify-between">
                <span>📍 ตำแหน่งปัจจุบัน (Current Role)</span>
                <span className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600">{currentRole?.tierTitleTh}</span>
              </label>
              <select
                value={currentRoleId}
                onChange={e => setCurrentRoleId(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 font-medium text-slate-800 focus:ring-2 focus:ring-brand-blue focus:outline-none"
              >
                {roles.map(r => (
                  <option key={r.roleId} value={r.roleId}>{r.fullTitleTh} ({r.roleId})</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex justify-between">
                <span>🎯 ตำแหน่งเป้าหมาย (Target Role)</span>
                <span className="text-xs px-2 py-0.5 rounded bg-blue-100 text-brand-blue font-bold">{targetRole?.tierTitleTh}</span>
              </label>
              <select
                value={targetRoleId}
                onChange={e => setTargetRoleId(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-blue-400 bg-blue-50/40 font-semibold text-brand-dark focus:ring-2 focus:ring-brand-blue focus:outline-none"
              >
                {roles.map(r => (
                  <option key={r.roleId} value={r.roleId}>{r.fullTitleTh} ({r.roleId})</option>
                ))}
              </select>
            </div>

          </div>

          {/* Results */}
          <div className="pt-6 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Readiness Card */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 space-y-4">
              <div>
                <span className="text-xs font-bold text-brand-blue uppercase tracking-wider block">เกณฑ์ความพร้อมรวม</span>
                <div className="text-2xl font-black text-brand-dark mt-0.5">
                  ผ่านเกณฑ์ {analysis.meetingCount} จาก {analysis.total} ทักษะ
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  มีช่องว่างทักษะที่ต้องพัฒนาเพิ่มเติม {analysis.gapCount} ด้าน
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-4xl font-black text-brand-blue font-display">{analysis.readinessPct}%</span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                  {analysis.readinessPct >= 80 ? 'High Readiness' : (analysis.readinessPct >= 50 ? 'Moderate Readiness' : 'Development Required')}
                </span>
              </div>
            </div>

            {/* Critical Gaps */}
            <div className="lg:col-span-7 space-y-3">
              <h4 className="text-sm font-bold text-slate-800 flex items-center space-x-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span>ทักษะสำคัญที่ต้องพัฒนาเพิ่ม (Top Critical Gaps)</span>
              </h4>

              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                {analysis.criticalGaps.length === 0 ? (
                  <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-semibold">
                    🎉 คุณมีสมรรถนะครบถ้วนตามเกณฑ์ของบทบาทเป้าหมายนี้แล้ว!
                  </div>
                ) : (
                  analysis.criticalGaps.slice(0, 5).map(gap => (
                    <div key={gap.skill.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                      <div>
                        <div className="font-bold text-slate-800">{gap.skill.atomicSkillTh}</div>
                        <div className="text-[11px] text-slate-500">{gap.skill.categoryTh}</div>
                      </div>
                      <div className="text-right">
                        <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">+{gap.delta} ระดับ</span>
                        <div className="text-[10px] text-slate-400 mt-0.5">L{gap.curLvl} → L{gap.tgtLvl}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
