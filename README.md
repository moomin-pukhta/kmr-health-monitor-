# Kashmir Health Monitor

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=for-the-badge&logo=typescript)
![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwind-css)

An advanced, production-grade healthcare dashboard for real-time disease surveillance in Jammu & Kashmir. Built to demonstrate expertise in modern React/Next.js development for the **Software Engineer, Frontend** position at **Profound**.

## 🏥 Project Overview

The Kashmir Health Monitor is a comprehensive disease surveillance system that tracks and visualizes health data across different districts in Jammu & Kashmir. It provides real-time monitoring, trend analysis, and alert management for various disease categories.

### 📊 Data Context

**Current Implementation:** This project uses realistic simulated data based on:
- Actual Kashmir district names and locations (Srinagar, Jammu, Anantnag, Baramulla, Kupwara, etc.)
- Real hospital names (SKIMS, SMHS Hospital, GMC Jammu, etc.)
- Common health issues in Kashmir region (respiratory infections due to cold, waterborne diseases, etc.)
- Actual health helpline numbers and district health infrastructure

**For Production Use:** The architecture is designed to easily integrate with:
- Government health APIs (HMIS - Health Management Information System)
- Hospital management systems
- WHO disease surveillance databases
- Real-time patient registration systems
- Laboratory information systems

All component interfaces are ready to receive real data through API integrations.

### 🎯 Key Features

- **Real-time Disease Tracking**: Live monitoring of respiratory, waterborne, vector-borne, and chronic diseases
- **Regional Mapping**: Interactive visualization of disease distribution across Kashmir districts
- **Trend Analysis**: Statistical insights with seasonal patterns and recovery rates
- **Alert System**: Comprehensive alert panel with severity levels and status tracking
- **Responsive Design**: Seamless experience across desktop, tablet, and mobile devices
- **Smooth Animations**: Professional transitions and micro-interactions throughout

## 🛠️ Technical Stack

### Core Technologies
- **Next.js 14** - App Router, Server Components, SSR
- **React 18** - Latest features with hooks and concurrent rendering
- **TypeScript 5.3** - Full type safety and IntelliSense
- **Tailwind CSS 3.4** - Utility-first styling with custom healthcare theme

### Advanced Features
- **Framer Motion** - Smooth animations and page transitions
- **Server Components** - Optimized data fetching and rendering
- **CSS Animations** - Custom keyframes for medical indicators
- **State Management** - Efficient React hooks with real-time updates

### Performance & Optimization
- SWC Minification for faster builds
- Optimized CSS with Tailwind JIT
- Code splitting and lazy loading
- Efficient re-rendering strategies

## 📂 Project Structure

```
kashmir-health-monitor/
├── app/
│   ├── components/
│   │   ├── HealthDashboardClient.tsx    # Main dashboard with state
│   │   ├── DiseaseMetrics.tsx           # Disease statistics cards
│   │   ├── RegionalMap.tsx              # Interactive district map
│   │   ├── DiseaseTimeline.tsx          # Recent health reports
│   │   ├── TrendAnalysis.tsx            # Statistical trends & charts
│   │   └── AlertPanel.tsx               # Health alerts management
│   ├── layout.tsx                       # Root layout with metadata
│   ├── page.tsx                         # Home page (Server Component)
│   └── globals.css                      # Global styles & animations
├── public/                              # Static assets
├── tailwind.config.ts                   # Custom Tailwind config
├── tsconfig.json                        # TypeScript configuration
├── next.config.js                       # Next.js optimization settings
└── package.json                         # Dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0.0 or higher
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone [repository-url]
cd kashmir-health-monitor

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

## 💡 Key Technical Implementations

### 1. Server Components with SSR

```typescript
// Demonstrates async data fetching on the server
async function getHealthData() {
  return {
    timestamp: new Date().toISOString(),
    region: 'Jammu & Kashmir',
    serverRendered: true,
  };
}
```

### 2. Real-time State Management

```typescript
// Real-time disease data updates
useEffect(() => {
  const interval = setInterval(() => {
    setDiseaseData(prev => ({
      respiratoryInfections: prev.respiratoryInfections + Math.floor(Math.random() * 10 - 4),
      // ... other metrics
    }));
  }, 5000);
  return () => clearInterval(interval);
}, []);
```

### 3. Advanced Animations

```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  whileHover={{ y: -4, scale: 1.02 }}
  transition={{ duration: 0.5 }}
