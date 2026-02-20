'use client';

import { motion } from 'framer-motion';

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

interface TrendAnalysisProps {
  data: DiseaseData;
}

export default function TrendAnalysis({ data }: TrendAnalysisProps) {
  const weeklyData = [
    { week: 'Week 1', cases: 156, recovered: 142 },
    { week: 'Week 2', cases: 178, recovered: 165 },
    { week: 'Week 3', cases: 145, recovered: 138 },
    { week: 'Week 4', cases: 189, recovered: 175 },
    { week: 'Week 5', cases: 203, recovered: 189 },
    { week: 'Week 6', cases: 167, recovered: 158 },
  ];

  const seasonalTrends = [
    { disease: 'Respiratory Infections', winter: 85, spring: 45, summer: 25, autumn: 55, trend: 'up' },
    { disease: 'Waterborne Diseases', winter: 25, spring: 45, summer: 75, autumn: 55, trend: 'seasonal' },
    { disease: 'Vector-Borne', winter: 15, spring: 35, summer: 65, autumn: 45, trend: 'summer-peak' },
    { disease: 'Chronic Conditions', winter: 70, spring: 68, summer: 65, autumn: 72, trend: 'stable' },
  ];

  const insights = [
    {
      title: 'Respiratory Infections Peak',
      description: 'Winter months show 3x higher incidence of respiratory diseases',
      impact: 'high',
      icon: '📈',
    },
    {
      title: 'Waterborne Disease Control',
      description: 'Improved sanitation reduced cases by 23% this year',
      impact: 'positive',
      icon: '✅',
    },
    {
      title: 'Vaccination Coverage',
      description: 'COVID-19 booster coverage at 78% in urban areas',
      impact: 'medium',
      icon: '💉',
    },
    {
      title: 'Vector Control Success',
      description: 'Dengue cases down 45% due to mosquito control measures',
      impact: 'positive',
      icon: '🎯',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Trend Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border-2 border-slate-200 rounded-2xl p-6 shadow-lg"
      >
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center space-x-2">
          <span>📊</span>
          <span>Trend Analysis</span>
        </h2>

        {/* Weekly Cases Chart */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-slate-700 mb-4">6-Week Case Trends</h3>
          <div className="space-y-3">
            {weeklyData.map((week, index) => (
              <div key={week.week} className="flex items-center space-x-4">
                <div className="w-20 text-sm font-medium text-slate-600">{week.week}</div>
                <div className="flex-1 flex space-x-2">
                  {/* Cases bar */}
                  <div className="flex-1 relative h-10 bg-slate-100 rounded-lg overflow-hidden">
                    <motion.div
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-end pr-3 text-white text-sm font-semibold"
                      initial={{ width: 0 }}
                      animate={{ width: `${(week.cases / 250) * 100}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    >
                      {week.cases}
                    </motion.div>
                  </div>
                  {/* Recovered bar */}
                  <div className="flex-1 relative h-10 bg-slate-100 rounded-lg overflow-hidden">
                    <motion.div
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-end pr-3 text-white text-sm font-semibold"
                      initial={{ width: 0 }}
                      animate={{ width: `${(week.recovered / 250) * 100}%` }}
                      transition={{ duration: 1, delay: index * 0.1 + 0.2 }}
                    >
                      {week.recovered}
                    </motion.div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center space-x-6 mt-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded" />
              <span className="text-slate-600">New Cases</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gradient-to-r from-green-500 to-green-600 rounded" />
              <span className="text-slate-600">Recovered</span>
            </div>
          </div>
        </div>

        {/* Seasonal Patterns */}
        <div>
          <h3 className="text-lg font-semibold text-slate-700 mb-4">Seasonal Disease Patterns</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {seasonalTrends.map((trend, index) => (
              <motion.div
                key={trend.disease}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4"
              >
                <h4 className="font-semibold text-slate-800 mb-3 text-sm">{trend.disease}</h4>
                <div className="grid grid-cols-4 gap-2 mb-3">
                  {[
                    { season: 'Winter', value: trend.winter, color: 'blue' },
                    { season: 'Spring', value: trend.spring, color: 'green' },
                    { season: 'Summer', value: trend.summer, color: 'amber' },
                    { season: 'Autumn', value: trend.autumn, color: 'orange' },
                  ].map((season) => (
                    <div key={season.season} className="text-center">
                      <div className="text-xs text-slate-500 mb-1">{season.season}</div>
                      <div className="relative h-16 bg-slate-200 rounded-lg overflow-hidden">
                        <motion.div
                          className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-${season.color}-500 to-${season.color}-400`}
                          initial={{ height: 0 }}
                          animate={{ height: `${season.value}%` }}
                          transition={{ duration: 0.8, delay: index * 0.1 }}
                        />
                      </div>
                      <div className="text-xs font-semibold text-slate-700 mt-1">{season.value}%</div>
                    </div>
                  ))}
                </div>
                <div className="text-xs text-slate-600 flex items-center space-x-1">
                  <span>Trend:</span>
                  <span className="font-semibold text-blue-600">{trend.trend}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Key Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white border-2 border-slate-200 rounded-2xl p-6 shadow-lg"
      >
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center space-x-2">
          <span>💡</span>
          <span>Key Insights</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {insights.map((insight, index) => (
            <motion.div
              key={insight.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className={`p-5 rounded-xl border-2 ${
                insight.impact === 'high'
                  ? 'bg-red-50 border-red-200'
                  : insight.impact === 'positive'
                  ? 'bg-green-50 border-green-200'
                  : 'bg-blue-50 border-blue-200'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="text-3xl">{insight.icon}</div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-800 mb-2">{insight.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{insight.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Statistical Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 rounded-2xl p-6 shadow-lg"
      >
        <h2 className="text-xl font-bold text-slate-800 mb-4">Statistical Summary</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-700">94.2%</div>
            <div className="text-sm text-slate-600 mt-1">Recovery Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-700">1.8 days</div>
            <div className="text-sm text-slate-600 mt-1">Avg Response Time</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-amber-700">87%</div>
            <div className="text-sm text-slate-600 mt-1">Vaccination Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-700">156</div>
            <div className="text-sm text-slate-600 mt-1">Health Centers</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
