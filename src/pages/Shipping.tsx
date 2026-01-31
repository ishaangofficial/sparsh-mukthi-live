import { MainLayout } from "@/components/MainLayout";
import { Link } from "react-router-dom";
import { Mail, ExternalLink, Phone, Truck, Download, Globe, AlertCircle, PackageCheck } from "lucide-react";

const Shipping = () => {
  return (
    <MainLayout>
      <div className="bg-black min-h-screen w-full">
        <div className="container py-12 px-6 pb-24">
          {/* Header */}
          <div className="text-center mb-16 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-500/10 blur-[100px] rounded-full -z-10 pointer-events-none" />
            <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight text-white flex items-center justify-center gap-4">
              <Truck className="w-12 h-12 text-primary" />
              Shipping & <span className="text-gradient">Delivery</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Effective Date: May 13, 2025
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            <div className="glass p-8 md:p-12 rounded-[2.5rem] border border-white/10 relative overflow-hidden">

              {/* Introduction */}
              <div className="mb-12">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  At <span className="text-white font-bold">Sparsh Mukthi</span>, we primarily offer digital software products. This policy outlines our delivery methods and any physical product shipping information.
                </p>
              </div>

              {/* Sections */}
              <div className="space-y-12">

                {/* Digital Product Delivery */}
                <section>
                  <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
                    <div className="p-2 bg-primary/20 rounded-lg"><Download className="w-6 h-6 text-primary" /></div>
                    1. Digital Product Delivery
                  </h2>
                  <ul className="space-y-4 text-muted-foreground list-inside">
                    <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> <strong>Software Download:</strong> Sparsh Mukthi is a digital product available for instant download from our website.</li>
                    <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> <strong>Delivery Method:</strong>
                      <ul className="pl-6 mt-2 space-y-2 border-l border-white/10 ml-2">
                        <li>Direct download links are provided on the website for Windows, macOS, and Linux versions.</li>
                        <li>After account registration, users receive access to their dashboard with download options.</li>
                        <li>Mobile remote app can be accessed via QR code scan or app store links.</li>
                      </ul>
                    </li>
                    <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> <strong>Delivery Time:</strong> Immediate upon payment confirmation (for paid plans) or signup (for free trial).</li>
                    <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> <strong>Installation Support:</strong> Detailed installation guides and video tutorials are available on our website.</li>
                  </ul>
                </section>

                {/* Email Delivery */}
                <section>
                  <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
                    <div className="p-2 bg-primary/20 rounded-lg"><Mail className="w-6 h-6 text-primary" /></div>
                    2. Email Delivery
                  </h2>
                  <ul className="space-y-4 text-muted-foreground list-inside">
                    <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> Upon successful registration or purchase, you will receive a confirmation email containing:
                      <ul className="pl-6 mt-2 space-y-2 border-l border-white/10 ml-2">
                        <li>Download links for your platform</li>
                        <li>License key or activation instructions</li>
                        <li>Quick start guide</li>
                        <li>Contact information for support</li>
                      </ul>
                    </li>
                    <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> Please check your spam/junk folder if you don't receive the email within 10 minutes.</li>
                  </ul>
                </section>

                {/* Updates & Patches */}
                <section>
                  <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
                    <div className="p-2 bg-primary/20 rounded-lg"><PackageCheck className="w-6 h-6 text-primary" /></div>
                    3. Updates & Patches
                  </h2>
                  <ul className="space-y-4 text-muted-foreground list-inside">
                    <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> Software updates and security patches are delivered automatically through the application.</li>
                    <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> Users will be notified of available updates and can choose to install them immediately or later.</li>
                  </ul>
                </section>

                {/* Physical Products */}
                <section>
                  <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
                    <div className="p-2 bg-primary/20 rounded-lg"><Truck className="w-6 h-6 text-primary" /></div>
                    4. Physical Products (Future)
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Currently, Sparsh Mukthi does not sell physical products. However, if we introduce hardware accessories or merchandise in the future, the following policies will apply:
                  </p>
                  <ul className="space-y-4 text-muted-foreground list-inside">
                    <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> <strong>Shipping Locations:</strong> We will ship within India initially, with international shipping available based on demand.</li>
                    <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> <strong>Processing Time:</strong> 2-3 business days for order processing before dispatch.</li>
                    <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> <strong>Delivery Time:</strong> 5-7 business days (India), 10-15 business days (International).</li>
                  </ul>
                </section>

                {/* Environmental Commitment */}
                <section>
                  <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
                    <div className="p-2 bg-primary/20 rounded-lg"><Globe className="w-6 h-6 text-primary" /></div>
                    Environmental Commitment
                  </h2>
                  <div className="bg-green-500/5 p-6 rounded-2xl border border-green-500/10">
                    <p className="text-muted-foreground">
                      As a primarily digital product, Sparsh Mukthi minimizes environmental impact by eliminating physical packaging and shipping. We are committed to eco-friendly practices.
                    </p>
                  </div>
                </section>

                {/* Contact */}
                <section>
                  <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
                    <div className="p-2 bg-primary/20 rounded-lg"><AlertCircle className="w-6 h-6 text-primary" /></div>
                    Delivery Issues?
                  </h2>
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <p className="text-muted-foreground mb-4">If you have any questions or issues related to product delivery, please reach out:</p>
                    <div className="flex flex-col gap-3">
                      <a href="mailto:support@sparshmukthi.com" className="text-primary hover:text-white transition-colors flex items-center gap-2">
                        <Mail className="w-4 h-4" /> support@sparshmukthi.com
                      </a>
                      <a href="https://wa.me/919263225604" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-white transition-colors flex items-center gap-2">
                        <Phone className="w-4 h-4" /> +91 92632 25604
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

export default Shipping;
