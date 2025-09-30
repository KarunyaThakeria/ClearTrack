import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Train, Users, Settings, TrendingUp, Zap, Shield } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginPageProps {
  onLogin: (role: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const roles = [
    { value: 'supervisor', label: 'Supervisor', description: 'Fleet oversight and operations', icon: Users },
    { value: 'planner', label: 'Planner', description: 'Schedule and route management', icon: Settings },
    { value: 'analyst', label: 'Analyst', description: 'Data analysis and reporting', icon: TrendingUp }
  ];

  const features = [
    { icon: Zap, title: 'AI-Powered Planning', description: 'Intelligent induction scheduling' },
    { icon: TrendingUp, title: 'Real-time Analytics', description: 'Live fleet performance monitoring' },
    { icon: Shield, title: 'Safety Compliance', description: 'Automated safety checks' },
    { icon: Train, title: 'Fleet Management', description: 'Comprehensive train operations' }
  ];

  const handleLogin = () => {
    if (selectedRole && username && password) {
      onLogin(selectedRole);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0D1B2A] via-[#1B263B] to-[#415A77] flex items-center justify-center p-4">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#0D1B2A] via-[#415A77] to-[#778DA9] opacity-80"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-[#778DA9] via-[#415A77] to-[#0D1B2A] opacity-80"
          animate={{ x: ['100%', '-100%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />
        
        {/* Metro line animations */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 bg-gradient-to-b from-transparent via-[#778DA9] to-transparent opacity-20"
            style={{
              left: `${20 + i * 15}%`,
              height: '100vh'
            }}
            animate={{ y: ['-100vh', '100vh'] }}
            transition={{
              duration: 6 + i,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 0.5
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Branding and Features */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white space-y-8"
        >
          {/* Logo and Title */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center lg:justify-start gap-4 mb-6"
            >
              <div className="relative">
                <Train size={48} className="text-[#778DA9]" />
                <motion.div
                  className="absolute -top-1 -right-1 w-3 h-3 bg-[#778DA9] rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-[#778DA9] to-[#E0E1DD] bg-clip-text text-transparent">
                  KMRL
                </h1>
                <div className="text-xl lg:text-2xl font-semibold text-[#778DA9]">
                  Clear<span className="text-[#E0E1DD]">Track</span>
                </div>
              </div>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-lg text-[#E0E1DD]/80 max-w-lg mx-auto lg:mx-0"
            >
              AI-driven decision-support system for Kochi Metro Rail Limited. 
              Optimize fleet management with intelligent planning and real-time insights.
            </motion.p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
              >
                <feature.icon size={24} className="text-[#778DA9] mb-2" />
                <h3 className="font-semibold text-white text-sm">{feature.title}</h3>
                <p className="text-xs text-[#E0E1DD]/80">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* System Status */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-2 justify-center lg:justify-start"
          >
            <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
              System Online
            </Badge>
            <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
              15 Trains Active
            </Badge>
            <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
              AI Assistant Ready
            </Badge>
          </motion.div>
        </motion.div>

        {/* Right Side - Login Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Card className="bg-white/95 backdrop-blur-sm border-white/20 shadow-2xl">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-[#0D1B2A]">Welcome Back</CardTitle>
              <CardDescription className="text-[#415A77]">
                Sign in to access ClearTrack dashboard
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="username" className="text-[#0D1B2A] font-medium">Username</Label>
                  <Input
                    id="username"
                    type="text"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="border-[#415A77]/20 focus:border-[#778DA9] focus:ring-[#778DA9]/20"
                  />
                </div>
                
                <div>
                  <Label htmlFor="password" className="text-[#0D1B2A] font-medium">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border-[#415A77]/20 focus:border-[#778DA9] focus:ring-[#778DA9]/20"
                  />
                </div>

                <div>
                  <Label htmlFor="role" className="text-[#0D1B2A] font-medium">Role</Label>
                  <Select value={selectedRole} onValueChange={setSelectedRole}>
                    <SelectTrigger className="border-[#415A77]/20 focus:border-[#778DA9] focus:ring-[#778DA9]/20">
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role) => {
                        const Icon = role.icon;
                        return (
                          <SelectItem key={role.value} value={role.value}>
                            <div className="flex items-center gap-2 min-w-0">
                              <Icon size={16} className="text-[#415A77] flex-shrink-0" />
                              <div className="min-w-0 flex-1">
                                <div className="font-medium truncate">{role.label}</div>
                                <div className="text-xs text-[#415A77]/70 truncate">{role.description}</div>
                              </div>
                            </div>
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button 
                onClick={handleLogin}
                disabled={!selectedRole || !username || !password}
                className="w-full bg-gradient-to-r from-[#415A77] to-[#778DA9] hover:from-[#1B263B] hover:to-[#415A77] text-white font-semibold py-3 transition-all duration-300"
              >
                <span className="truncate">Sign In to ClearTrack</span>
              </Button>

              <div className="text-center text-sm text-[#415A77]/70">
                Demo credentials: Any username/password with selected role
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-4 left-4 right-4 text-center text-xs text-white/60"
      >
        © 2024 Kochi Metro Rail Limited | ClearTrack v2.0 | Powered by AI
      </motion.div>
    </div>
  );
};