'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function RegionalMap() {
  const [hoveredDistrict, setHoveredDistrict] = useState<string | null>(null);

  const districts = [
    { name: 'Srinagar', cases: 234, severity: 'high', x: 50, y: 35, population: '1.27M' },
    { name: 'Jammu', cases: 198, severity: 'high', x: 35, y: 75, population: '1.53M' },
    { name: 'Anantnag', cases: 145, severity: 'medium', x: 45, y: 55, population: '1.07M' },
    { name: 'Baramulla', cases: 167, severity: 'medium', x: 40, y: 25, population: '1.02M' },
    { name: 'Kupwara', cases: 89, severity: 'low', x: 35, y: 15, population: '0.87M' },
    { name: 'Pulwama', cases: 123, severity: 'medium', x: 52, y: 45, population: '0.57M' },
    { name: 'Budgam', cases: 134, severity: 'medium', x: 48, y: 30, population: '0.75M' },
    { name: 'Udhampur', cases: 76, severity: 'low', x: 50, y: 65, population: '0.55M' },
    { name: 'Rajouri', cases: 92, severity: 'low', x: 30, y: 60, population: '0.64M' },
    { name: 'Kathua', cases: 81, severity: 'low', x: 45, y: 85, population: '0.62M' },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return { bg: 'bg-red-500', border: 'border-red-400', glow: 'rgba(239, 68, 68, 0.4)' };
      case 'medium': return { bg: 'bg-amber-500', border: 'border-amber-400', glow: 'rgba(245, 158, 11, 0.4)' };
      case 'low': return { bg: 'bg-green-500', border: 'border-green-400', glow: 'rgba(34, 197, 94, 0.4)' };
      default: return { bg: 'bg-slate-500', border: 'border-slate-400', glow: 'rgba(100, 116, 139, 0.4)' };
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white border-2 border-slate-200 rounded-2xl p-6 h-full shadow-lg"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center space-x-2">
          <span>🗺️</span>
          <span>Regional Disease Distribution</span>
        </h2>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-4 text-xs font-medium">
            <div className="flex items-center space-x-1.5">
              <div className="w-3 h-3 bg-red-500 rounded-full border border-red-400" />
              <span className="text-slate-600">High</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <div className="w-3 h-3 bg-amber-500 rounded-full border border-amber-400" />
              <span className="text-slate-600">Medium</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <div className="w-3 h-3 bg-green-500 rounded-full border border-green-400" />
              <span className="text-slate-600">Low</span>
            </div>
          </div>
        </div>
      </div>

      {/* Map Visualization */}
      <div className="relative h-[500px] bg-gradient-to-br from-slate-50 to-blue-50/30 rounded-xl border-2 border-slate-200 overflow-hidden">
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'linear-gradient(#2563eb 1px, transparent 1px), linear-gradient(90deg, #2563eb 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />

        {/* Kashmir outline illustration */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <path
              d="M 100 20 Q 120 30, 140 50 L 160 80 Q 170 100, 165 120 L 150 150 Q 140 165, 120 170 L 80 175 Q 60 170, 50 150 L 35 120 Q 30 100, 40 80 L 60 50 Q 80 30, 100 20 Z"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Animated heatmap regions */}
        {districts.map((district, index) => (
          <motion.div
            key={district.name}
            className="absolute rounded-full blur-2xl pointer-events-none"
            style={{
              left: `${district.x}%`,
              top: `${district.y}%`,
              width: `${district.cases * 0.8}px`,
              height: `${district.cases * 0.8}px`,
              background: `radial-gradient(circle, ${getSeverityColor(district.severity).glow}, transparent)`,
            }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.4, 0.6, 0.4],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: index * 0.3,
            }}
          />
        ))}

        {/* District markers */}
        {districts.map((district, index) => (
          <motion.div
            key={district.name}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
            style={{ left: `${district.x}%`, top: `${district.y}%` }}
            onMouseEnter={() => setHoveredDistrict(district.name)}
            onMouseLeave={() => setHoveredDistrict(null)}
            whileHover={{ scale: 1.3 }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className={`relative w-6 h-6 ${getSeverityColor(district.severity).bg} rounded-full ${getSeverityColor(district.severity).border} border-2 shadow-lg`}>
              <motion.div
                className={`absolute inset-0 rounded-full ${getSeverityColor(district.severity).bg}`}
                animate={{
                  scale: [1, 1.8, 1],
                  opacity: [0.7, 0, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2,
                }}
              />
            </div>

            {/* Tooltip */}
            <AnimatePresence>
              {hoveredDistrict === district.name && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.9 }}
                  className="absolute left-1/2 transform -translate-x-1/2 mt-6 px-4 py-3 bg-white rounded-xl border-2 border-slate-200 shadow-2xl whitespace-nowrap z-20"
                >
                  <div className="text-sm font-bold text-slate-800 mb-1">{district.name}</div>
                  <div className="text-xs text-slate-600 mb-2">Population: {district.population}</div>
                  <div className="flex items-center justify-between space-x-4">
                    <span className="text-xs text-slate-500">Cases:</span>
                    <span className={`text-sm font-bold ${
                      district.severity === 'high' ? 'text-red-600' :
                      district.severity === 'medium' ? 'text-amber-600' :
                      'text-green-600'
                    }`}>{district.cases}</span>
                  </div>
                  <div className="flex items-center justify-between space-x-4 mt-1">
                    <span className="text-xs text-slate-500">Severity:</span>
                    <span className={`text-xs font-semibold uppercase ${
                      district.severity === 'high' ? 'text-red-600' :
                      district.severity === 'medium' ? 'text-amber-600' :
                      'text-green-600'
                    }`}>{district.severity}</span>
                  </div>
                  {/* Arrow */}
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-l-2 border-t-2 border-slate-200 rotate-45" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}

        {/* Connection lines between high-case districts */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {districts.slice(0, 4).map((district, index) => {
            const nextDistrict = districts[(index + 1) % 4];
            return (
              <motion.line
                key={`${district.name}-${nextDistrict.name}`}
                x1={`${district.x}%`}
                y1={`${district.y}%`}
                x2={`${nextDistrict.x}%`}
                y2={`${nextDistrict.y}%`}
                stroke="url(#districtGradient)"
                strokeWidth="1.5"
                strokeOpacity="0.3"
                strokeDasharray="4 4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: index * 0.3 }}
              />
            );
          })}
          <defs>
            <linearGradient id="districtGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* District summary table */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-3">
        {districts.slice(0, 5).map((district) => (
          <div
            key={district.name}
            className="text-center p-3 bg-slate-50 rounded-xl border border-slate-200 hover:border-blue-300 transition-all hover:shadow-md"
          >
            <div className={`w-2 h-2 ${getSeverityColor(district.severity).bg} rounded-full mx-auto mb-2`} />
            <div className="text-xs font-semibold text-slate-800">{district.name}</div>
            <div className="text-lg font-bold text-blue-600 mt-1">{district.cases}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
