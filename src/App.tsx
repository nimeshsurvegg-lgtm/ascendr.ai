import React, { useState, useEffect } from 'react';
import { StudentProvider, useStudent } from './context/StudentContext';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { DashboardView } from './views/DashboardView';
import { LandingPageView } from './views/LandingPageView';
import { DiscoveryView } from './views/DiscoveryView';
import { SkillGapView } from './views/SkillGapView';
import { RoadmapView } from './views/RoadmapView';
import { SimulatorsView } from './views/SimulatorsView';
import { TutorView } from './views/TutorView';
import { CodingLabView } from './views/CodingLabView';
import { DebuggingArenaView } from './views/DebuggingArenaView';
import { ProjectStudioView } from './views/ProjectStudioView';
import { WorkflowView } from './views/WorkflowView';
import { AssessmentsView } from './views/AssessmentsView';
import { SkillPassportView } from './views/SkillPassportView';
import { ResumeBuilderView } from './views/ResumeBuilderView';
import { PortfolioView } from './views/PortfolioView';
import { InterviewsView } from './views/InterviewsView';
import { OpportunitiesView } from './views/OpportunitiesView';
import { TrackerView } from './views/TrackerView';
import { ScamShieldView } from './views/ScamShieldView';
import { DigitalTwinView } from './views/DigitalTwinView';
import { ProfileView } from './views/ProfileView';
import { OnboardingView } from './views/OnboardingView';

const MainLayout: React.FC = () => {
  const { activeTab, toastMessage } = useStudent();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'landing':
        return <LandingPageView />;
      case 'onboarding':
        return <OnboardingView />;
      case 'dashboard':
        return <DashboardView />;
      case 'discovery':
        return <DiscoveryView />;
      case 'gaps':
        return <SkillGapView />;
      case 'roadmap':
        return <RoadmapView />;
      case 'simulators':
        return <SimulatorsView />;
      case 'tutor':
        return <TutorView />;
      case 'coding_lab':
        return <CodingLabView />;
      case 'debugging':
        return <DebuggingArenaView />;
      case 'projects':
        return <ProjectStudioView />;
      case 'workflow':
        return <WorkflowView />;
      case 'assessments':
        return <AssessmentsView />;
      case 'passport':
        return <SkillPassportView />;
      case 'resume':
        return <ResumeBuilderView />;
      case 'portfolio':
        return <PortfolioView />;
      case 'interviews':
        return <InterviewsView />;
      case 'opportunities':
        return <OpportunitiesView />;
      case 'tracker':
        return <TrackerView />;
      case 'scam_shield':
        return <ScamShieldView />;
      case 'twin':
        return <DigitalTwinView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <DashboardView />;
    }
  };

  const isPublicOrOnboarding = activeTab === 'landing' || activeTab === 'onboarding';

  if (isPublicOrOnboarding) {
    return (
      <div className="min-h-screen bg-[#060911] text-slate-100 selection:bg-amber-500/30 selection:text-white">
        <main className="w-full min-h-screen">
          {renderActiveView()}
        </main>

        {/* Floating Notification Toast */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-2xl bg-slate-900 text-white font-bold text-xs shadow-2xl flex items-center gap-2 animate-in slide-in-from-bottom-5 border border-amber-500/40">
            <span className="text-amber-400">✦</span>
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex selection:bg-indigo-500/30 selection:text-white">
      {/* Ascendr Student Workspace Sidebar */}
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col min-h-screen min-w-0 max-w-full overflow-x-hidden transition-all duration-300 ease-in-out ${
          collapsed ? 'lg:ml-20' : 'lg:ml-72'
        }`}
      >
        <TopHeader
          onOpenMobileSidebar={() => setMobileOpen(true)}
          collapsed={collapsed}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto min-w-0 animate-in fade-in duration-200">
          {renderActiveView()}
        </main>
      </div>

      {/* Floating Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-2xl bg-slate-900 text-white font-bold text-xs shadow-2xl flex items-center gap-2 animate-in slide-in-from-bottom-5 border border-indigo-500/40">
          <span className="text-emerald-400">✓</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <StudentProvider>
      <MainLayout />
    </StudentProvider>
  );
}

export default App;
