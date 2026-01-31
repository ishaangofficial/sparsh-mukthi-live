import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, CheckCircle2, Loader2, MessageSquareText, Sparkles, Send } from "lucide-react";
import { submitSuggestion } from "@/integrations/firebase/helpers";
import { supabase } from "@/integrations/supabase/client";

interface SuggestionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const MIN_LEN = 10;
const MAX_LEN = 1000;

const SuggestionDialog = ({ open, onOpenChange }: SuggestionDialogProps) => {
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const remaining = Math.max(0, MAX_LEN - text.length);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !emailRegex.test(email)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }
    if (!text || text.trim().length < MIN_LEN) {
      toast({
        title: "Suggestion too short",
        description: `Please enter at least ${MIN_LEN} characters`,
        variant: "destructive",
      });
      return;
    }
    if (text.length > MAX_LEN) return;
    if (loading) return;

    setLoading(true);
    try {
      // Save to Firebase (keep existing logic)
      await submitSuggestion(email.trim(), text.trim());

      // Send Suggestion Email via Supabase/Resend (reusing contact-email function)
      const { error: emailError } = await supabase.functions.invoke('send-contact-email', {
        body: {
          name: "Suggestion User",
          email: email.trim(),
          message: text.trim(),
          subject: "New Feedback/Suggestion"
        }
      });

      if (emailError) {
        console.error("Error sending suggestion email:", emailError);
      }

      setSubmitted(true);
      toast({
        title: "✅ Thanks for your suggestion!",
        description: "We'll review it soon.",
      });
      setTimeout(() => {
        setSubmitted(false);
        setEmail("");
        setText("");
        onOpenChange(false);
      }, 2000);
    } catch (error) {
      console.error("Suggestion submit error:", error);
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
      <DialogContent className="max-w-lg p-0 overflow-hidden bg-transparent border-none shadow-none">
        <div className="neo-card bg-[#FDE68A] border-[3px] border-black p-8 relative overflow-hidden shadow-[12px_12px_0px_#000]">
          {/* Decor */}
          <div className="absolute -top-6 -right-6 rotate-12 opacity-20 pointer-events-none">
            <MessageSquareText className="w-32 h-32" />
          </div>

          <DialogHeader className="mb-6 relative z-10 text-left">
            <div className="w-12 h-12 bg-white border-[3px] border-black rounded-xl flex items-center justify-center mb-4 shadow-[4px_4px_0px_#000] rotate-[-3deg]">
              <Sparkles className="w-6 h-6 text-black" />
            </div>
            <DialogTitle className="text-3xl font-black uppercase tracking-tighter">Share Feedback</DialogTitle>
            <DialogDescription className="text-base font-bold text-black/60 italic">
              Tell us what you'd love to see in Sparsh Mukthi.
            </DialogDescription>
          </DialogHeader>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="space-y-4">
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
                      className="pl-12 h-14 border-[3px] border-black rounded-xl font-bold focus-visible:ring-0 focus-visible:ring-offset-0 shadow-[4px_4px_0px_#000] placeholder:text-black/20 bg-white"
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="suggestion" className="text-xs font-black uppercase tracking-widest">Your suggestion</Label>
                  <div className="relative">
                    <MessageSquareText className="absolute left-4 top-4 h-5 w-5 text-black/40" />
                    <Textarea
                      id="suggestion"
                      placeholder="SHARE YOUR IDEA..."
                      value={text}
                      onChange={(e) => setText(e.target.value.slice(0, MAX_LEN))}
                      className="pl-12 pt-4 min-h-[140px] border-[3px] border-black rounded-xl font-bold focus-visible:ring-0 focus-visible:ring-offset-0 shadow-[4px_4px_0px_#000] placeholder:text-black/20 bg-white resize-none"
                      required
                      disabled={loading}
                    />
                    <div className="text-xs font-black text-black/40 text-right mt-2 uppercase tracking-wide">
                      {remaining} characters left
                    </div>
                  </div>
                </div>
              </div>

              <DialogFooter className="flex-col gap-3">
                <Button
                  type="submit"
                  className="w-full h-16 bg-black text-white hover:bg-black/90 border-[3px] border-transparent hover:border-black/20 shadow-[6px_6px_0px_#fff] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_#fff] transition-all text-xl font-black uppercase tracking-widest"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-6 h-6 mr-3 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Feedback <Send className="w-5 h-5 ml-3" strokeWidth={3} />
                    </>
                  )}
                </Button>
              </DialogFooter>
            </form>
          ) : (
            <div className="py-12 text-center space-y-8 animate-in fade-in zoom-in duration-300">
              <div className="flex justify-center">
                <div className="w-24 h-24 bg-white rounded-full border-[3px] border-black flex items-center justify-center shadow-[8px_8px_0px_#000]">
                  <CheckCircle2 className="w-12 h-12 text-black" strokeWidth={3} />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-black uppercase italic">Thanks!</h3>
                <p className="text-base font-bold text-black/50 px-4">
                  ✅ We've received your feedback. Our wizards will review it shortly.
                </p>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SuggestionDialog;


