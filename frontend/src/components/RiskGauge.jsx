import { useState, useEffect, useRef } from 'react';

export default function RiskGauge({ score = 0, size = 200 }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const [mounted, setMounted] = useState(false);
  const rafRef = useRef(null);

  const getColor = (s) => {
    if (s < 40) return '#00CC66';
    if (s <= 70) return '#FFB800';
    return '#FF4444';
  };

  const getLabel = (s) => {
    if (s < 40) return 'LOW RISK';
    if (s <= 70) return 'MODERATE';
    return 'HIGH RISK';
  };

  const getGlow = (s) => {
    if (s < 40) return 'rgba(0,204,102,0.3)';
    if (s <= 70) return 'rgba(255,184,0,0.3)';
    return 'rgba(255,68,68,0.3)';
  };

  useEffect(() => {
    setMounted(true);
    const start = performance.now();
    const duration = 1500;
    const target = Math.min(100, Math.max(0, score));

    const animate = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [score]);

  const radius = (size / 2) - 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;
  const color = getColor(animatedScore);
  const label = getLabel(animatedScore);
  const glow = getGlow(animatedScore);
  const strokeWidth = size > 150 ? 12 : 8;

  return (
    <div
      className={`relative inline-flex flex-col items-center transition-all duration-700 ${
        mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
      }`}
    >
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          className="transform -rotate-90"
          style={{ filter: `drop-shadow(0 0 12px ${glow})` }}
        >
          {/* Background track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#374151"
            strokeWidth={strokeWidth}
            opacity="0.5"
          />
          {/* Animated progress */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: 'stroke 0.5s ease' }}
          />
          {/* Subtle glow ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth + 8}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            opacity="0.1"
            style={{ transition: 'stroke 0.5s ease' }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="font-extrabold leading-none"
            style={{
              fontSize: size * 0.25,
              color: color,
              textShadow: `0 0 20px ${glow}`,
            }}
          >
            {animatedScore}
          </span>
          <span
            className="font-semibold text-[#9CA3AF]"
            style={{ fontSize: size * 0.08 }}
          >
            %
          </span>
        </div>
      </div>

      {/* Label */}
      <div
        className="mt-3 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest"
        style={{
          color: color,
          background: `${color}15`,
          border: `1px solid ${color}30`,
        }}
      >
        {label}
      </div>
    </div>
  );
}
