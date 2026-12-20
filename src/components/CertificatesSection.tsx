import { useEffect, useState } from 'react';
import {
  Award,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Link2,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { CertificateItem } from '../data/portfolioData';

interface CertificatesSectionProps {
  certificates: CertificateItem[];
  onChangeCertificates: (updated: CertificateItem[]) => void;
  onNotify: (message: string) => void;
}

const MAX_FILE_BYTES = 2.5 * 1024 * 1024; // Keep localStorage safe (~2.5 MB per file)

function normalizeSafeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed || trimmed === '#') return '';
  if (trimmed.startsWith('data:image/') || trimmed.startsWith('data:application/pdf')) {
    return trimmed;
  }
  if (trimmed.startsWith('/')) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[a-z0-9][a-z0-9.-]*\.[a-z]{2,}/i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return '';
}

function isDataImage(url: string): boolean {
  return url.startsWith('data:image/');
}

function isDataPdf(url: string): boolean {
  return url.startsWith('data:application/pdf');
}

function isUploadedFile(url: string): boolean {
  return isDataImage(url) || isDataPdf(url);
}

export default function CertificatesSection({
  certificates,
  onChangeCertificates,
  onNotify,
}: CertificatesSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [previewItem, setPreviewItem] = useState<CertificateItem | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [linkValue, setLinkValue] = useState('');
  const [fileName, setFileName] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
        setPreviewItem(null);
      }
    };
    if (modalOpen || previewItem) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [modalOpen, previewItem]);

  const openAddModal = () => {
    setEditingId(null);
    setLinkValue('');
    setFileName('');
    setError(null);
    setModalOpen(true);
  };

  const openEditModal = (item: CertificateItem) => {
    setEditingId(item.id);
    if (isUploadedFile(item.credentialUrl)) {
      setLinkValue(item.credentialUrl);
      setFileName(item.description || 'Uploaded certificate');
    } else {
      setLinkValue(item.credentialUrl === '#' ? '' : item.credentialUrl);
      setFileName('');
    }
    setError(null);
    setModalOpen(true);
  };

  const readFileAsCertificate = (file: File) => {
    if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
      setError('Please upload an image (JPG, PNG, WebP) or a PDF file.');
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setError('File is too large for browser storage (max 2.5 MB). Use a smaller file or a web link.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setLinkValue(reader.result);
        setFileName(file.name || 'Pasted certificate');
        setError(null);
        onNotify(`Loaded "${file.name || 'certificate'}". Click Save to keep it.`);
      }
    };
    reader.onerror = () => {
      setError('Could not read that file. Please try again.');
    };
    reader.readAsDataURL(file);
  };

  const handleModalPaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.kind === 'file') {
        const file = item.getAsFile();
        if (file) {
          e.preventDefault();
          readFileAsCertificate(file);
          return;
        }
      }
    }
  };

  const handleCopyLink = async (item: CertificateItem) => {
    try {
      await navigator.clipboard.writeText(item.credentialUrl);
      setCopiedId(item.id);
      onNotify('Certificate link copied.');
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      onNotify('Could not copy automatically. Right-click the link to copy it.');
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedUrl = normalizeSafeUrl(linkValue);
    if (!normalizedUrl) {
      setError('Enter a valid link (https://...) or upload a certificate image/PDF.');
      return;
    }

    const uploaded = isUploadedFile(normalizedUrl);
    if (editingId) {
      const updated = certificates.map((item) =>
        item.id === editingId
          ? {
              ...item,
              credentialUrl: normalizedUrl,
              description: uploaded ? fileName || 'Uploaded certificate' : '',
            }
          : item
      );
      onChangeCertificates(updated);
      onNotify('Certificate saved.');
    } else {
      const nextNum = certificates.length + 1;
      const newCert: CertificateItem = {
        id: `cert-${Date.now()}`,
        title: `NPTEL Certificate ${nextNum}`,
        issuer: 'NPTEL',
        year: '',
        description: uploaded ? fileName || 'Uploaded certificate' : '',
        credentialUrl: normalizedUrl,
      };
      onChangeCertificates([...certificates, newCert]);
      onNotify('Certificate added.');
    }

    setModalOpen(false);
  };

  const handleDelete = (item: CertificateItem) => {
    onChangeCertificates(certificates.filter((cert) => cert.id !== item.id));
    onNotify('Certificate removed.');
  };

  const hasValidLink = (url: string) => Boolean(url && url !== '#');

  return (
    <section id="certificates" className="py-20 sm:py-24 border-b border-slate-800/60">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-12">
          <div>
            <p className="text-sm font-medium text-blue-400 mb-3">04. Certificates</p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Certificates
            </h2>
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <Plus className="w-4 h-4" />
            <span>Add Certificate</span>
          </button>
        </div>

        {certificates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {certificates.map((item, idx) => {
              const linked = hasValidLink(item.credentialUrl);
              const uploaded = linked && isUploadedFile(item.credentialUrl);
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="glass-surface glass-surface-hover rounded-2xl px-6 py-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {uploaded && isDataImage(item.credentialUrl) ? (
                      <button
                        type="button"
                        onClick={() => setPreviewItem(item)}
                        aria-label={`Preview NPTEL Certificate ${idx + 1}`}
                        className="w-11 h-11 rounded-xl overflow-hidden border border-blue-400/30 shrink-0 cursor-pointer"
                      >
                        <img
                          src={item.credentialUrl}
                          alt={`NPTEL Certificate ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ) : uploaded && isDataPdf(item.credentialUrl) ? (
                      <button
                        type="button"
                        onClick={() => setPreviewItem(item)}
                        aria-label={`Preview NPTEL Certificate ${idx + 1}`}
                        className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-300 shrink-0 cursor-pointer"
                      >
                        <FileText className="w-5 h-5" />
                      </button>
                    ) : (
                      <Award
                        className="w-5 h-5 text-blue-400 shrink-0"
                        aria-hidden="true"
                      />
                    )}

                    <div className="min-w-0">
                      <h3 className="font-display text-base font-semibold text-white truncate">
                        NPTEL Certificate {idx + 1}
                      </h3>

                      {uploaded ? (
                        <button
                          type="button"
                          onClick={() => setPreviewItem(item)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-300 hover:text-blue-200 transition-colors mt-0.5 cursor-pointer"
                        >
                          <span className="truncate max-w-[200px]">
                            {item.description || 'View certificate'}
                          </span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </button>
                      ) : linked ? (
                        <a
                          href={item.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-300 hover:text-blue-200 transition-colors mt-0.5 max-w-full"
                        >
                          <span className="truncate">{item.credentialUrl}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-blue-300 transition-colors mt-0.5 cursor-pointer"
                        >
                          <Link2 className="w-3.5 h-3.5 shrink-0" />
                          <span>Add link or upload file</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    {linked && !uploaded && (
                      <button
                        type="button"
                        onClick={() => handleCopyLink(item)}
                        aria-label={`Copy link for NPTEL Certificate ${idx + 1}`}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors cursor-pointer"
                      >
                        {copiedId === item.id ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => openEditModal(item)}
                      aria-label={`Edit NPTEL Certificate ${idx + 1}`}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      aria-label={`Delete NPTEL Certificate ${idx + 1}`}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800/70 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="glass-surface rounded-2xl p-8 text-center">
            <p className="text-sm text-slate-300 mb-4">
              No certificates added yet.
            </p>
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Certificate</span>
            </button>
          </div>
        )}
      </div>

      {/* Add / Edit Certificate Modal (Link or Paste / Upload File) */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-link-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#04060C]/85 backdrop-blur-md"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-md glass-surface rounded-2xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onPaste={handleModalPaste}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <h3
                id="certificate-link-modal-title"
                className="font-display text-lg font-bold text-white"
              >
                {editingId ? 'Update Certificate' : 'Add Certificate'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-5">
              {/* Upload File */}
              <label className="flex items-center justify-center gap-2.5 min-h-[48px] px-4 py-3 rounded-xl border border-dashed border-slate-700 hover:border-blue-400/60 bg-[#070B16]/70 text-xs sm:text-sm text-slate-300 hover:text-white transition-colors cursor-pointer">
                <Upload className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="truncate">
                  {fileName ? `Selected: ${fileName}` : 'Choose certificate image or PDF (max 2.5 MB)'}
                </span>
                <input
                  type="file"
                  accept="image/*,.pdf,application/pdf"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) readFileAsCertificate(file);
                  }}
                />
              </label>

              {error && <p className="text-xs text-rose-400">{error}</p>}

              <div className="pt-1 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="min-h-[40px] px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] px-5 py-2 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 cursor-pointer"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Certificate Image / PDF Lightbox Preview */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Certificate Preview"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#04060C]/90 backdrop-blur-md"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] glass-surface rounded-2xl p-4 sm:p-5 flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-display text-base font-semibold text-white truncate">
                {previewItem.description || previewItem.title}
              </h3>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewItem.credentialUrl}
                  download={previewItem.description || 'certificate'}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-blue-600 hover:bg-blue-500 transition-colors"
                >
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close preview"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {isDataImage(previewItem.credentialUrl) ? (
              <div className="overflow-auto rounded-xl bg-[#06080F] flex items-center justify-center">
                <img
                  src={previewItem.credentialUrl}
                  alt={previewItem.description || previewItem.title}
                  className="max-h-[75vh] w-auto object-contain rounded-xl"
                />
              </div>
            ) : (
              <iframe
                src={previewItem.credentialUrl}
                title={previewItem.description || previewItem.title}
                className="w-full h-[75vh] rounded-xl bg-white"
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
}
