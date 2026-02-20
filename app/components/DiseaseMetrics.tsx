'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface DiseaseData {
  respiratoryInfections: number;
  waterborne: number;
  vectorBorne: number;
  chronic: number;
  totalCases: number;
  activeCases: number;
  recoveryRate: number;
  criticalCases: number;
}

interface DiseaseMetricsProps {
  data: DiseaseData;
}

export default function DiseaseMetrics({ data }: DiseaseMetricsProps) {
  const [previousData, setPreviousData] = useState(data);
  const [changes, setChanges] = useState<Partial<DiseaseData>>({});

  useEffect(() => {
    const newChanges: Partial<DiseaseData> = {};
    (Object.keys(data) as Array<keyof DiseaseData>).forEach(key => {
      newChanges[key] = (data[key] as number) - (previousData[key] as number);
    });
    setChanges(newChanges);
    setPreviousData(data);
  }, [data]);

  const metrics = [
    {
      title: 'Respiratory Infections',
      value: data.respiratoryInfections,
      change: changes.respiratoryInfections || 0,
      icon: '🫁',
      color: 'blue',
      gradient: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-50 to-blue-100/50',
      description: 'Flu, COVID-19, Pneumonia',
    },
    {
      title: 'Waterborne Diseases',
      value: data.waterborne,
      change: changes.waterborne || 0,
      icon: '💧',
      color: 'cyan',
      gradient: 'from-cyan-500 to-cyan-600',
      bgGradient: 'from-cyan-50 to-cyan-100/50',
      description: 'Cholera, Typhoid, Hepatitis A',
    },
    {
      title: 'Vector-Borne Diseases',
      value: data.vectorBorne,
      change: changes.vectorBorne || 0,
      icon: '🦟',
      color: 'amber',
      gradient: 'from-amber-500 to-amber-600',
      bgGradient: 'from-amber-50 to-amber-100/50',
      description: 'Malaria, Dengue, Leishmaniasis',
    },
    {
      title: 'Chronic Conditions',
      value: data.chronic,
      change: changes.chronic || 0,
      icon: '🏥',
      color: 'purple',
      gradient: 'from-purple-500 to-purple-600',
      bgGradient: 'from-purple-50 to-purple-100/50',
      description: 'Diabetes, Hypertension, Heart Disease',
    },
  ];

  const summaryMetrics = [
    {
      title: 'Total Cases',
      value: data.totalCases.toLocaleString(),
      icon: '📋',
      color: 'slate',
      trend: 'neutral',
    },
    {
      title: 'Active Cases',
      value: data.activeCases.toLocaleString(),
      icon: '⚕️',
      color: 'orange',
      trend: data.activeCases > previousData.activeCases ? 'up' : 'down',
    },
    {
      title: 'Recovery Rate',
      value: `${data.recoveryRate.toFixed(1)}%`,
      icon: '💚',
      color: 'green',
      trend: data.recoveryRate >= 90 ? 'positive' : 'neutral',
    },
    {
      title: 'Critical Cases',
      value: data.criticalCases.toLocaleString(),
      icon: '🚨',
      color: 'red',
      trend: data.criticalCases > 20 ? 'warning' : 'neutral',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Primary Disease Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="group relative"
          >
            <div className={`relative bg-gradient-to-br ${metric.bgGradient} border-2 border-${metric.color}-200 rounded-2xl p-6 h-full transition-all duration-300 hover:border-${metric.color}-300 hover:shadow-xl hover:shadow-${metric.color}-100/50 overflow-hidden`}>
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }} />
              </div>

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-3">
                  <div className={`text-4xl bg-gradient-to-br ${metric.gradient} p-3 rounded-xl shadow-md`}>
                    {metric.icon}
                  </div>
                  {metric.change !== 0 && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg font-medium text-xs ${
                        metric.change > 0 
                          ? 'bg-red-100 text-red-700 border border-red-200' 
                          : 'bg-green-100 text-green-700 border border-green-200'
                      }`}
                    >
                      <svg 
                        className="w-3.5 h-3.5" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                        style={{
                          transform: metric.change > 0 ? 'rotate(0deg)' : 'rotate(180deg)',
                        }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                      </svg>
                      <span>{Math.abs(metric.change)}</span>
                    </motion.div>
                  )}
                </div>

                <h3 className="text-sm font-semibold text-slate-600 mb-1">{metric.title}</h3>
                
                <motion.div
                  key={metric.value}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`text-4xl font-bold bg-gradient-to-r ${metric.gradient} bg-clip-text text-transparent mb-2`}
                >
                  {metric.value}
                </motion.div>

                <p className="text-xs text-slate-500 leading-relaxed">{metric.description}</p>

                {/* Progress bar */}
                <div className="mt-4 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full bg-gradient-to-r ${metric.gradient} rounded-full`}
                    initial={{ width: '0%' }}
                    animate={{ width: `${Math.min(100, (metric.value / 400) * 100)}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Summary Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white border-2 border-slate-200 rounded-2xl p-6 shadow-lg"
      >
        <h2 className="text-lg font-bold text-slate-800 mb-5 flex items-center space-x-2">
          <span>📊</span>
          <span>Overall Statistics</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {summaryMetrics.map((metric, index) => (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.05 }}
              className="text-center p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-slate-300 transition-all hover:shadow-md"
            >
              <div className="text-3xl mb-2">{metric.icon}</div>
              <div className="text-2xl font-bold text-slate-800 mb-1">{metric.value}</div>
              <div className="text-xs font-medium text-slate-600">{metric.title}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
