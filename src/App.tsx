import React, { useState } from 'react';
import { LoginPage } from './components/login-page';
import { SidebarNav } from './components/sidebar-nav';
import { Dashboard } from './components/dashboard';
import { AIPlan } from './components/ai-plan';
import { Simulator } from './components/simulator';
import { DepotHeatmap } from './components/depot-heatmap';
import { Reports } from './components/reports';
import { Branding } from './components/branding';
import { AIAssistant } from './components/ai-assistant';
import { Button } from './components/ui/button';
import { MessageSquare, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [activeView, setActiveView] = useState('dashboard');
  const [showFloatingAI, setShowFloatingAI] = useState(false);

  const handleLogin = (role: string) => {
    setUserRole(role);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole('');
    setActiveView('dashboard');
  };

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'ai-plan':
        return <AIPlan />;
      case 'simulator':
        return <Simulator />;
      case 'depot-heatmap':
        return <DepotHeatmap />;
      case 'reports':
        return <Reports />;
      case 'branding':
        return <Branding />;
      case 'ai-assistant':
        return <AIAssistant />;
      default:
        return <Dashboard />;
    }
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-[#E0E1DD] relative">
      <SidebarNav 
        activeView={activeView}
        onViewChange={setActiveView}
        onLogout={handleLogout}
        userRole={userRole}
      />
      <main className="flex-1 overflow-auto">
        {renderActiveView()}
      </main>

      {/* Floating AI Assistant Button */}
      {activeView !== 'ai-assistant' && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <Button
            onClick={() => setShowFloatingAI(!showFloatingAI)}
            className="rounded-full w-14 h-14 bg-gradient-to-r from-[#415A77] to-[#778DA9] hover:from-[#1B263B] hover:to-[#415A77] shadow-lg hover:shadow-xl transition-all duration-300"
            size="icon"
          >
            <MessageSquare size={24} className="text-white" />
          </Button>
        </motion.div>
      )}

      {/* Floating AI Assistant Panel */}
      <AnimatePresence>
        {showFloatingAI && (
          <motion.div
            initial={{ opacity: 0, x: 400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 400 }}
            className="fixed bottom-24 right-6 w-96 h-[500px] bg-white rounded-lg shadow-2xl border border-[#415A77]/20 z-40 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-[#415A77] to-[#778DA9] p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <MessageSquare size={20} />
                <span className="font-semibold">AI Assistant</span>
              </div>
              <Button
                onClick={() => setShowFloatingAI(false)}
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20 w-8 h-8"
              >
                <X size={16} />
              </Button>
            </div>
            <div className="p-4 h-full overflow-auto">
              <div className="text-sm text-[#415A77] mb-4">
                Quick chat with ClearTrack AI. For full features, visit the AI Assistant module.
              </div>
              <div className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start text-left h-auto p-3"
                  onClick={() => {
                    setActiveView('ai-assistant');
                    setShowFloatingAI(false);
                  }}
                >
                  <div>
                    <div className="font-medium">Open Full AI Assistant</div>
                    <div className="text-xs text-[#415A77]/70">Access all features and chat history</div>
                  </div>
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left h-auto p-3"
                  onClick={() => {
                    setActiveView('dashboard');
                    setShowFloatingAI(false);
                  }}
                >
                  <div>
                    <div className="font-medium">Show Fleet Status</div>
                    <div className="text-xs text-[#415A77]/70">View current operations dashboard</div>
                  </div>
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left h-auto p-3"
                  onClick={() => {
                    setActiveView('ai-plan');
                    setShowFloatingAI(false);
                  }}
                >
                  <div>
                    <div className="font-medium">Check AI Recommendations</div>
                    <div className="text-xs text-[#415A77]/70">View ranked induction plans</div>
                  </div>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}