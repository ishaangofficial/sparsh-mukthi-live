import { useState } from "react";
import { MainLayout } from "@/components/MainLayout";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Settings as SettingsIcon,
  Hand,
  Zap,
  Palette,
  Shield,
  Save,
  RotateCcw
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Settings = () => {
  const { toast } = useToast();
  const [sensitivity, setSensitivity] = useState([7]);
  const [smoothing, setSmoothing] = useState([5]);
  const [settings, setSettings] = useState({
    soundEffects: true,
    hapticFeedback: false,
    showCursor: true,
    autoStart: false,
    darkMode: true,
    notifications: true
  });

  const handleSave = () => {
    toast({
      title: "Configuration Updated",
      description: "Neural interface parameters synchronized successfully.",
    });
  };

  return (
    <MainLayout>
      <div className="container py-12 px-6 pb-24">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">
              System <span className="text-gradient">Configuration</span>
            </h1>
            <p className="text-lg text-muted-foreground">Calibration and preferences for neural interface</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-full border-white/10 hover:bg-white/5">
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset Defaults
            </Button>
            <Button onClick={handleSave} className="rounded-full btn-neon">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>

        <Tabs defaultValue="gestures" className="w-full">
          <div className="flex justify-center mb-10">
            <TabsList className="bg-black/40 border border-white/10 p-1 rounded-full backdrop-blur-xl h-auto flex-wrap justify-center">
              <TabsTrigger value="gestures" className="rounded-full px-6 py-3 data-[state=active]:bg-primary data-[state=active]:text-black transition-all gap-2">
                <Hand className="w-4 h-4" /> Gestures
              </TabsTrigger>
              <TabsTrigger value="performance" className="rounded-full px-6 py-3 data-[state=active]:bg-primary data-[state=active]:text-black transition-all gap-2">
                <Zap className="w-4 h-4" /> Performance
              </TabsTrigger>
              <TabsTrigger value="appearance" className="rounded-full px-6 py-3 data-[state=active]:bg-primary data-[state=active]:text-black transition-all gap-2">
                <Palette className="w-4 h-4" /> Interface
              </TabsTrigger>
              <TabsTrigger value="privacy" className="rounded-full px-6 py-3 data-[state=active]:bg-primary data-[state=active]:text-black transition-all gap-2">
                <Shield className="w-4 h-4" /> Security
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Gestures Tab */}
            <TabsContent value="gestures" className="space-y-6 animate-fade-in">
              <div className="glass p-8 rounded-[2rem] border border-white/10">
                <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                  <Hand className="w-5 h-5 text-primary" />
                  Motion Sensitivity
                </h3>

                <div className="space-y-8">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-lg font-medium">Cursor Responsiveness</Label>
                      <Badge variant="outline" className="text-primary border-primary/30 px-3 py-1 text-base">{sensitivity[0]}</Badge>
                    </div>
                    <Slider
                      value={sensitivity}
                      onValueChange={setSensitivity}
                      min={1}
                      max={10}
                      step={1}
                      className="py-4"
                    />
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
                      Lower values for precision tasks, higher for navigation speed
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-lg font-medium">Motion Smoothing</Label>
                      <Badge variant="outline" className="text-primary border-primary/30 px-3 py-1 text-base">{smoothing[0]}</Badge>
                    </div>
                    <Slider
                      value={smoothing}
                      onValueChange={setSmoothing}
                      min={1}
                      max={10}
                      step={1}
                      className="py-4"
                    />
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
                      Higher values reduce jitter but increase latency
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass p-8 rounded-[2rem] border border-white/10">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <SettingsIcon className="w-5 h-5 text-primary" />
                  Behavioral Settings
                </h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="space-y-1">
                      <Label className="text-base">Show Virtual Cursor</Label>
                      <p className="text-sm text-muted-foreground">Display visual overlay for tracking</p>
                    </div>
                    <Switch
                      checked={settings.showCursor}
                      onCheckedChange={(checked) => setSettings({ ...settings, showCursor: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="space-y-1">
                      <Label className="text-base">Audio Feedback</Label>
                      <p className="text-sm text-muted-foreground">Play confirming sounds for gestures</p>
                    </div>
                    <Switch
                      checked={settings.soundEffects}
                      onCheckedChange={(checked) => setSettings({ ...settings, soundEffects: checked })}
                    />
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Performance Tab */}
            <TabsContent value="performance" className="space-y-6 animate-fade-in">
              <div className="glass p-8 rounded-[2rem] border border-white/10">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-400" />
                  System Optimization
                </h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="space-y-1">
                      <Label className="text-base">Auto-Connect Camera</Label>
                      <p className="text-sm text-muted-foreground">Initialize vision system on startup</p>
                    </div>
                    <Switch
                      checked={settings.autoStart}
                      onCheckedChange={(checked) => setSettings({ ...settings, autoStart: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="space-y-1">
                      <Label className="text-base">Haptic Feedback</Label>
                      <p className="text-sm text-muted-foreground">Vibrate device on successful triggers</p>
                    </div>
                    <Switch
                      checked={settings.hapticFeedback}
                      onCheckedChange={(checked) => setSettings({ ...settings, hapticFeedback: checked })}
                    />
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Appearance Tab */}
            <TabsContent value="appearance" className="space-y-6 animate-fade-in">
              <div className="glass p-8 rounded-[2rem] border border-white/10">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Palette className="w-5 h-5 text-purple-400" />
                  Visual Preferences
                </h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="space-y-1">
                      <Label className="text-base">Dark Mode</Label>
                      <p className="text-sm text-muted-foreground">Force dark theme for high contrast (Recommended)</p>
                    </div>
                    <Switch
                      checked={settings.darkMode}
                      onCheckedChange={(checked) => setSettings({ ...settings, darkMode: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="space-y-1">
                      <Label className="text-base">Heads-up Notifications</Label>
                      <p className="text-sm text-muted-foreground">Show gesture recognition alerts</p>
                    </div>
                    <Switch
                      checked={settings.notifications}
                      onCheckedChange={(checked) => setSettings({ ...settings, notifications: checked })}
                    />
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Privacy Tab */}
            <TabsContent value="privacy" className="space-y-6 animate-fade-in">
              <div className="glass p-8 rounded-[2rem] border border-white/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-32 bg-green-500/5 rounded-full blur-3xl -z-10"></div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-400" />
                  Privacy & Security
                </h3>
                <div className="space-y-4">
                  {[
                    "All video processing happens locally in your browser",
                    "No biometric data is sent to external servers",
                    "Camera feed is never recorded, stored, or transmitted",
                    "Open source auditing available for all core modules"
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-green-500/5 border border-green-500/10">
                      <span className="text-green-400 mt-1">✓</span>
                      <span className="text-muted-foreground text-sm leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </MainLayout>
  );
};

export default Settings;
