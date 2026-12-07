import { X, Plus, Check, Sparkles, RotateCcw } from 'lucide-react';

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
      <div className="flex items-center justify-between mb-1.5">
        <label htmlFor="required-skills-input" className="block text-xs font-semibold text-slate-700 select-none">
          Required Skills <span className="text-red-500">*</span>
        </label>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-[#155EEF] border border-blue-200/60">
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
      <div className="w-full bg-white border border-[#D1D5DB] hover:border-[#9CA3AF] focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-[#2563EB]/20 rounded-xl p-2 min-h-[44px] transition-all flex flex-wrap gap-1.5 items-center mb-2.5">
        {skills.map((skill) => (
          <span
            key={skill}
            className={`inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-[#155EEF] rounded-lg text-xs font-medium border ${pillBorderColor} transition-all`}
          >
            <span>{skill}</span>
            <button
              type="button"
              onClick={() => removeSkill(skill)}
              className="size-3.5 rounded-full inline-flex items-center justify-center text-blue-400 hover:text-rose-600 transition-all cursor-pointer"
              title={`Remove ${skill}`}
            >
              <X size={11} className="stroke-[2.5]" />
            </button>
          </span>
        ))}

        {/* Input Field + Add Action */}
        <div className="flex items-center gap-2 flex-1 min-w-[180px]">
          <input
            id="required-skills-input"
            type="text"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              skills.length === 0
                ? "Type a skill (e.g. React, Node.js, Python) and press Enter..."
                : "Type another skill..."
            }
            className="bg-transparent border-none outline-none text-xs text-slate-800 placeholder:text-slate-400 flex-1 min-w-[120px] py-0.5 px-1.5"
          />

          {skillInput.trim().length > 0 && (
            <button
              type="button"
              onClick={handleAddClick}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#2563EB] hover:bg-blue-700 text-white rounded-lg text-xs font-medium shadow-2xs transition-colors shrink-0 cursor-pointer"
            >
              <Plus size={12} className="stroke-[2.5]" />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>

      {/* Recommended Skill Chips */}
      {recommendedSkills && recommendedSkills.length > 0 && (
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-3 mb-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-2">
            <Sparkles size={12} className="text-[#155EEF]" />
            <span>Recommended for this role:</span>
            <span className="text-[11px] font-normal text-slate-400 ml-1">
              (Click to add instantly)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {recommendedSkills.map((item) => {
              const isAlreadyAdded = skills.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  disabled={isAlreadyAdded}
                  onClick={() => !isAlreadyAdded && addSkill(item)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    isAlreadyAdded
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60 opacity-60 cursor-default"
                      : "bg-white hover:bg-blue-50 text-slate-700 hover:text-[#155EEF] border border-slate-200 hover:border-blue-300 shadow-2xs cursor-pointer active:scale-95"
                  }`}
                >
                  {isAlreadyAdded ? (
                    <Check size={11} className="text-emerald-600 stroke-[3]" />
                  ) : (
                    <Plus size={11} className="text-slate-400 group-hover:text-[#155EEF]" />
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
