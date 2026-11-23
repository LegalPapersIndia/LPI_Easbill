

import { Check } from "lucide-react";
import { useSettings } from "../../context/SettingsContext";

const templates = [
  { key: "Standard", label: "Standard", desc: "Clean black & white, professional look" },
  { key: "Colorful", label: "Colorful", desc: "Blue header band, modern feel" },
  { key: "Elegant", label: "Elegant", desc: "Gold border, serif font, formal invoices" },
];

export default function InvoiceSettingsForm() {
  const { printSettings, updateTemplate } = useSettings();

  return (
    <div className="space-y-4">
      {/* Template Selection */}
      <div className="bg-white border border-border rounded-xl p-4 sm:p-5">
        <p className="font-display font-semibold text-ink mb-1">Invoice Template</p>
        <p className="text-xs text-ink-muted mb-4">Whichever template you select will immediately appear in the print preview.</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {templates.map((t) => {
            const isSelected = printSettings.invoiceTemplate === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => updateTemplate(t.key)}
                className={`relative text-left p-4 rounded-xl border-2 transition-colors
                  ${isSelected ? "border-brand bg-brand-light" : "border-border hover:border-brand/40"}`}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3 w-5 h-5 bg-brand rounded-full flex items-center justify-center">
                    <Check size={12} className="text-white" />
                  </div>
                )}
                <p className={`text-sm font-semibold ${isSelected ? "text-brand" : "text-ink"}`}>{t.label}</p>
                <p className="text-xs text-ink-muted mt-1">{t.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-white border border-border rounded-xl p-4 sm:p-5">
        <p className="text-xs text-ink-muted">
          Currently selected: <span className="font-medium text-ink">{printSettings.invoiceTemplate}</span>
        </p>
        <p className="text-xs text-ink-muted mt-1">
          You can instantly view this template by clicking the "eye" icon on any sales invoice, proforma invoice, purchase invoice, or PO.
        </p>
      </div>
    </div>
  );
}