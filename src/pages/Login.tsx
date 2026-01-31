import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Hand, Sparkles, Lock, Mail, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

const Login = () => {
  const { toast } = useToast();
  const navigate = useNavigate();

  const demoCredentials = {
    email: "demo@sparshmukhti.com",
    password: "demo123"
  };

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleLogin = (values: z.infer<typeof loginSchema>) => {
    if (values.email === demoCredentials.email && values.password === demoCredentials.password) {
      localStorage.setItem("isAuthenticated", "true");
      toast({
        title: "Access Granted",
        description: "Welcome back, Operator.",
        className: "bg-green-500/10 border-green-500/20 text-green-500",
      });
      navigate("/");
    } else {
      toast({
        title: "Access Denied",
        description: "Invalid credentials. Please verify your identity.",
        variant: "destructive"
      });
    }
  };

  const handleAutoFill = () => {
    form.setValue("email", demoCredentials.email);
    form.setValue("password", demoCredentials.password);
    toast({
      title: "Credentials Injected",
      description: "Demo clearance codes applied.",
    });
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <div className="glass p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden backdrop-blur-xl">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

          <div className="text-center space-y-8 mb-8">
            {/* Logo */}
            <div className="flex justify-center">
              <div className="p-4 bg-primary/10 rounded-2xl animate-pulse-glow border border-primary/20 shadow-[0_0_15px_rgba(var(--primary),0.3)]">
                <Hand className="w-10 h-10 text-primary" />
              </div>
            </div>

            {/* Header */}
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-white">System Access</h1>
              <p className="text-muted-foreground">Authenticate to enter Command Center</p>
            </div>
          </div>

          {/* Login form */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleLogin)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="text-left">
                    <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground ml-1">Identity</FormLabel>
                    <FormControl>
                      <div className="relative group">
                        <Mail className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <Input
                          type="email"
                          placeholder="Example: operative@unit.com"
                          className="pl-10 h-11 bg-black/40 border-white/10 focus:border-primary/50 rounded-xl transition-all"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="text-left">
                    <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground ml-1">Security Key</FormLabel>
                    <FormControl>
                      <div className="relative group">
                        <Lock className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <Input
                          type="password"
                          placeholder="••••••••"
                          className="pl-10 h-11 bg-black/40 border-white/10 focus:border-primary/50 rounded-xl transition-all"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full h-11 btn-neon text-base font-medium rounded-xl group relative overflow-hidden" size="lg">
                <span className="relative z-10 flex items-center gap-2">
                  Initialize Session <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </form>
          </Form>

          {/* Demo badge */}
          <div className="mt-8 pt-6 border-t border-white/10 relative">
            <div className="glass-hover px-4 py-3 rounded-xl border border-white/5 bg-white/5 cursor-pointer flex items-center justify-between group transition-all hover:bg-white/10" onClick={handleAutoFill}>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-white">Guest Access</p>
                  <p className="text-xs text-muted-foreground">Auto-fill demo credentials</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </div>

            {/* Demo info expanded details (optional, kept for clarity if needed, or rely on autofill) */}
            <div className="text-xs text-center text-muted-foreground/60 font-mono mt-4">
              SECURE CONNECTION ESTABLISHED
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;