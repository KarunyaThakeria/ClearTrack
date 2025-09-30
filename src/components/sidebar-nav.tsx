import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Brain, 
  FlaskConical, 
  MapPin, 
  FileText, 
  Tag, 
  MessageSquare,
  Train,
  Zap,
  LogOut
} from 'lucide-react';
import { Button } from './ui/button';

interface SidebarNavProps {
  activeView: string;
  onViewChange: (view: string) => void;
  onLogout: () => void;
  userRole: string;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'ai-plan', label: 'AI Plan', icon: Brain },
  { id: 'simulator', label: 'Simulator', icon: FlaskConical },
  { id: 'depot-heatmap', label: 'Depot Heat Map', icon: MapPin },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'branding', label: 'Branding', icon: Tag },
];

export const SidebarNav: React.FC<SidebarNavProps> = ({ 
  activeView, 
  onViewChange, 
  onLogout, 
  userRole 
}) => {
  return (
    <div className="w-64 h-screen bg-[#0D1B2A] flex flex-col">
      {/* Logo Section */}
      <div className="p-6 border-b border-[#1B263B]">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Train size={32} className="text-[#778DA9]" />
            <motion.div
              className="absolute -top-1 -right-1 w-3 h-3 bg-[#778DA9] rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          <div className="min-w-0">
            <h1 className="text-white text-lg font-bold truncate">KMRL</h1>
            <h2 className="text-[#778DA9] text-sm font-medium truncate">ClearTrack</h2>
            <p className="text-[#778DA9] text-xs capitalize bg-[#415A77]/20 px-2 py-1 rounded-full mt-1 inline-block truncate">
              {userRole}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const isActive = activeView === item.id;
            const Icon = item.icon;
            
            return (
              <motion.div
                key={item.id}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  variant="ghost"
                  className={`w-full justify-start gap-3 h-12 text-left transition-all duration-200 min-w-0 ${
                    isActive 
                      ? 'bg-[#415A77] text-white hover:bg-[#415A77]/90' 
                      : 'text-[#778DA9] hover:text-white hover:bg-[#1B263B]'
                  }`}
                  onClick={() => onViewChange(item.id)}
                >
                  <Icon size={20} className="flex-shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Button>
              </motion.div>
            );
          })}
        </div>
      </nav>

      {/* AI Assistant Button */}
      <div className="p-4 border-t border-[#1B263B]">
        <motion.div
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button
            variant="ghost"
            className={`w-full justify-start gap-3 h-12 text-left transition-all duration-200 min-w-0 ${
              activeView === 'ai-assistant'
                ? 'bg-[#415A77] text-white hover:bg-[#415A77]/90' 
                : 'text-[#778DA9] hover:text-white hover:bg-[#1B263B]'
            }`}
            onClick={() => onViewChange('ai-assistant')}
          >
            <MessageSquare size={20} className="flex-shrink-0" />
            <span className="truncate">AI Assistant</span>
          </Button>
        </motion.div>
      </div>

      {/* Logout Section */}
      <div className="p-4 border-t border-[#1B263B]">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 h-12 text-[#778DA9] hover:text-white hover:bg-[#1B263B] transition-all duration-200 min-w-0"
          onClick={onLogout}
        >
          <LogOut size={20} className="flex-shrink-0" />
          <span className="truncate">Logout</span>
        </Button>
      </div>
    </div>
  );
};