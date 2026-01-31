import { MainLayout } from "@/components/MainLayout";
import { Link } from "react-router-dom";
import { ExternalLink, ShieldCheck, Database, Cpu, UserCheck, Share2, Camera, Mic, Users, Clock, Globe, RefreshCw, Mail, Lock } from "lucide-react";

const Privacy = () => {
  const sections = [
    {
      title: "1. Information We Collect",
      icon: <Database className="w-6 h-6 text-primary" />,
      content: [
        { type: "text", text: "Non-Personal Data: Device type, operating system, browser information, and usage statistics for improving system performance." },
        { type: "text", text: "Gesture Data: Hand movements captured via webcam are processed locally in real-time and are never stored or transmitted to any server." },
        { type: "text", text: "Voice Commands: Spoken commands are processed locally on your device using offline speech recognition. No voice data is recorded, stored, or sent externally." },
        { type: "text", text: "Contact Information: Email address and name only if you voluntarily submit through contact forms or during account registration." },
        { type: "text", text: "Analytics Data: Anonymous usage patterns to understand feature adoption and improve user experience." },
      ]
    },
    {
      title: "2. How We Use Your Information",
      icon: <Cpu className="w-6 h-6 text-primary" />,
      content: [
        { type: "text", text: "To provide, maintain, and improve Sparsh Mukthi's gesture and voice control functionality." },
        { type: "text", text: "To personalize your experience and adapt to your usage patterns through local AI learning." },
        { type: "text", text: "To respond to user queries, feedback, and support requests." },
        { type: "text", text: "To send important notifications about updates, security alerts, or service changes (only if you've opted in)." },
        { type: "text", text: "To conduct research and development for better accessibility features." },
      ]
    },
    {
      title: "3. Data Protection & Security",
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
      content: [
        { type: "text", text: "We operate on a privacy-first design principle. All gesture and voice recognition happens locally on your device." },
        { type: "text", text: "We do not store, record, or transmit any gesture or voice data to external servers." },
        { type: "text", text: "Offline functionality: Core features work without internet connection, ensuring your data never leaves your device." },
        { type: "text", text: "We use industry-standard encryption protocols for any data transmitted during account management or updates." },
        { type: "text", text: "Camera and microphone access is requested only when needed and can be revoked at any time through system settings." },
        { type: "text", text: "Regular security audits are conducted to identify and fix potential vulnerabilities." },
      ]
    },
    {
      title: "4. Your Rights",
      icon: <UserCheck className="w-6 h-6 text-primary" />,
      content: [
        { type: "text", text: "Right to Transparency: You have full visibility into what data we collect and how it's used." },
        { type: "text", text: "Right to Access: Request a copy of any personal data we hold about you." },
        { type: "text", text: "Right to Deletion: Request deletion of your account and associated data at any time." },
        { type: "text", text: "Right to Control: Disable gesture or voice features individually based on your preferences." },
        { type: "text", text: "No Personal Data Required: You can use Sparsh Mukthi's core features without providing any personal information." },
        { type: "text", text: "Opt-Out: Unsubscribe from promotional communications at any time." },
      ]
    },
    {
      title: "5. Third-Party Tools & Services",
      icon: <Share2 className="w-6 h-6 text-primary" />,
      content: [
        { type: "text", text: "Our website may use Google Fonts for typography, which may collect limited data under Google's privacy policy." },
        { type: "text", text: "YouTube embeds on our website for tutorials and demos, governed by YouTube's privacy terms." },
        { type: "text", text: "Firebase for user authentication and analytics, with data minimization practices in place." },
        { type: "text", text: "GitHub links for open-source code repositories and community engagement." },
        { type: "text", text: "We do not share your personal information with third parties for marketing purposes." },
      ]
    },
    {
      title: "6. Camera & Microphone Permissions",
      icon: <Camera className="w-6 h-6 text-primary" />,
      content: [
        { type: "text", text: "Sparsh Mukthi requires camera access for gesture recognition and microphone access for voice commands." },
        { type: "text", text: "All processing happens locally on your device. No video or audio is recorded or transmitted." },
        { type: "text", text: "You can revoke these permissions anytime through your device settings, though it will disable respective features." },
        { type: "text", text: "LED indicators on your device will show when camera/microphone is active." },
      ]
    },
    {
      title: "7. Children's Privacy",
      icon: <Users className="w-6 h-6 text-primary" />,
      content: [
        { type: "text", text: "Sparsh Mukthi is designed for users aged 13 and above. We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal data, please contact us immediately for removal." },
      ]
    },
    {
      title: "8. Data Retention",
      icon: <Clock className="w-6 h-6 text-primary" />,
      content: [
        { type: "text", text: "Gesture and voice data: Not stored (processed in real-time only)." },
        { type: "text", text: "Account information: Retained until you request deletion." },
        { type: "text", text: "Analytics data: Anonymized and retained for up to 2 years for service improvement." },
      ]
    },
    {
      title: "9. International Users",
      icon: <Globe className="w-6 h-6 text-primary" />,
      content: [
        { type: "text", text: "While Sparsh Mukthi is based in India, we support users globally. If you're accessing from outside India, please note that your data (if any is collected) will be processed in accordance with Indian data protection laws and this privacy policy." },
      ]
    },
  ];

  return (
    <MainLayout>
      <div className="bg-black min-h-screen w-full">
        <div className="container py-12 px-6 pb-24">
          {/* Header */}
          <div className="text-center mb-16 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/20 blur-[100px] rounded-full -z-10 pointer-events-none" />
            <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight text-white flex items-center justify-center gap-4">
              <Lock className="w-12 h-12 text-primary" />
              Privacy <span className="text-gradient">Policy</span>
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
                  At <span className="text-white font-bold">Sparsh Mukthi</span>, your privacy is our top priority. This Privacy Policy explains how we collect, use, and protect your information when you use our touchless control system, website, and application.
                </p>
              </div>

              {/* Sections */}
              <div className="space-y-12">
                {sections.map((section, idx) => (
                  <section key={idx}>
                    <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
                      <div className="p-2 bg-primary/20 rounded-lg">{section.icon}</div>
                      {section.title}
                    </h2>
                    <ul className="space-y-4 text-muted-foreground list-inside ml-2">
                      {section.content.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="text-primary mt-1 min-w-[6px]">•</span>
                          <span>{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}

                {/* Contact */}
                <section>
                  <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
                    <div className="p-2 bg-primary/20 rounded-lg"><Mail className="w-6 h-6 text-primary" /></div>
                    Contact Us
                  </h2>
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <p className="text-muted-foreground mb-4">If you have questions, concerns, or requests regarding this privacy policy or your data, please reach out:</p>
                    <div className="flex flex-col gap-3">
                      <a href="mailto:support@sparshmukthi.com" className="text-primary hover:text-white transition-colors flex items-center gap-2">
                        <Mail className="w-4 h-4" /> support@sparshmukthi.com
                      </a>
                      <a href="https://www.sparsh-mukthi.xyz" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-white transition-colors flex items-center gap-2">
                        <ExternalLink className="w-4 h-4" /> www.sparsh-mukthi.xyz
                      </a>
                      <Link to="/contact" className="text-primary hover:text-white transition-colors flex items-center gap-2">
                        <ExternalLink className="w-4 h-4" /> Go to Contact Page
                      </Link>
                    </div>
                  </div>
                </section>

                {/* Updates */}
                <section>
                  <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
                    <div className="p-2 bg-primary/20 rounded-lg"><RefreshCw className="w-6 h-6 text-primary" /></div>
                    Policy Updates
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may update this Privacy Policy periodically to reflect changes in our practices, technology, or legal requirements. All changes will be posted on this page with an updated "Effective Date." We encourage you to review this policy regularly.
                  </p>
                </section>

              </div>

              <div className="pt-8 mt-12 border-t border-white/10">
                <p className="text-muted-foreground italic leading-relaxed text-center">
                  Thank you for trusting Sparsh Mukthi. We are committed to protecting your privacy while delivering an innovative, touchless experience.
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Privacy;