>
  {/* Content */}
</motion.div>
```

### 4. Interactive Mapping

- District-based disease visualization
- Hover tooltips with detailed information
- Severity-based color coding
- Animated markers and connections

### 5. Responsive Design

- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interactions
- Optimized for all screen sizes

## 🎨 Design Philosophy

### Healthcare-Focused Aesthetic
- **Clean & Professional**: Medical-grade interface design
- **Color Coding**: Red (critical), Amber (warning), Green (safe), Blue (informational)
- **Medical Icons**: Relevant emoji and SVG icons for quick recognition
- **Accessibility**: High contrast, semantic HTML, keyboard navigation

### User Experience
- **Intuitive Navigation**: Tab-based interface for different views
- **Real-time Feedback**: Live status indicators and updates
- **Clear Hierarchy**: Information prioritized by importance
- **Visual Indicators**: Color-coded alerts and severity levels

## 📊 Demonstrates Job Requirements

✅ **React, Next.js, TypeScript** - Full implementation with latest features  
✅ **Tailwind CSS** - Custom healthcare theme with utility classes  
✅ **Next.js Architecture** - App Router, Server Components, SSR  
✅ **State Management** - Efficient hooks and real-time data  
✅ **CSS Animations** - Smooth transitions and medical indicators  
✅ **Performance Optimization** - Fast load times and efficient rendering  
✅ **Pixel-Perfect Design** - Attention to detail in every component  
✅ **Production-Ready Code** - Clean, typed, and maintainable  

## 🌟 Features Showcase

### Disease Metrics Dashboard
- Real-time case counts for 4 major disease categories
- Animated statistics with change indicators
- Progress bars showing relative severity
- Overall statistics summary

### Regional Disease Map
- Interactive map of Kashmir districts
- Hover tooltips with population and case data
- Severity-based color coding (red, amber, green)
- Animated heatmap effects

### Disease Timeline
- Live feed of recent health reports
- Type-based categorization (respiratory, waterborne, vector, chronic)
- Severity badges and timestamps
- Location tracking

### Trend Analysis
- 6-week case trend charts
- Seasonal disease pattern analysis
- Key insights and recommendations
- Statistical summaries

### Alert Management
- Filterable alert system (all, critical, warning, info)
- Detailed alert cards with actions
- Status tracking (active, monitoring, resolving, completed)
- Priority-based sorting

## 🔧 Customization

### Theme Colors
Update in `tailwind.config.ts`:
```typescript
colors: {
  health: {
    primary: '#2563eb',    // Blue
    secondary: '#dc2626',  // Red
    success: '#16a34a',    // Green
    warning: '#f59e0b',    // Amber
  },
}
```

### Disease Categories
Modify in `DiseaseMetrics.tsx` to add/remove categories

### Districts
Update district data in `RegionalMap.tsx` to match your region

## 📈 Future Enhancements

- Integration with real health APIs
- Machine learning predictions
- Mobile app version
- Export functionality for reports
- Multi-language support (Hindi, Urdu, Kashmiri)
- Advanced data visualization with charts
- Historical data comparison
- Patient management system

## 🏗️ Architecture Highlights

### Component Structure
```
HealthDashboardClient (Main State Container)
├── DiseaseMetrics (Statistics Display)
├── RegionalMap (Geographic Visualization)
├── DiseaseTimeline (Activity Feed)
├── TrendAnalysis (Statistical Charts)
└── AlertPanel (Alert Management)
```

### Data Flow
```
Server Component → Initial Data Fetch
    ↓
Client Component → State Management
    ↓
Child Components → Props & Updates
    ↓
Real-time Updates → useEffect Intervals
```

## 👨‍💻 Developer Notes

This project demonstrates:
- Modern React/Next.js patterns
- TypeScript best practices
- Component reusability
- Performance optimization
- Clean code architecture
- Healthcare domain knowledge

Built with attention to:
- Code quality and maintainability
- User experience and accessibility
- Performance and scalability
- Professional design standards
- Healthcare industry requirements

## 📝 License

This is a portfolio project created for demonstration purposes.

---

**Built for Profound - Demonstrating world-class frontend engineering in healthcare technology**
