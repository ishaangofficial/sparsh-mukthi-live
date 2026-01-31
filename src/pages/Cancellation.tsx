import { MainLayout } from "@/components/MainLayout";
import { Link } from "react-router-dom";
import { ExternalLink, AlertTriangle, ShieldCheck, Mail, RefreshCw, FileText } from "lucide-react";

const Cancellation = () => {
  return (
    <MainLayout>
      <div className="bg-black min-h-screen w-full">
        <div className="container py-12 px-6 pb-24">
          {/* Header */}
          <div className="text-center mb-16 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-red-500/10 blur-[100px] rounded-full -z-10 pointer-events-none" />
            <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight text-white flex items-center justify-center gap-4">
              <FileText className="w-12 h-12 text-primary" />
              Cancellation & <span className="text-gradient">Refunds</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Effective Date: January 1, 2025
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            <div className="glass p-8 md:p-12 rounded-[2.5rem] border border-white/10 relative overflow-hidden">

              {/* Introduction */}
              <div className="mb-12">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  At <span className="text-white font-bold">Sparsh Mukthi</span>, we strive to provide the best touchless control experience. This policy outlines our cancellation and refund procedures for subscription services.
                </p>
              </div>

              {/* Sections */}
              <div className="space-y-12">

                {/* Free Trial */}
                <section>
                  <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
                    <div className="p-2 bg-primary/20 rounded-lg"><ShieldCheck className="w-6 h-6 text-primary" /></div>
                    1. Free Trial Period
                  </h2>
                  <ul className="space-y-4 text-muted-foreground list-inside">
                    <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> New users receive a <strong className="text-white">4-month free trial</strong> (2 months + 2 bonus months) with full access to all features.</li>
                    <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> You can cancel anytime during the trial period without any charges.</li>
                    <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> No credit card is required to start the free trial.</li>
                    <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> If you cancel during the trial, you retain access until the trial period ends.</li>
                  </ul>
                </section>

                {/* Subscription Cancellation */}
                <section>
                  <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
                    <div className="p-2 bg-primary/20 rounded-lg"><RefreshCw className="w-6 h-6 text-primary" /></div>
                    2. Subscription Cancellation
                  </h2>
                  <ul className="space-y-4 text-muted-foreground list-inside">
                    <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> You can cancel your subscription at any time through your account settings or by contacting our team.</li>
                    <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> Cancellations take effect at the end of the current billing cycle.</li>
                    <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> You will continue to have access to Sparsh Mukthi until the end of the paid period.</li>
                  </ul>

                  <div className="mt-6 p-4 rounded-xl bg-orange-500/10 border border-orange-500/20 flex gap-4 items-start">
                    <AlertTriangle className="w-6 h-6 text-orange-500 shrink-0 mt-1" />
                    <p className="text-sm text-orange-200">
                      <strong>Important:</strong> Canceling your subscription does not automatically qualify you for a refund. Please review our refund policy below.
                    </p>
                  </div>
                </section>

                {/* Refund Policy */}
                <section>
                  <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
                    <div className="p-2 bg-primary/20 rounded-lg"><ShieldCheck className="w-6 h-6 text-primary" /></div>
                    3. Refund Policy
                  </h2>
                  <div className="space-y-8 pl-4 border-l-2 border-white/5">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">3.1 7-Day Money-Back Guarantee</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        If you're not satisfied, you can request a <strong className="text-white">full refund within 7 days</strong> of your first paid subscription charge. This applies only to your first paid subscription.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">3.2 Technical Issues</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        If you experience technical problems preventing usage and our support team is unable to resolve them within 14 days, you may be eligible for a prorated refund.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Contact */}
                <section>
                  <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
                    <div className="p-2 bg-primary/20 rounded-lg"><Mail className="w-6 h-6 text-primary" /></div>
                    Need Help?
                  </h2>
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <p className="text-muted-foreground mb-4">If you have questions or need assistance with cancellations or refunds, please contact us:</p>
                    <div className="flex flex-col gap-3">
                      <a href="mailto:support@sparshmukthi.com" className="text-primary hover:text-white transition-colors flex items-center gap-2">
                        <Mail className="w-4 h-4" /> support@sparshmukthi.com
                      </a>
                      <Link to="/contact" className="text-primary hover:text-white transition-colors flex items-center gap-2">
                        <ExternalLink className="w-4 h-4" /> Go to Contact Page
                      </Link>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Cancellation;

