import { useState } from "react";
import { MainLayout } from "@/components/MainLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import {
  Activity,
  TrendingUp,
  Clock,
  Target,
  Award,
  BarChart3,
  Zap,
  Play,
  FileText,
  ChevronRight
} from "lucide-react";

const Dashboard = () => {
  const [stats] = useState({
    totalGestures: 1247,
    sessionsToday: 8,
    accuracy: 94,
    avgResponseTime: 120,
    streak: 12,
    level: 5
  });

  const recentGestures = [
    { name: "Cursor Move", count: 456, trend: "+12%", bg: "bg-[#A7F3D0]" },
    { name: "Left Click", count: 234, trend: "+8%", bg: "bg-[#C7D2FE]" },
    { name: "Scroll", count: 189, trend: "+15%", bg: "bg-[#FFD1B3]" },
    { name: "Zoom", count: 98, trend: "+5%", bg: "bg-[#FDE68A]" },
    { name: "Right Click", count: 67, trend: "+3%", bg: "bg-[#D1FAE5]" }
  ];

  return (
    <MainLayout>
      <div className="container-wide py-20 px-4 md:px-12 pb-40">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-10">
          <div className="text-center md:text-left">
            <h1 className="text-5xl md:text-8xl font-extrabold uppercase tracking-tighter text-slate-800 leading-[0.8]">
              Activity <span className="text-primary italic">Dashboard</span>
            </h1>
            <p className="text-lg md:text-xl font-medium text-slate-400 mt-4 italic">Track your neural interface mastery</p>
          </div>
          <div className="soft-card bg-white px-8 md:px-10 py-5 shadow-soft-xl border-white rounded-[2.5rem] flex items-center gap-6">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center shadow-soft">
              <Award className="w-8 h-8 text-primary" strokeWidth={2.5} />
            </div>
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Status Level</span>
              <span className="text-xl md:text-2xl font-extrabold text-slate-800 uppercase tracking-tight">Level {stats.level} Member</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 mb-20">
          {[
            { icon: Activity, value: stats.totalGestures, label: "Total Gestures", color: "bg-emerald-50", textColor: "text-emerald-500" },
            { icon: Target, value: `${stats.accuracy}%`, label: "Accuracy", color: "bg-orange-50", textColor: "text-orange-500", hasProgress: true },
            { icon: Clock, value: `${stats.avgResponseTime}ms`, label: "Latency", color: "bg-primary/5", textColor: "text-primary" },
            { icon: Zap, value: `${stats.streak} days`, label: "Consistency", color: "bg-secondary/5", textColor: "text-secondary" }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`soft-card p-10 ${stat.color} border-white shadow-soft-lg flex flex-col justify-between h-64 group hover:-translate-y-2 transition-transform`}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="p-4 bg-white rounded-2xl shadow-soft group-hover:scale-110 transition-all">
                  <stat.icon className={`w-6 h-6 ${stat.textColor}`} strokeWidth={2.5} />
                </div>
                <Badge className="bg-white text-slate-400 text-[10px] font-bold border-none shadow-soft px-3 py-1">LIVE</Badge>
              </div>
              <div className="space-y-2">
                <p className="text-5xl font-extrabold italic uppercase text-slate-800 leading-none tracking-tighter">{stat.value}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">{stat.label}</p>
                {stat.hasProgress && (
                  <div className="w-full h-2 bg-white rounded-full mt-4 overflow-hidden p-0.5 shadow-inner-soft">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${stats.accuracy}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-orange-400 rounded-full"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 md:gap-16">
          {/* Recent Activity */}
          <div className="lg:col-span-2 space-y-10">
            <div className="flex items-center gap-6 mb-4">
              <div className="p-4 bg-emerald-50 rounded-2xl shadow-soft">
                <BarChart3 className="w-8 h-8 text-emerald-500" strokeWidth={2.5} />
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold uppercase italic tracking-tight text-slate-800">Gesture Analytics</h2>
            </div>

            <div className="grid gap-6">
              {recentGestures.map((gesture, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 12 }}
                  className="soft-card p-8 bg-white border-white flex items-center justify-between shadow-soft-lg group cursor-pointer hover:shadow-soft-xl transition-all"
                >
                  <div className="flex items-center gap-8">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-extrabold text-xl shadow-soft group-hover:scale-110 transition-all ${gesture.bg.replace('bg-', 'bg-opacity-20 bg-')} text-slate-700`}>
                      {i + 1}
                    </div>
                    <div>
                      <p className="font-extrabold text-2xl uppercase tracking-tight text-slate-800 leading-none">{gesture.name}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2 italic">{gesture.count} Invocations</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <Badge className="bg-slate-50 text-emerald-500 border-none font-bold italic px-5 py-2 shadow-soft rounded-full text-xs">
                      <TrendingUp className="w-4 h-4 mr-2" strokeWidth={3} />
                      {gesture.trend}
                    </Badge>
                    <ChevronRight className="w-6 h-6 text-slate-300 opacity-50 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-12">
            <div className="flex items-center gap-6 mb-4">
              <div className="p-4 bg-primary/10 rounded-2xl shadow-soft">
                <Zap className="w-8 h-8 text-primary" strokeWidth={2.5} />
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold uppercase italic tracking-tight text-slate-800">Quick Start</h2>
            </div>
            <div className="space-y-6">
              {[
                { label: "Start Session", icon: Play, color: "bg-primary text-white", shadow: "shadow-primary/20" },
                { label: "Training Mode", icon: Target, color: "bg-slate-900 text-white", shadow: "shadow-slate-900/10" },
                { label: "Neural Reports", icon: FileText, color: "bg-white text-slate-600", shadow: "shadow-soft-lg" }
              ].map((action, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full soft-btn ${action.color} py-8 px-10 flex items-center justify-between group ${action.shadow} h-24 border-none shadow-soft-xl`}
                >
                  <div className="flex items-center gap-8">
                    <action.icon className="w-8 h-8 group-hover:rotate-12 transition-transform" strokeWidth={2.5} />
                    <span className="text-2xl font-extrabold italic tracking-tight uppercase leading-none">{action.label}</span>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-soft border border-white/10">
                    <ChevronRight className={`w-6 h-6 ${action.color.includes('white') ? 'text-slate-400' : 'text-white'}`} strokeWidth={3} />
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="soft-card p-10 bg-slate-50 border-white relative overflow-hidden shadow-inner-soft">
              <p className="text-[10px] font-bold uppercase text-slate-300 tracking-[0.3em] mb-6 italic">Neural Status Monitor</p>
              <div className="flex items-center gap-4">
                <div className="w-4 h-4 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.3)]" />
                <span className="text-sm font-bold italic text-slate-500 uppercase tracking-widest leading-none">Node_01: Stable (0.2ms)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </MainLayout>
  );
};

export default Dashboard;
