import React from 'react';
import { X, Plus, Check, Sparkles, Tag, RotateCcw } from 'lucide-react';

/**
 * SkillsSection — Tag-style skill pills input + recommended skill chips.
 *
 * Props:
 *  - skills: string[]
 *  - skillInput: string
 *  - setSkillInput: (val: string) => void
 *  - addSkill: (skill: string) => void
 *  - removeSkill: (skill: string) => void
 *  - recommendedSkills: string[]
 *  - pillBorderColor (optional): string
 */
const SkillsSection = ({
  skills = [],
  skillInput = "",
  setSkillInput,
  addSkill,
  removeSkill,
  clearSkills,
  onClearAll,
  setSkills,
  recommendedSkills = [],
  pillBorderColor = 'border-blue-200',
}) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      if (skillInput.trim()) {
        addSkill(skillInput.trim());
      }
    }
  };

  const handleAddClick = () => {
    if (skillInput.trim()) {
      addSkill(skillInput.trim());
    }
  };

  const handleClearAll = () => {
    if (typeof clearSkills === 'function') {
      clearSkills();
    } else if (typeof onClearAll === 'function') {
      onClearAll();
    } else if (typeof setSkills === 'function') {
      setSkills([]);
    } else if (typeof removeSkill === 'function') {
      [...skills].forEach((s) => removeSkill(s));
    }
  };

  return (
    <div className="w-full">
      {/* Top Header with count & clear action */}
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-2">
          <Tag size={15} className="text-[#003996]" />
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Required Technical & Professional Skills
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#003996] border border-blue-200/60">
            {skills.length} {skills.length === 1 ? 'skill' : 'skills'} added
          </span>
          {skills.length > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="text-[11px] font-medium text-slate-400 hover:text-rose-600 transition-colors cursor-pointer flex items-center gap-1"
              title="Clear all skills"
            >
              <RotateCcw size={11} /> Clear all
            </button>
          )}
        </div>
      </div>

      {/* Main Interactive Tags Input Box */}
      <div className="w-full bg-white border-2 border-slate-200/90 hover:border-slate-300 focus-within:border-[#003996] focus-within:ring-4 focus-within:ring-blue-500/10 rounded-2xl p-3 min-h-[58px] transition-all flex flex-wrap gap-2 items-center mb-3 shadow-2xs">
        {skills.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-50/90 to-indigo-50/90 text-[#003996] rounded-xl text-xs font-bold border border-blue-200/80 shadow-2xs hover:border-blue-300 transition-all group"
          >
            <span>{skill}</span>
            <button
              type="button"
              onClick={() => removeSkill(skill)}
              className="size-4 rounded-full inline-flex items-center justify-center text-blue-400 hover:text-rose-600 hover:bg-rose-50 transition-all cursor-pointer"
              title={`Remove ${skill}`}
            >
              <X size={12} className="stroke-[2.5]" />
            </button>
          </span>
        ))}

        {/* Input Field + Add Action */}
        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
          <input
            type="text"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              skills.length === 0
                ? "Type a skill (e.g. React, Node.js, Python, UI/UX) and press Enter..."
                : "Type another skill..."
            }
            className="bg-transparent border-none outline-none text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 flex-1 min-w-[120px] py-1"
          />

          {skillInput.trim().length > 0 && (
            <button
              type="button"
              onClick={handleAddClick}
              className="inline-flex items-center gap-1 px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-medium shadow-2xs transition-colors shrink-0 cursor-pointer"
            >
              <Plus size={13} className="stroke-[2.5]" />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>

      {/* Recommended Skill Chips */}
      {recommendedSkills && recommendedSkills.length > 0 && (
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-3.5 mb-6">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-2.5">
            <Sparkles size={13} className="text-[#005DF6]" />
            <span>Recommended for this role:</span>
            <span className="text-[11px] font-normal text-slate-400 ml-1">
              (Click to add instantly)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {recommendedSkills.map((item) => {
              const isAlreadyAdded = skills.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  disabled={isAlreadyAdded}
                  onClick={() => !isAlreadyAdded && addSkill(item)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                    isAlreadyAdded
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60 opacity-60 cursor-default"
                      : "bg-white hover:bg-blue-50 text-slate-700 hover:text-[#003996] border border-slate-200 hover:border-blue-300 shadow-2xs hover:scale-102 cursor-pointer active:scale-95"
                  }`}
                >
                  {isAlreadyAdded ? (
                    <Check size={12} className="text-emerald-600 stroke-[3]" />
                  ) : (
                    <Plus size={12} className="text-slate-400 group-hover:text-[#003996]" />
                  )}
                  <span>{item}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillsSection;
