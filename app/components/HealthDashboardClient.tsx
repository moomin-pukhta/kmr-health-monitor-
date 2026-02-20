'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import DiseaseMetrics from './DiseaseMetrics';
import RegionalMap from './RegionalMap';
import DiseaseTimeline from './DiseaseTimeline';
import AlertPanel from './AlertPanel';
import TrendAnalysis from './TrendAnalysis';

interface HealthDashboardClientProps {
  initialData: {
    timestamp: string;
    region: string;
    lastUpdate: string;
    serverRendered: boolean;
  };
}

export default function HealthDashboardClient({ initialData }: HealthDashboardClientProps) {
  const [activeView, setActiveView] = useState<'overview' | 'analysis' | 'alerts'>('overview');
  const [diseaseData, setDiseaseData] = useState({
    respiratoryInfections: 342,
    waterborne: 156,
    vectorBorne: 89,
    chronic: 1247,
    totalCases: 1834,
    activeCases: 487,
    recoveryRate: 94.2,
    criticalCases: 23,
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const headerOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);
  const headerScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.98]);

  // Simulate real-time health data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setDiseaseData(prev => ({
        respiratoryInfections: Math.max(0, prev.respiratoryInfections + Math.floor(Math.random() * 10 - 4)),
        waterborne: Math.max(0, prev.waterborne + Math.floor(Math.random() * 6 - 2)),
        vectorBorne: Math.max(0, prev.vectorBorne + Math.floor(Math.random() * 4 - 2)),
        chronic: Math.max(0, prev.chronic + Math.floor(Math.random() * 8 - 3)),
        totalCases: prev.totalCases + Math.floor(Math.random() * 5),
        activeCases: Math.max(0, prev.activeCases + Math.floor(Math.random() * 8 - 4)),
        recoveryRate: Math.min(100, Math.max(85, prev.recoveryRate + (Math.random() - 0.5) * 0.5)),
        criticalCases: Math.max(0, prev.criticalCases + Math.floor(Math.random() * 3 - 1)),
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen">
      {/* Subtle medical pattern background */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232563eb' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Header */}
        <motion.header
          style={{ opacity: headerOpacity, scale: headerScale }}
          className="sticky top-0 bg-white/80 backdrop-blur-xl border-b border-slate-200 z-50 shadow-sm"
        >
          <div className="max-w-[1600px] mx-auto px-6 py-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-red-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-pulse border-2 border-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-red-600 bg-clip-text text-transparent">
                    Kashmir Health Monitor
                  </h1>
                  <p className="text-sm text-slate-600 font-medium">Disease Surveillance System • {initialData.region}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 shadow-sm"
                >
                  <span className="text-xs text-slate-500 font-medium">Last Updated</span>
                  <p className="text-sm font-semibold text-blue-700">
                    {initialData.lastUpdate}
                  </p>
                </motion.div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl font-semibold text-white shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-shadow"
                >
                  Generate Report
                </motion.button>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Navigation Tabs */}
        <div className="max-w-[1600px] mx-auto px-6 py-6">
          <div className="flex space-x-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
            {(['overview', 'analysis', 'alerts'] as const).map((view) => (
              <motion.button
                key={view}
                onClick={() => setActiveView(view)}
                className={`flex-1 px-6 py-3.5 rounded-xl font-semibold transition-colors relative ${
                  activeView === view
                    ? 'text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                {activeView === view && (
                  <motion.div
                    layoutId="activeHealthTab"
                    className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-md"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative capitalize flex items-center justify-center space-x-2">
                  {view === 'overview' && <span>📊</span>}
                  {view === 'analysis' && <span>📈</span>}
                  {view === 'alerts' && <span>🔔</span>}
                  <span>{view}</span>
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="max-w-[1600px] mx-auto px-6 pb-12">
          <AnimatePresence mode="wait">
            {activeView === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <DiseaseMetrics data={diseaseData} />
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <RegionalMap />
                  </div>
                  <div>
                    <DiseaseTimeline />
                  </div>
                </div>
              </motion.div>
            )}

            {activeView === 'analysis' && (
              <motion.div
                key="analysis"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <TrendAnalysis data={diseaseData} />
              </motion.div>
            )}

            {activeView === 'alerts' && (
              <motion.div
                key="alerts"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <AlertPanel data={diseaseData} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Ambient background elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-100/20 rounded-full blur-3xl" />
      </div>
    </div>
  );
}
