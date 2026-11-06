import React, { useState, useEffect } from 'react';
import { X, Target } from 'lucide-react';

export default function SetTargetModal({
  isOpen = true,
  onClose,
  hr,
  onSave,
  onSaveTarget,
  reportPeriod = 'October 2026',
}) {
  const [targetValue, setTargetValue] = useState(100);
  const [reportMonth, setReportMonth] = useState(reportPeriod || 'October 2026');
  const [changedBy, setChangedBy] = useState('Vikram Sharma');
  const [note, setNote] = useState('Monthly target updated');

  useEffect(() => {
    if (hr) {
      setTargetValue(hr.target || 100);
      setNote(`Monthly target updated for ${hr.name}`);
    }
  }, [hr]);

  if (!isOpen || !hr) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const saveFn = onSave || onSaveTarget;
    if (saveFn) {
      saveFn({
        hrId: hr.id,
        newTarget: Number(targetValue),
        reportMonth,
        changedBy,
        note,
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs font-['Inter',sans-serif]">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Target size={18} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 leading-tight">
                Set Target — {hr.name}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">{hr.hrId}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            <X size={17} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Report Month
            </label>
            <input
              type="text"
              required
              value={reportMonth}
              onChange={(e) => setReportMonth(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-100 outline-none text-slate-800"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Previous Target
              </label>
              <input
                type="text"
                disabled
                value={hr.target}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-slate-50 text-slate-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                New Target Applications
              </label>
              <input
                type="number"
                required
                min="1"
                value={targetValue}
                onChange={(e) => setTargetValue(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-100 outline-none text-slate-800 font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Changed By (Manager Name)
            </label>
            <input
              type="text"
              required
              value={changedBy}
              onChange={(e) => setChangedBy(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-100 outline-none text-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Audit Note / Reason
            </label>
            <input
              type="text"
              required
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Monthly target revised for Q4"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-100 outline-none text-slate-800"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4.5 py-2 text-xs font-medium text-white bg-[#0066FF] hover:bg-blue-600 rounded-lg transition-colors cursor-pointer shadow-none"
            >
              Save Target
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

