import React, { useRef } from 'react';
import { X, Download, ExternalLink, FileText } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import { useModalBehavior } from '../../hooks/useModalBehavior';
import { trackEvent } from '../../utils/analytics';

interface ResumeViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeViewerModal: React.FC<ResumeViewerModalProps> = ({ isOpen, onClose }) => {
  const modalRef = useRef<HTMLDivElement | null>(null);
  useModalBehavior(isOpen, onClose, modalRef);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        className="relative w-full max-w-5xl h-[90vh] bg-stream-surface border border-stream-border rounded-2xl shadow-2xl flex flex-col overflow-hidden focus:outline-none"
      >
        <div className="bg-stream-bg px-4 sm:px-6 py-4 border-b border-stream-border flex items-center justify-between gap-3 font-mono">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-4 h-4 text-stream-red shrink-0" />
            <h2
              id="resume-modal-title"
              className="text-xs sm:text-sm font-bold text-stream-text uppercase truncate"
            >
              Resume &bull; {personalInfo.name}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={personalInfo.social.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('resume_open_tab', { location: 'resume_modal' })}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-stream-card hover:bg-stream-card-hover text-xs font-medium text-stream-text border border-stream-border transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-stream-red" />
              <span>Open in Tab</span>
            </a>

            <a
              href={personalInfo.social.resumeUrl}
              download={personalInfo.resumeDownloadName}
              onClick={() => trackEvent('resume_download', { location: 'resume_modal' })}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-stream-red hover:bg-stream-red-hover text-xs font-bold text-stream-text transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="p-1.5 rounded-md text-stream-muted hover:text-stream-text hover:bg-stream-card transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-stream-bg relative overflow-hidden">
          <object
            data={`${personalInfo.social.resumeUrl}#view=FitH`}
            type="application/pdf"
            aria-label={`${personalInfo.name} Resume PDF`}
            className="w-full h-full"
          >
            <iframe
              src={`${personalInfo.social.resumeUrl}#view=FitH`}
              title={`${personalInfo.name} Resume PDF`}
              className="w-full h-full border-0"
            />
            <div className="p-8 text-center space-y-4 flex flex-col items-center justify-center h-full">
              <p className="text-sm text-stream-muted max-w-md">
                Your browser cannot display the embedded PDF inline. You can open or download the resume directly below.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={personalInfo.social.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-stream-card text-stream-text border border-stream-border font-mono text-xs"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>View PDF</span>
                </a>
                <a
                  href={personalInfo.social.resumeUrl}
                  download={personalInfo.resumeDownloadName}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-stream-red text-stream-text font-mono font-bold text-xs"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </object>
        </div>
      </div>
    </div>
  );
};
