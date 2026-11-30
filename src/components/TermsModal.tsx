import React from 'react';
import { X, ShieldAlert, FileText } from 'lucide-react';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-100 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-[#022956] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-300" />
            <h3 className="text-lg font-bold">Terms &amp; Conditions</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-sm text-slate-600 leading-relaxed">
          <p className="font-semibold text-slate-800">
            Dinta Platform Terms of Service (Last Updated: October 2026)
          </p>
          <p>
            Welcome to Dinta. By accessing or using our mobile application, web dashboard, and distributor management tools, you agree to be bound by these Terms and Conditions.
          </p>

          <h4 className="font-bold text-slate-800 text-base pt-2">
            1. Platform Services &amp; Account Access
          </h4>
          <p>
            Dinta provides route-to-market orchestration, geo-verified field campaign management, point-of-sale audits, and secondary sales intelligence for enterprise brands, distributors, and field forces.
          </p>

          <h4 className="font-bold text-slate-800 text-base pt-2">
            2. Field Agent Verification &amp; GPS Data
          </h4>
          <p>
            Dinta utilizes device location services and time-stamped telemetry to verify agent presence at retail touchpoints. Data collected through agent surveys remains strictly confidential to the subscribing enterprise organization.
          </p>

          <h4 className="font-bold text-slate-800 text-base pt-2">
            3. Data Ownership &amp; Secondary Sales Security
          </h4>
          <p>
            Subscribing brands retain full ownership of customer, distributor, inventory, and order data ingested into Dinta. Dinta maintains bank-grade encryption in transit and at rest.
          </p>

          <h4 className="font-bold text-slate-800 text-base pt-2">
            4. Service Level Agreements &amp; Support
          </h4>
          <p>
            Enterprise tiers receive 99.9% uptime guarantee with dedicated customer success manager representation and continuous offline sync capabilities in low-bandwidth regions across Africa.
          </p>

          <h4 className="font-bold text-slate-800 text-base pt-2">
            5. Inquiries &amp; Legal Notices
          </h4>
          <p>
            For legal inquiries, contact legal@excitepanacea.com or write to our support desk.
          </p>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#022956] text-white rounded-lg text-sm font-medium hover:bg-[#033774] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
