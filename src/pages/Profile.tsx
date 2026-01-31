import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MainLayout } from "@/components/MainLayout";
import { User, Mail, Calendar, Download, Settings, LogOut, Edit2, Save, CreditCard, Clock, Activity, Trophy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Demo User",
    email: "demo@sparshmukhti.com",
    joinDate: "October 2025",
    plan: "Yearly",
    nextBilling: "October 2026"
  });

  const handleSave = () => {
    setIsEditing(false);
    toast({
      title: "Profile updated!",
      description: "Your changes have been saved successfully.",
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    toast({
      title: "Logged out",
      description: "You have been logged out successfully.",
    });
    navigate("/login");
  };

  const stats = [
    { label: "Total Sessions", value: "127", icon: <User className="w-5 h-5 text-blue-400" /> },
    { label: "Gestures Performed", value: "2,456", icon: <Activity className="w-5 h-5 text-green-400" /> },
    { label: "Training Completed", value: "100%", icon: <Trophy className="w-5 h-5 text-yellow-400" /> },
    { label: "Hours Saved", value: "43", icon: <Clock className="w-5 h-5 text-purple-400" /> }
  ];

  return (
    <MainLayout>
      <div className="container py-12 px-6 pb-24">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">
              Operative <span className="text-gradient">Profile</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Manage your identity and clearance level
            </p>
          </div>
          <Button onClick={handleLogout} variant="destructive" className="rounded-full shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:bg-destructive/90">
            <LogOut className="w-4 h-4 mr-2" />
            Terminate Session
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Card */}
            <div className="glass p-8 rounded-[2rem] border border-white/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-32 bg-primary/5 rounded-full blur-3xl -z-10 group-hover:bg-primary/10 transition-colors"></div>

              <div className="flex flex-col md:flex-row items-start justify-between mb-8 gap-6">
                <div className="flex items-center gap-6">
                  <div className="p-1 rounded-full bg-gradient-to-br from-primary via-purple-500 to-blue-500">
                    <div className="bg-black rounded-full p-4 border border-white/10">
                      <User className="w-16 h-16 text-white" />
                    </div>
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-1">{profile.name}</h2>
                    <p className="text-muted-foreground flex items-center gap-2">
                      <Mail className="w-4 h-4" /> {profile.email}
                    </p>
                    <Badge className="mt-3 bg-primary/20 text-primary border-primary/50 hover:bg-primary/30">
                      Level 5 Access
                    </Badge>
                  </div>
                </div>
                <Button
                  onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                  className="rounded-full glass-hover border border-white/10 bg-white/5 hover:bg-white/10"
                  variant="outline"
                >
                  {isEditing ? (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </>
                  ) : (
                    <>
                      <Edit2 className="w-4 h-4 mr-2" />
                      Edit Profile
                    </>
                  )}
                </Button>
              </div>

              <div className="space-y-6 max-w-2xl">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-muted-foreground">Codename (Full Name)</Label>
                    <Input
                      id="name"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      disabled={!isEditing}
                      className="glass border-white/10 bg-black/20 focus:border-primary/50 transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-muted-foreground">Comms Link (Email)</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      disabled={!isEditing}
                      className="glass border-white/10 bg-black/20 focus:border-primary/50 transition-colors"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, idx) => (
                <div key={idx} className="glass p-6 rounded-2xl text-center hover:bg-white/5 transition-colors group border border-white/5">
                  <div className="mx-auto w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Activity Card */}
            <div className="glass p-8 rounded-[2rem] border border-white/10">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                Recent Operations
              </h3>
              <div className="space-y-4">
                {[
                  { action: "Completed training module", time: "2 hours ago", icon: "🎯" },
                  { action: "Initiated Studio session", time: "5 hours ago", icon: "🎥" },
                  { action: "Profile clearance updated", time: "1 day ago", icon: "✏️" },
                  { action: "Upgraded to Yearly Plan", time: "3 days ago", icon: "💎" }
                ].map((activity, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
                    <div className="flex items-center gap-4">
                      <span className="text-2xl filter drop-shadow-md">{activity.icon}</span>
                      <span className="font-medium text-white">{activity.action}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{activity.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Subscription & Actions */}
          <div className="space-y-6">
            {/* Subscription Card */}
            <div className="glass p-8 rounded-[2rem] border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-accent" />
                Subscription Status
              </h3>
              <div className="mb-6 text-center p-6 bg-white/5 rounded-2xl border border-white/10">
                <Badge className="mb-2 bg-gradient-to-r from-primary to-purple-600 text-white border-0 px-4 py-1">
                  {profile.plan} Plan
                </Badge>
                <div className="text-sm text-green-400 font-semibold mt-2 flex items-center justify-center gap-1">
                  <Activity className="w-3 h-3" /> Active Status
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground flex items-center gap-2"><Calendar className="w-4 h-4" /> Joined</span>
                  <span className="font-medium text-white">{profile.joinDate}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground flex items-center gap-2"><Clock className="w-4 h-4" /> Renewal</span>
                  <span className="font-medium text-white">{profile.nextBilling}</span>
                </div>
              </div>

              <div className="space-y-3">
                <Button className="w-full btn-neon">
                  Manage Subscription
                </Button>
                <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 text-muted-foreground">
                  View Billing History
                </Button>
              </div>
            </div>

            {/* Download Card */}
            <div className="glass p-8 rounded-[2rem] border border-white/10 bg-gradient-to-br from-black/60 to-primary/10">
              <h3 className="text-xl font-bold mb-2 text-white">Neural Bridge</h3>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                Download the desktop client for full OBS Studio integration and low-latency processing.
              </p>
              <Button className="w-full gap-2 shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-shadow bg-white text-black hover:bg-white/90">
                <Download className="w-4 h-4" />
                Download App
              </Button>
            </div>

            {/* Quick Settings */}
            <div className="glass p-8 rounded-[2rem] border border-white/10">
              <h3 className="text-xl font-bold mb-4">Quick Config</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start border-white/10 hover:bg-white/5 text-muted-foreground hover:text-white" onClick={() => navigate('/settings')}>
                  <Settings className="w-4 h-4 mr-3" />
                  System Settings
                </Button>
                <Button variant="outline" className="w-full justify-start border-white/10 hover:bg-white/5 text-muted-foreground hover:text-white" onClick={() => navigate('/contact')}>
                  <Mail className="w-4 h-4 mr-3" />
                  Support Channel
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Profile;
