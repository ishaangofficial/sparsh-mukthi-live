import { MainLayout } from "@/components/MainLayout";
import { Link } from "react-router-dom";
import { ExternalLink, ShieldAlert, Book, CheckCircle2, UserCheck, CreditCard, Lock, Eye, Camera, MessageSquare, AlertTriangle, Scale, LogOut, Gavel, Mail } from "lucide-react";

const Terms = () => {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      icon: <CheckCircle2 className="w-6 h-6 text-primary" />,
      content: [
        "By downloading, installing, or using Sparsh Mukthi, you agree to comply with these Terms and Conditions.",
        "If you do not agree with any part of these terms, you must discontinue use of our services immediately.",
        "These terms apply to all users, including individuals, organizations, and institutions."
      ]
    },
    {
      title: "2. Service Description",
      icon: <Book className="w-6 h-6 text-primary" />,
      content: [
        "Sparsh Mukthi is an AI-powered touchless control system that enables users to operate devices using hand gestures, voice commands, and head tracking.",
        "The service is provided \"as is\" and we reserve the right to modify, suspend, or discontinue any feature at any time without prior notice.",
        "We strive to maintain 99% uptime but do not guarantee uninterrupted service."
      ]
    },
    {
      title: "3. User Accounts & Registration",
      icon: <UserCheck className="w-6 h-6 text-primary" />,
      content: [
        "To access premium features, you may need to create an account with accurate and complete information.",
        "You are responsible for maintaining the confidentiality of your account credentials.",
        "You must be at least 13 years old to use Sparsh Mukthi. Users under 18 require parental consent.",
        "Each account is for individual use only. Sharing accounts is strictly prohibited.",
        "We reserve the right to suspend or terminate accounts that violate these terms."
      ]
    },
    {
      title: "4. Subscription & Payment Terms",
      icon: <CreditCard className="w-6 h-6 text-primary" />,
      content: [
        "Free Trial: New users receive a 2-month free trial plus 2 bonus months with no payment required.",
        "Paid Plans: After the trial, subscriptions are available at:",
        "• ₹100/month for single-user plan",
        "• ₹149/month for dual-user plan",
        "Payments are processed securely through Razorpay and other trusted payment gateways.",
        "Subscriptions auto-renew unless canceled before the renewal date.",
        "All fees are non-refundable except as stated in our Cancellation & Refunds Policy."
      ]
    },
    {
      title: "5. Acceptable Use Policy",
      subtitle: "You agree NOT to:",
      icon: <ShieldAlert className="w-6 h-6 text-primary" />,
      content: [
        "Use Sparsh Mukthi for any illegal, harmful, or fraudulent purposes.",
        "Reverse engineer, decompile, or attempt to extract the source code.",
        "Distribute, sell, or sublicense the software without written permission.",
        "Use automated tools (bots, scrapers) to access our services.",
        "Circumvent any security features or authentication mechanisms.",
        "Upload malicious code, viruses, or harmful content.",
        "Impersonate others or misrepresent your affiliation with any entity.",
        "Violate any applicable local, national, or international laws."
      ]
    },
    {
      title: "6. Intellectual Property Rights",
      icon: <Lock className="w-6 h-6 text-primary" />,
      content: [
        "Sparsh Mukthi, including its logo, design, code, and documentation, is the intellectual property of IntelliKat and its developers.",
        "The software is licensed to you, not sold. You receive a non-exclusive, non-transferable license to use it.",
        "Our open-source components are governed by the MIT License (see GitHub repository for details).",
        "You may not use our trademarks, branding, or logos without prior written consent."
      ]
    },
    {
      title: "7. Privacy & Data Protection",
      icon: <Eye className="w-6 h-6 text-primary" />,
      content: [
        "Your privacy is important to us. Please review our Privacy Policy for details on data collection and usage.",
        "We process gesture and voice data locally on your device. No biometric data is stored or transmitted.",
        "We use Firebase for user authentication and analytics, subject to their privacy policies."
      ]
    },
    {
      title: "8. Camera & Microphone Usage",
      icon: <Camera className="w-6 h-6 text-primary" />,
      content: [
        "Sparsh Mukthi requires camera access for gesture recognition and microphone access for voice commands.",
        "All processing happens locally on your device in real-time.",
        "You may revoke these permissions anytime, though it will disable respective features.",
        "We do not record, store, or transmit video or audio data."
      ]
    },
    {
      title: "9. Disclaimer of Warranties",
      icon: <AlertTriangle className="w-6 h-6 text-primary" />,
      content: [
        "Sparsh Mukthi is provided \"as is\" without warranties of any kind, express or implied.",
        "We do not guarantee that the software will be error-free, secure, or continuously available.",
        "Use of Sparsh Mukthi in critical environments (medical devices, vehicles, industrial machinery) is at your own risk.",
        "We are not liable for any damages arising from software malfunctions, data loss, or service interruptions."
      ]
    },
    {
      title: "10. Limitation of Liability",
      icon: <Scale className="w-6 h-6 text-primary" />,
      content: [
        "To the maximum extent permitted by law, IntelliKat and Sparsh Mukthi shall not be liable for any indirect, incidental, consequential, or punitive damages.",
        "Our total liability shall not exceed the amount you paid for the service in the last 12 months.",
        "Some jurisdictions do not allow liability limitations, so this may not apply to you."
      ]
    },
    {
      title: "11. Indemnification",
      icon: <ShieldAlert className="w-6 h-6 text-primary" />,
      content: [
        "You agree to indemnify and hold harmless IntelliKat, its developers, and affiliates from any claims, losses, or damages arising from your use of Sparsh Mukthi or violation of these terms."
      ]
    },
    {
      title: "12. Third-Party Services",
      icon: <ExternalLink className="w-6 h-6 text-primary" />,
      content: [
        "Sparsh Mukthi may integrate with third-party services (Firebase, Google APIs, Razorpay, etc.).",
        "These services are governed by their own terms and privacy policies.",
        "We are not responsible for the actions or policies of third-party providers."
      ]
    },
    {
      title: "13. Updates & Modifications",
      icon: <MessageSquare className="w-6 h-6 text-primary" />,
      content: [
        "We may release updates, patches, or new versions of Sparsh Mukthi to improve functionality or security.",
        "You agree to install updates promptly. Older versions may not be supported.",
        "We reserve the right to modify these Terms and Conditions at any time. Changes will be effective upon posting."
      ]
    },
    {
      title: "14. Termination",
      icon: <LogOut className="w-6 h-6 text-primary" />,
      content: [
        "You may terminate your account at any time by contacting us or using in-app settings.",
        "We may suspend or terminate your access if you violate these terms or engage in abusive behavior.",
        "Upon termination, your access to premium features will cease, but you may continue using the free version."
      ]
    },
    {
      title: "15. Governing Law & Dispute Resolution",
      icon: <Gavel className="w-6 h-6 text-primary" />,
      content: [
        "These Terms and Conditions are governed by the laws of India.",
        "Any disputes shall be resolved through good-faith negotiations first.",
        "If unresolved, disputes will be subject to the exclusive jurisdiction of courts in Bengaluru, Karnataka, India."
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
              <Scale className="w-12 h-12 text-primary" />
              Terms & <span className="text-gradient">Conditions</span>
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
                  Welcome to <span className="text-white font-bold">Sparsh Mukthi</span>. By accessing or using our touchless control system, website, and services, you agree to be bound by these Terms and Conditions. Please read them carefully.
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
                    {section.subtitle && (
                      <p className="font-semibold text-white mb-2 ml-14">{section.subtitle}</p>
                    )}
                    <ul className="space-y-4 text-muted-foreground list-inside ml-2">
                      {section.content.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="text-primary mt-1 min-w-[6px]">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}

                {/* Contact */}
                <section>
                  <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
                    <div className="p-2 bg-primary/20 rounded-lg"><MessageSquare className="w-6 h-6 text-primary" /></div>
                    Contact Us
                  </h2>
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <p className="text-muted-foreground mb-4">For questions or concerns about these Terms and Conditions, please contact us:</p>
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
                      <p className="text-muted-foreground mt-2">
                        <strong className="text-white">Address:</strong> IntelliKat, Bengaluru, Karnataka, India
                      </p>
                    </div>
                  </div>
                </section>
              </div>

              <div className="pt-8 mt-12 border-t border-white/10">
                <p className="text-muted-foreground italic leading-relaxed text-center">
                  By using Sparsh Mukthi, you acknowledge that you have read, understood, and agreed to these Terms and Conditions. Thank you for being part of our touchless revolution!
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Terms;
