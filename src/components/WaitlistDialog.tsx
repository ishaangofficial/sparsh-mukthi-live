import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Mail, CheckCircle2, Github, User, Loader2, MessageSquarePlus, Sparkles, ArrowRight } from "lucide-react";
import { addToWaitlist, isEmailInWaitlist } from "@/integrations/firebase/helpers";
import { supabase } from "@/integrations/supabase/client";
import SuggestionDialog from "./SuggestionDialog";

interface WaitlistDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const WaitlistDialog = ({ open, onOpenChange }: WaitlistDialogProps) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showSuggestion, setShowSuggestion] = useState(false);
  const { toast } = useToast();

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate fields
    if (!name || name.trim().length === 0) {
      toast({
        title: "Name required",
        description: "Please enter your name",
        variant: "destructive",
      });
      return;
    }

    if (!email || !emailRegex.test(email)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }

    // Prevent duplicate submissions
    if (loading) return;

    setLoading(true);

    try {
      // Check if email already exists
      const emailExists = await isEmailInWaitlist(email);

      if (emailExists) {
        toast({
          title: "Already registered",
          description: "This email is already on the waitlist!",
          variant: "destructive",
        });
        setLoading(false);
        return;
      }

      // Add to waitlist (Firebase)
      await addToWaitlist(email.trim(), name.trim());

      // Send confirmation email via Supabase Edge Function (Resend)
      const { error: emailError } = await supabase.functions.invoke('send-confirmation-email', {
        body: { email: email.trim() }
      });

      if (emailError) {
        console.error("Error sending email:", emailError);
        // We don't block success if email fails, but we log it.
      }

      setSubmitted(true);

      toast({
        title: "You're on the waitlist! 🎉",
        description: "Check your email for confirmation.",
      });

      // Clear form and close after 2 seconds
      setTimeout(() => {
        setSubmitted(false);
        setEmail("");
        setName("");
        onOpenChange(false);
      }, 3000);
    } catch (error) {
      console.error("Error:", error);
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 overflow-hidden bg-transparent border-none shadow-none">
        <div className="neo-card bg-white border-[3px] border-black p-8 relative overflow-hidden shadow-[12px_12px_0px_#000]">
          {/* Background Decor */}
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <Sparkles className="w-24 h-24 rotate-12" />
          </div>

          <DialogHeader className="mb-8 relative z-10 text-left">
            <div className="w-12 h-12 bg-[#A7F3D0] border-[3px] border-black rounded-full flex items-center justify-center mb-4 shadow-[4px_4px_0px_#000]">
              <Sparkles className="w-6 h-6 text-black" />
            </div>
            <DialogTitle className="text-3xl font-black uppercase tracking-tighter">Join the Waitlist</DialogTitle>
            <DialogDescription className="text-base font-bold text-black/60 italic">
              Get early access to the SparshMukhti desktop app with full OBS Studio integration.
            </DialogDescription>
          </DialogHeader>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs font-black uppercase tracking-widest">Name</Label>
                  <div className="relative">
                    <User className="absolute left-4 top-4 h-5 w-5 text-black/40" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="YOUR NAME"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pl-12 h-14 border-[3px] border-black rounded-xl font-bold focus-visible:ring-0 focus-visible:ring-offset-0 shadow-[4px_4px_0px_#000] placeholder:text-black/20"
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs font-black uppercase tracking-widest">Email address</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-4 h-5 w-5 text-black/40" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="YOU@EXAMPLE.COM"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-12 h-14 border-[3px] border-black rounded-xl font-bold focus-visible:ring-0 focus-visible:ring-offset-0 shadow-[4px_4px_0px_#000] placeholder:text-black/20"
                      required
                      disabled={loading}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-[#f0f9ff] border-[3px] border-black rounded-xl p-4 space-y-3 relative">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-black uppercase tracking-widest text-black/40">Includes</p>
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-400 border border-black" />
                    <div className="w-2 h-2 rounded-full bg-yellow-400 border border-black" />
                    <div className="w-2 h-2 rounded-full bg-green-400 border border-black" />
                  </div>
                </div>
                <ul className="text-sm font-bold space-y-2">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-600" /> Native OBS Studio plugin</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-600" /> Advanced gesture customization</li>
                </ul>
              </div>

              <DialogFooter className="flex-col gap-4 pt-2">
                <Button
                  type="submit"
                  className="w-full h-16 bg-[#C7D2FE] text-black border-[3px] border-black shadow-[6px_6px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_#000] transition-all text-xl font-black uppercase tracking-widest"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-6 h-6 mr-3 animate-spin" />
                      Joining...
                    </>
                  ) : (
                    <>
                      Join Waitlist <ArrowRight className="w-6 h-6 ml-2" strokeWidth={3} />
                    </>
                  )}
                </Button>

                <div className="flex items-center justify-between text-xs font-bold text-black/40">
                  <span>v2.0 Beta</span>
                  <button
                    type="button"
                    onClick={() => setShowSuggestion(true)}
                    className="hover:text-black flex items-center gap-1 underline decoration-2"
                  >
                    <MessageSquarePlus className="w-3 h-3" /> Suggestion?
                  </button>
                </div>
              </DialogFooter>
            </form>
          ) : (
            <div className="py-12 text-center space-y-8 animate-in fade-in zoom-in duration-300">
              <div className="flex justify-center">
                <div className="w-24 h-24 bg-[#A7F3D0] rounded-full border-[3px] border-black flex items-center justify-center shadow-[8px_8px_0px_#000]">
                  <CheckCircle2 className="w-12 h-12 text-black" strokeWidth={3} />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-black uppercase italic">You're in!</h3>
                <p className="text-base font-bold text-black/50 px-8">
                  🎉 You've joined the list. Keep an eye on your inbox for the magic.
                </p>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
      <SuggestionDialog open={showSuggestion} onOpenChange={setShowSuggestion} />
    </Dialog>
  );
};

export default WaitlistDialog;
