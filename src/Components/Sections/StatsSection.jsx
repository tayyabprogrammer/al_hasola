import React, { useEffect, useRef, useState } from 'react';

const useCounter = (target, duration = 2000, start = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
};

// ✅ TRUTHFUL DATA - 3 saal experience, 30 workers placed
const stats = [
  { value: 3, suffix: '+', label: 'Years Experience' },
  { value: 5, suffix: '+', label: 'Countries Served' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
];

const StatsSection = () => {
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true); },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const counters = [
    useCounter(stats[0].value, 2000, statsVisible),
    useCounter(stats[1].value, 1800, statsVisible),
    useCounter(stats[2].value, 1600, statsVisible),
  ];

  return (
    <section ref={statsRef} className="relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-9 md:-mt-12">
        {/* 3 columns grid - mobile pe bhi 3 columns */}
        <div className="grid grid-cols-3 gap-3 md:gap-4">
          {stats.map((s, i) => (
            <div key={i} className="bg-white shadow-xl rounded-xl p-4 md:p-8 text-center border-2 border-[#c9a84c]/20 hover:border-[#c9a84c] hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <div className="font-['Playfair_Display'] text-2xl md:text-4xl text-[#0a1628] mb-1 md:mb-2">
                {counters[i]}<span className="text-[#c9a84c]">{s.suffix}</span>
              </div>
              <div className="text-gray-500 text-xs md:text-sm font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;