import React from "react";
import { ShieldCheck, Award, Sparkles, CheckCircle2 } from "lucide-react";

export function TrustLogosRibbon() {
  const trustBadges = [
    { label: "SILK MARK INDIA", sub: "100% Pure Silk", icon: ShieldCheck, color: "text-[#D4AF37]" },
    { label: "HANDLOOM MARK", sub: "Authentic Weave", icon: Award, color: "text-[#D4AF37]" },
    { label: "DIRECT WEAVER", sub: "Fair Best Prices", icon: Sparkles, color: "text-[#D4AF37]" },
    { label: "100% GENUINE", sub: "Quality Assured", icon: CheckCircle2, color: "text-[#D4AF37]" },
    { label: "SAFE WORLDWIDE", sub: "Insured Shipping", icon: ShieldCheck, color: "text-[#D4AF37]" },
  ];

  return (
    <section aria-label="Authenticity Certifications" className="w-full bg-white py-6 border-b border-[#EFECE6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-around gap-6 sm:gap-8">
          {trustBadges.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div key={idx} className="flex items-center gap-2.5 opacity-95 hover:opacity-100 transition-opacity">
                <div className="p-2 rounded-full bg-[#FFFBF0] border border-[#D4AF37]/40 shadow-xs">
                  <Icon className={`h-4 w-4 ${badge.color} shrink-0`} />
                </div>
                <div className="text-left">
                  <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#111111]">
                    {badge.label}
                  </p>
                  <p className="text-[9px] text-[#767676] leading-none mt-0.5">
                    {badge.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
