import { Suspense } from 'react';
import HealthDashboardClient from './components/HealthDashboardClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kashmir Health Monitor | Disease Surveillance Dashboard',
  description: 'Real-time disease surveillance and public health monitoring system for Jammu & Kashmir',
  keywords: ['healthcare', 'disease monitoring', 'Kashmir', 'public health', 'epidemiology'],
  openGraph: {
    title: 'Kashmir Health Monitor',
    description: 'Advanced disease surveillance for public health in Jammu & Kashmir',
  },
};

// Server Component - demonstrates SSR capabilities
async function getHealthData() {
  // Simulating server-side data fetch
  // In production, this would fetch from a database or API
  return {
    timestamp: new Date().toISOString(),
    region: 'Jammu & Kashmir',
    lastUpdate: new Date().toLocaleString('en-IN', { 
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short'
    }),
    serverRendered: true,
  };
}

export default async function Home() {
  const healthData = await getHealthData();

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50">
      <Suspense fallback={<LoadingState />}>
        <HealthDashboardClient initialData={healthData} />
      </Suspense>
    </main>
  );
}

function LoadingState() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50">
      <div className="text-center">
        <div className="relative inline-block">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
          <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-b-red-500 rounded-full animate-spin animation-delay-150" />
        </div>
        <p className="mt-4 text-slate-600 font-medium">Loading Health Data...</p>
      </div>
    </div>
  );
}
