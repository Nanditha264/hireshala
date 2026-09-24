import React from 'react';
import { X, Plus, CornerDownLeft } from 'lucide-react';
/** * SkillsSection — Tag-style skill pills input + recommended skill chips. * * Props: *  - skills: string[] *  - skillInput: string *  - setSkillInput: (val: string) => void *  - addSkill: (skill: string) => void *  - removeSkill: (skill: string) => void *  - recommendedSkills: string[] *  - pillBorderColor (optional): e.g. 'border-[#165DFF]' or 'border-blue-200' */
const SkillsSection = ({
  skills, skillInput, setSkillInput, addSkill, removeSkill, recommendedSkills, pillBorderColor = 'border-[#165DFF]',
}) => { return ( <>
      {/* Dynamic Skill Tags Box */}
      <div className="border border-gray-200 bg-gray-50/30 rounded-2xl p-3 min-h-[50px] flex flex-wrap gap-2 items-center mb-3 focus-within:ring-2 focus-within:ring-blue-500">
        {skills.map((skill) => ( <span key={skill} className={`inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-[#165DFF] rounded-full text-xs font-bold border ${pillBorderColor}`} > {skill} <button type="button" onClick={() => removeSkill(skill)} className="hover:text-blue-800 transition-colors" > <X size={12} /> </button> </span> ))}
{/* Input row — full width on mobile so it always has a large tap target */} <div className="flex items-center gap-1.5 w-full sm:w-auto flex-1"> 
<input type="text" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={(e) => { if (e.key >= '0' && e.key <= '9') { e.preventDefault(); return; } if (e.key === 'Enter') { e.preventDefault(); addSkill(skillInput); } }} placeholder={skills.length === 0 ? 'Type a skill and press Enter...' : 'Add more...'} className="bg-transparent border-none outline-none text-xs text-gray-700 flex-1 min-w-[100px] min-h-[36px]" />          {/* Mobile-only "Add" button — only visible when user has typed something */}
          {skillInput.trim().length > 0 && (
            <button
              type="button"
              onMouseDown={(e) => {
                // Prevent input blur before click fires
                e.preventDefault();
              }}
              onClick={() => addSkill(skillInput)}
              className="sm:hidden flex items-center gap-1 px-2.5 py-1.5 bg-[#165DFF] text-white rounded-lg text-[11px] font-semibold shadow-sm active:scale-95 transition-transform shrink-0" aria-label="Add skill"
            > <CornerDownLeft size={12} /> Add </button> )} </div> </div>
      {/* Recommended Skill Chips */}
      <div className="flex flex-wrap items-center gap-1.5 text-xs text-gray-500 mb-6"> <span className="font-medium mr-1 text-[#64748B]">Recommended for this role</span> {recommendedSkills.map((item) => ( <button key={item} type="button" onClick={() => addSkill(item)} className="inline-flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-gray-100 border border-gray-200 rounded-full text-gray-600 transition-colors" > <Plus size={10} /> {item} </button> ))} </div>
    </> ); };
export default SkillsSection;
