import { useEffect } from 'react';
import { Award, Calendar, X } from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    if (!certificate) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-100 bg-white/95 px-6 py-4 backdrop-blur-md">
          <div>
            <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
              {certificate.category}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            {certificate.pdfUrl ? (
              <iframe
                src={certificate.pdfUrl}
                title={certificate.title}
                className="h-[440px] w-full"
              />
            ) : (
              <img
                src={certificate.image}
                alt={`${certificate.title} full preview`}
                className="w-full object-contain"
              />
            )}
          </div>

          <div className="mt-6">
            <h3
              id="certificate-modal-title"
              className="font-display text-xl font-bold text-slate-900 sm:text-2xl"
            >
              {certificate.title}
            </h3>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
              <span className="inline-flex items-center gap-1.5 font-semibold text-indigo-600">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>{certificate.issuer}</span>
              </span>

              {certificate.date && (
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  <Calendar className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <span>{certificate.date}</span>
                </span>
              )}
            </div>

            {certificate.details && (
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{certificate.details}</p>
            )}
          </div>

          <div className="mt-6 flex justify-end border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-600"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
