'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface DiseaseReport {
  id: string;
  type: 'respiratory' | 'waterborne' | 'vector' | 'chronic';
  title: string;
  location: string;
  cases: number;
  timestamp: string;
  severity: 'low' | 'medium' | 'high';
}

export default function DiseaseTimeline() {
  const [reports, setReports] = useState<DiseaseReport[]>([
    {
      id: '1',
      type: 'respiratory',
      title: 'Flu outbreak reported',
      location: 'Srinagar District',
      cases: 45,
      timestamp: '2 hours ago',
      severity: 'medium',
    },
    {
      id: '2',
      type: 'waterborne',
      title: 'Typhoid cases increasing',
      location: 'Anantnag',
      cases: 12,
      timestamp: '4 hours ago',
      severity: 'low',
    },
    {
      id: '3',
      type: 'vector',
      title: 'Dengue surveillance alert',
      location: 'Jammu District',
      cases: 8,
      timestamp: '6 hours ago',
      severity: 'medium',
    },
    {
      id: '4',
      type: 'chronic',
      title: 'Diabetes screening completed',
      location: 'Baramulla',
      cases: 156,
      timestamp: '8 hours ago',
      severity: 'low',
    },
    {
      id: '5',
      type: 'respiratory',
      title: 'COVID-19 booster drive',
      location: 'Kupwara',
      cases: 23,
      timestamp: '10 hours ago',
      severity: 'low',
    },
  ]);

  useEffect(() => {
    // Simulate new reports
    const interval = setInterval(() => {
      const types: Array<DiseaseReport['type']> = ['respiratory', 'waterborne', 'vector', 'chronic'];
      const locations = ['Srinagar', 'Jammu', 'Anantnag', 'Baramulla', 'Pulwama'];
      const severities: Array<DiseaseReport['severity']> = ['low', 'medium', 'high'];
      
      const newReport: DiseaseReport = {
        id: Date.now().toString(),
        type: types[Math.floor(Math.random() * types.length)],
        title: 'New health alert detected',
        location: locations[Math.floor(Math.random() * locations.length)],
        cases: Math.floor(Math.random() * 30) + 5,
        timestamp: 'Just now',
        severity: severities[Math.floor(Math.random() * severities.length)],
      };
      
      setReports(prev => [newReport, ...prev.slice(0, 6)]);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const getTypeIcon = (type: DiseaseReport['type']) => {
    switch (type) {
      case 'respiratory': return '🫁';
      case 'waterborne': return '💧';
      case 'vector': return '🦟';
      case 'chronic': return '🏥';
    }
  };

  const getTypeColor = (type: DiseaseReport['type']) => {
    switch (type) {
      case 'respiratory': return 'blue';
      case 'waterborne': return 'cyan';
      case 'vector': return 'amber';
      case 'chronic': return 'purple';
    }
  };

  const getSeverityBadge = (severity: DiseaseReport['severity']) => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'medium':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'low':
        return 'bg-green-100 text-green-700 border-green-200';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white border-2 border-slate-200 rounded-2xl p-6 h-full shadow-lg"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center space-x-2">
          <span>📋</span>
          <span>Recent Reports</span>
        </h2>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-xs font-medium text-slate-600">Live</span>
        </div>
      </div>

      <div className="space-y-3 max-h-[500px] overflow-y-auto custom-scrollbar pr-2">
        {reports.map((report, index) => (
          <motion.div
            key={report.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group"
          >
            <div className="flex space-x-3">
              {/* Timeline indicator */}
              <div className="relative flex flex-col items-center">
                <motion.div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br from-${getTypeColor(report.type)}-100 to-${getTypeColor(report.type)}-200 border-2 border-${getTypeColor(report.type)}-300 flex items-center justify-center text-lg shadow-sm`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {getTypeIcon(report.type)}
                </motion.div>
                {index < reports.length - 1 && (
                  <div className={`w-0.5 h-full bg-gradient-to-b from-${getTypeColor(report.type)}-200 to-transparent mt-2`} />
                )}
              </div>

              {/* Report content */}
              <div className="flex-1 pb-4">
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 group-hover:border-blue-300 group-hover:shadow-md transition-all duration-300">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-slate-800 group-hover:text-blue-600 transition-colors text-sm">
                      {report.title}
                    </h3>
                    <span className="text-xs text-slate-500 whitespace-nowrap ml-2">{report.timestamp}</span>
                  </div>

                  <div className="flex items-center space-x-2 mb-3">
                    <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-xs text-slate-600">{report.location}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="text-xs text-slate-500">
                        Cases: <span className="font-bold text-slate-800">{report.cases}</span>
                      </div>
                      <div className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${getSeverityBadge(report.severity)}`}>
                        {report.severity.toUpperCase()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(241, 245, 249, 0.5);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(59, 130, 246, 0.3);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(59, 130, 246, 0.5);
        }
      `}</style>
    </motion.div>
  );
}
