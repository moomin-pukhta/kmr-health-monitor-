'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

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

interface AlertPanelProps {
  data: DiseaseData;
}

export default function AlertPanel({ data }: AlertPanelProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'critical' | 'warning' | 'info'>('all');
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null);

  const alerts = [
    {
      id: '1',
      level: 'critical',
      title: 'Acute Respiratory Infections Surge in Srinagar',
      description: 'Cases of acute respiratory infections including influenza and pneumonia have increased by 45% in the last 48 hours due to severe cold wave',
      location: 'Srinagar District',
      action: 'Emergency response team deployed to SKIMS, SMHS hospitals',
      timestamp: '30 minutes ago',
      status: 'active',
      details: {
        affectedPopulation: '1,200+ patients',
        hospitals: ['SKIMS Soura', 'SMHS Hospital', 'LD Hospital'],
        recommendations: [
          'Avoid exposure to cold weather',
          'Wear warm clothing and masks',
          'Seek immediate medical attention for breathing difficulties',
          'Elderly and children should stay indoors'
        ],
        resources: 'Additional ICU beds allocated, oxygen supply increased',
        contactNumber: '1912-2520982 (Health Helpline)'
      }
    },
    {
      id: '2',
      level: 'warning',
      title: 'Waterborne Disease Alert - Anantnag',
      description: 'Contamination detected in Kokernag water supply following recent flooding. Cases of gastroenteritis reported',
      location: 'Anantnag District',
      action: 'Water quality testing in progress, public advisory issued',
      timestamp: '2 hours ago',
      status: 'monitoring',
      details: {
        affectedPopulation: '300+ reported cases',
        hospitals: ['District Hospital Anantnag', 'PHC Kokernag'],
        recommendations: [
          'Boil water before consumption',
          'Use water purification tablets',
          'Avoid street food and uncooked vegetables',
          'Maintain hand hygiene'
        ],
        resources: 'Free ORS packets being distributed, water tankers deployed',
        contactNumber: '01932-228394 (District Health Officer)'
      }
    },
    {
      id: '3',
      level: 'warning',
      title: 'Seasonal Influenza Outbreak - Multiple Districts',
      description: 'H3N2 influenza strain detected across Kashmir valley. Expected surge in flu cases due to harsh winter conditions',
      location: 'Srinagar, Baramulla, Budgam',
      action: 'Vaccination drive initiated at district health centers',
      timestamp: '4 hours ago',
      status: 'active',
      details: {
        affectedPopulation: '500+ confirmed cases',
        hospitals: ['All district hospitals on high alert'],
        recommendations: [
          'Get vaccinated at nearest health center',
          'Practice respiratory hygiene',
          'Avoid crowded places if symptomatic',
          'Complete rest and hydration'
        ],
        resources: 'Antiviral medications stocked, vaccines available at all PHCs',
        contactNumber: '1800-180-1104 (Free Health Helpline)'
      }
    },
    {
      id: '4',
      level: 'info',
      title: 'Dengue Prevention Campaign - Jammu Region',
      description: 'Pre-monsoon community awareness program for vector-borne disease prevention scheduled across Jammu districts',
      location: 'Jammu District',
      action: 'Educational materials distributed, fogging operations planned',
      timestamp: '6 hours ago',
      status: 'scheduled',
      details: {
        affectedPopulation: 'Preventive measure for 1.5M population',
        hospitals: ['GMC Jammu coordinating'],
        recommendations: [
          'Remove stagnant water from surroundings',
          'Use mosquito nets and repellents',
          'Wear full-sleeved clothing',
          'Report any fever lasting more than 2 days'
        ],
        resources: 'Fogging machines deployed in 15 zones, rapid diagnostic kits available',
        contactNumber: '0191-2585234 (Vector Control Cell)'
      }
    },
    {
      id: '5',
      level: 'critical',
      title: 'Essential Medicine Shortage - Remote Areas',
      description: 'Critical shortage of antibiotics and chronic disease medications in Kupwara and Bandipora due to road blockages from heavy snowfall',
      location: 'Kupwara, Bandipora Districts',
      action: 'Emergency air supply and alternative route procurement initiated',
      timestamp: '8 hours ago',
      status: 'resolving',
      details: {
        affectedPopulation: '50,000+ patients in remote areas',
        hospitals: ['District Hospital Kupwara', 'Sub-District Hospital Bandipora'],
        recommendations: [
          'Patients with chronic conditions to maintain 15-day stock',
          'Contact district health authorities for emergency needs',
          'Use telemedicine for non-urgent consultations'
        ],
        resources: 'Helicopter supply arranged, stock redistribution from nearby districts',
        contactNumber: '01955-222234 (District Health Services)'
      }
    },
    {
      id: '6',
      level: 'info',
      title: 'Diabetes Screening Camp Success - Baramulla',
      description: 'Annual community diabetes and hypertension screening completed successfully. 1,200 people screened, 180 new cases detected',
      location: 'Baramulla District',
      action: 'Follow-up care and treatment protocols initiated for detected cases',
      timestamp: '12 hours ago',
      status: 'completed',
      details: {
        affectedPopulation: '1,200 screened, 180 cases detected',
        hospitals: ['District Hospital Baramulla', 'Primary Health Centers'],
        recommendations: [
          'Regular monitoring of blood sugar levels',
          'Adopt healthy diet and exercise',
          'Register for free monthly check-ups',
          'Join diabetes support groups'
        ],
        resources: 'Free medications for detected cases, diet counseling sessions scheduled',
        contactNumber: '01954-223456 (NCD Cell Baramulla)'
      }
    },
  ];

  const filteredAlerts = activeFilter === 'all' 
    ? alerts 
    : alerts.filter(alert => alert.level === activeFilter);

  const getAlertStyle = (level: string) => {
    switch (level) {
      case 'critical':
        return {
          border: 'border-red-300',
          bg: 'bg-red-50',
          icon: '🚨',
          iconBg: 'bg-red-500',
          badge: 'bg-red-100 text-red-700 border-red-200',
        };
      case 'warning':
        return {
          border: 'border-amber-300',
          bg: 'bg-amber-50',
          icon: '⚠️',
          iconBg: 'bg-amber-500',
          badge: 'bg-amber-100 text-amber-700 border-amber-200',
        };
      case 'info':
        return {
          border: 'border-blue-300',
          bg: 'bg-blue-50',
          icon: 'ℹ️',
          iconBg: 'bg-blue-500',
          badge: 'bg-blue-100 text-blue-700 border-blue-200',
        };
      default:
        return {
          border: 'border-slate-300',
          bg: 'bg-slate-50',
          icon: '📋',
          iconBg: 'bg-slate-500',
          badge: 'bg-slate-100 text-slate-700 border-slate-200',
        };
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-red-600';
      case 'monitoring': return 'text-amber-600';
      case 'resolving': return 'text-blue-600';
      case 'scheduled': return 'text-purple-600';
      case 'completed': return 'text-green-600';
      default: return 'text-slate-600';
    }
  };

  const alertCounts = {
    all: alerts.length,
    critical: alerts.filter(a => a.level === 'critical').length,
    warning: alerts.filter(a => a.level === 'warning').length,
    info: alerts.filter(a => a.level === 'info').length,
  };

  return (
    <div className="space-y-6">
      {/* Alert Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { level: 'all', label: 'All Alerts', count: alertCounts.all, color: 'slate', icon: '📋' },
          { level: 'critical', label: 'Critical', count: alertCounts.critical, color: 'red', icon: '🚨' },
          { level: 'warning', label: 'Warnings', count: alertCounts.warning, color: 'amber', icon: '⚠️' },
          { level: 'info', label: 'Info', count: alertCounts.info, color: 'blue', icon: 'ℹ️' },
        ].map((item, index) => (
          <motion.button
            key={item.level}
            onClick={() => setActiveFilter(item.level as any)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`p-4 rounded-xl border-2 transition-all ${
              activeFilter === item.level
                ? `bg-${item.color}-50 border-${item.color}-300 shadow-lg`
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="text-center">
              <div className="text-3xl mb-2">{item.icon}</div>
              <div className={`text-3xl font-bold ${
                activeFilter === item.level ? `text-${item.color}-700` : 'text-slate-800'
              }`}>
                {item.count}
              </div>
              <div className="text-sm font-medium text-slate-600 mt-1">{item.label}</div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Alert List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white border-2 border-slate-200 rounded-2xl p-6 shadow-lg"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-800 flex items-center space-x-2">
            <span>🔔</span>
            <span>Active Alerts</span>
          </h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
          >
            Create Alert
          </motion.button>
        </div>

        <div className="space-y-4">
          {filteredAlerts.map((alert, index) => {
            const style = getAlertStyle(alert.level);
            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`${style.bg} ${style.border} border-2 rounded-xl p-5 hover:shadow-md transition-all`}
              >
                <div className="flex items-start space-x-4">
                  {/* Alert Icon */}
                  <div className="flex-shrink-0">
                    <div className={`w-12 h-12 ${style.iconBg} rounded-xl flex items-center justify-center text-2xl shadow-md`}>
                      {style.icon}
                    </div>
                  </div>

                  {/* Alert Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-bold text-slate-800 text-lg mb-1">{alert.title}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-3">
                          {alert.description}
                        </p>
                      </div>
                      <div className={`ml-4 px-3 py-1 rounded-lg text-xs font-bold border ${style.badge} uppercase whitespace-nowrap`}>
                        {alert.level}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="text-xs text-slate-600 font-medium">{alert.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-xs text-slate-600">{alert.timestamp}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${getStatusColor(alert.status).replace('text-', 'bg-')} animate-pulse`} />
                        <span className={`text-xs font-semibold capitalize ${getStatusColor(alert.status)}`}>
                          {alert.status}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                      <div className="flex items-center space-x-2 text-xs text-slate-600">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                        </svg>
                        <span className="font-medium">Action: {alert.action}</span>
                      </div>
                      <motion.button
                        onClick={() => setSelectedAlert(alert.id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        View Details
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Detail Modal */}
      {selectedAlert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedAlert(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
          >
            {(() => {
              const alert = alerts.find(a => a.id === selectedAlert);
              if (!alert) return null;
              const style = getAlertStyle(alert.level);

              return (
                <div>
                  {/* Header */}
                  <div className={`${style.bg} ${style.border} border-b-2 p-6 sticky top-0 z-10`}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className={`w-16 h-16 ${style.iconBg} rounded-xl flex items-center justify-center text-4xl shadow-lg`}>
                          {style.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h2 className="text-2xl font-bold text-slate-800">{alert.title}</h2>
                            <div className={`px-3 py-1 rounded-lg text-xs font-bold border ${style.badge} uppercase`}>
                              {alert.level}
                            </div>
                          </div>
                          <p className="text-sm text-slate-600 mb-2">{alert.description}</p>
                          <div className="flex items-center space-x-4 text-xs text-slate-500">
                            <span>📍 {alert.location}</span>
                            <span>🕐 {alert.timestamp}</span>
                            <span className={`font-semibold ${getStatusColor(alert.status)}`}>
                              ● {alert.status.toUpperCase()}
                            </span>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => setSelectedAlert(null)}
                        className="ml-4 p-2 hover:bg-slate-200 rounded-lg transition-colors"
                      >
                        <svg className="w-6 h-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-6">
                    {/* Action Taken */}
                    <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                      <h3 className="font-bold text-blue-900 mb-2 flex items-center space-x-2">
                        <span>✓</span>
                        <span>Action Taken</span>
                      </h3>
                      <p className="text-sm text-blue-800">{alert.action}</p>
                    </div>

                    {/* Affected Population */}
                    {alert.details && (
                      <>
                        <div className="bg-slate-50 rounded-xl p-4">
                          <h3 className="font-bold text-slate-900 mb-3">📊 Impact Assessment</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <p className="text-xs text-slate-500 mb-1">Affected Population</p>
                              <p className="text-lg font-bold text-slate-800">{alert.details.affectedPopulation}</p>
                            </div>
                            <div>
                              <p className="text-xs text-slate-500 mb-1">Contact Number</p>
                              <p className="text-lg font-bold text-blue-600">{alert.details.contactNumber}</p>
                            </div>
                          </div>
                        </div>

                        {/* Hospitals Involved */}
                        <div className="bg-slate-50 rounded-xl p-4">
                          <h3 className="font-bold text-slate-900 mb-3">🏥 Hospitals & Facilities</h3>
                          <div className="space-y-2">
                            {alert.details.hospitals.map((hospital, idx) => (
                              <div key={idx} className="flex items-center space-x-2 text-sm">
                                <div className="w-2 h-2 bg-blue-500 rounded-full" />
                                <span className="text-slate-700">{hospital}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Recommendations */}
                        <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4">
                          <h3 className="font-bold text-green-900 mb-3">💡 Public Health Recommendations</h3>
                          <div className="space-y-2">
                            {alert.details.recommendations.map((rec, idx) => (
                              <div key={idx} className="flex items-start space-x-2 text-sm">
                                <span className="text-green-600 mt-0.5">•</span>
                                <span className="text-green-800 flex-1">{rec}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Resources */}
                        <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-4">
                          <h3 className="font-bold text-purple-900 mb-2 flex items-center space-x-2">
                            <span>🎯</span>
                            <span>Resources Allocated</span>
                          </h3>
                          <p className="text-sm text-purple-800">{alert.details.resources}</p>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="border-t-2 border-slate-200 p-6 flex items-center justify-between bg-slate-50">
                    <p className="text-xs text-slate-500">
                      For medical emergencies, dial <span className="font-bold text-red-600">102</span> (Ambulance) or <span className="font-bold text-blue-600">108</span> (Emergency)
                    </p>
                    <button
                      onClick={() => setSelectedAlert(null)}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              );
            })()}
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
