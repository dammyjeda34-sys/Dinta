import React, { useState } from 'react';
import { Mail, Check, Copy, Printer, Calendar } from 'lucide-react';

export const PolicyPage: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('info@excitepanacea.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-white min-h-[calc(100vh-280px)] py-12 md:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header tools */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-slate-100 gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#022956] tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-xs text-slate-400 mt-2 flex items-center gap-1.5 font-medium">
              <Calendar className="w-3.5 h-3.5" /> Effective Date: October 2026 &bull; Dinta
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors"
              title="Print Policy"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0066cc] bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors"
              title="Copy Compliance Email"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Mail className="w-3.5 h-3.5" />}
              <span>{copied ? 'Email Copied' : 'Contact DPO'}</span>
            </button>
          </div>
        </div>

        {/* Content Body exactly replicating Policy screenshot */}
        <div className="space-y-8 text-slate-800 text-[15px] sm:text-base leading-relaxed">
          <p className="text-slate-700 font-normal leading-relaxed text-base sm:text-[17px]">
            At Dinta, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, and safeguard data when you interact with our website, services, and digital platforms.
          </p>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              1. Information We Collect
            </h2>
            <p className="text-slate-700">
              We may collect personal and non-personal information from you when you visit our website, fill out forms, subscribe to our newsletters, apply for a job, or engage with our services. This information may include your name, email address, phone number, company details, and usage data such as browser type, IP address, and pages visited.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              2. How We Use Your Information
            </h2>
            <p className="text-slate-700">
              The information we collect helps us to:
            </p>
            <ul className="space-y-2 pl-2 text-slate-700">
              <li className="flex items-start">
                <span className="mr-2 text-slate-500">•</span>
                <span>Provide and improve our products and services</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-slate-500">•</span>
                <span>Respond to your inquiries and support requests</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-slate-500">•</span>
                <span>Send updates, promotional materials, and service information</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-slate-500">•</span>
                <span>Process applications and manage recruitment</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-slate-500">•</span>
                <span>Analyze user behavior to enhance user experience</span>
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              3. Data Protection and Security
            </h2>
            <p className="text-slate-700">
              We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. Your information is stored securely, and access is restricted to authorized personnel only.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              4. Sharing of Information
            </h2>
            <p className="text-slate-700">
              We do not sell or rent your personal information. However, we may share data with trusted third-party service providers who assist us in operating our business, conducting marketing activities, or providing services on our behalf—under strict confidentiality agreements.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              5. Cookies and Tracking Technologies
            </h2>
            <p className="text-slate-700">
              Our website uses cookies to enhance your browsing experience, analyze site traffic, and personalize content. You can choose to disable cookies in your browser settings, though some features of the website may not function properly as a result.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              6. Your Rights
            </h2>
            <p className="text-slate-700">
              You have the right to access, correct, or delete your personal information that we hold. You may also withdraw consent to data processing or unsubscribe from marketing communications at any time by contacting us at{' '}
              <a
                href="mailto:info@excitepanacea.com"
                className="text-[#0066cc] font-medium hover:underline underline-offset-2"
              >
                info@excitepanacea.com
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              7. Data Retention
            </h2>
            <p className="text-slate-700">
              We retain personal information only as long as necessary for the purposes stated in this policy or as required by law. Once data is no longer needed, it is securely deleted or anonymized.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              8. Updates to This Policy
            </h2>
            <p className="text-slate-700">
              Dinta may update this Privacy Policy periodically to reflect changes in legal, technical, or business developments. Any updates will be posted on this page with a revised date.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
