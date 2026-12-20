import { useEffect } from 'react';
import { Download, RotateCcw, X } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';

interface CustomizeDrawerProps {
  open: boolean;
  data: PortfolioData;
  onChange: (updated: PortfolioData) => void;
  onReset: () => void;
  onClose: () => void;
  onNotify: (message: string) => void;
}

export default function CustomizeDrawer({
  open,
  data,
  onChange,
  onReset,
  onClose,
  onNotify,
}: CustomizeDrawerProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const updatePersonal = (field: keyof PortfolioData['personal'], value: string) => {
    onChange({
      ...data,
      personal: {
        ...data.personal,
        [field]: value,
        ...(field === 'name' ? { shortBrand: value } : {}),
      },
    });
  };

  const updateBtech = (
    field: 'institution' | 'period' | 'scoreValue',
    value: string
  ) => {
    onChange({
      ...data,
      education: data.education.map((item, idx) =>
        idx === 0 ? { ...item, [field]: value } : item
      ),
    });
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolioData.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onNotify('Exported portfolioData.json');
  };

  const btech = data.education[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#04060C]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full overflow-y-auto bg-[#090E1B] border-l border-slate-800 p-6 flex flex-col justify-between gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <h2
                id="customize-drawer-title"
                className="font-display text-lg font-bold text-white"
              >
                Customize Portfolio
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Changes preview immediately and persist in browser storage.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close customize drawer"
              className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-6 space-y-6">
            {/* Personal Details */}
            <div className="space-y-3.5">
              <h3 className="text-xs font-semibold text-blue-400">Personal Details</h3>
              <div>
                <label className="block text-xs text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  value={data.personal.name}
                  onChange={(e) => updatePersonal('name', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#06080F] border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">Profile Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                      if (typeof reader.result === 'string') {
                        updatePersonal('profileImage', reader.result);
                        onNotify('Profile photo updated.');
                      }
                    };
                    reader.readAsDataURL(file);
                  }}
                  className="w-full text-xs text-slate-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-blue-600/20 file:text-blue-300 hover:file:bg-blue-600/30 cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">Email</label>
                <input
                  type="email"
                  value={data.personal.email}
                  onChange={(e) => updatePersonal('email', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#06080F] border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Phone</label>
                  <input
                    type="text"
                    value={data.personal.phone}
                    onChange={(e) => updatePersonal('phone', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#06080F] border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Location</label>
                  <input
                    type="text"
                    value={data.personal.location}
                    onChange={(e) => updatePersonal('location', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#06080F] border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">GitHub URL</label>
                <input
                  type="url"
                  value={data.personal.githubUrl}
                  onChange={(e) => updatePersonal('githubUrl', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#06080F] border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">LinkedIn URL</label>
                <input
                  type="url"
                  value={data.personal.linkedinUrl}
                  onChange={(e) => updatePersonal('linkedinUrl', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#06080F] border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* B.Tech Education */}
            {btech && (
              <div className="space-y-3.5 pt-4 border-t border-slate-800">
                <h3 className="text-xs font-semibold text-blue-400">B.Tech CSE Education</h3>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">College Name</label>
                  <input
                    type="text"
                    value={btech.institution}
                    onChange={(e) => updateBtech('institution', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#06080F] border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-slate-300 mb-1">Graduation Period</label>
                    <input
                      type="text"
                      value={btech.period}
                      onChange={(e) => updateBtech('period', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#06080F] border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-300 mb-1">CGPA</label>
                    <input
                      type="text"
                      value={btech.scoreValue}
                      onChange={(e) => updateBtech('scoreValue', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#06080F] border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>
        </div>
      </div>
    </div>
  );
}
