import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
const CustomSelect = ({ label, value, onChange, placeholder, icon: Icon, options, required = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false); } };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside); }; }, []);
  return (
    <div className="relative" ref={dropdownRef}>
      <label className="block text-sm font-semibold text-gray-800 mb-1.5"> {label} {required && <span className="text-red-500">*</span>} </label>
      <div className="relative"> {Icon && <Icon size={18} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none z-10" />} <button type="button" onClick={() => setIsOpen(!isOpen)} className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all text-left flex items-center justify-between shadow-sm" > <span className={value ? 'text-gray-700' : 'text-gray-400'}>{value || placeholder}</span> <ChevronDown size={18} className="text-gray-400" /> </button> 
        {/* Dropdown Options */} {isOpen && ( <div className="absolute top-full w-70 left-0 right-0 mt-2 bg-white border border-black rounded-[14px] shadow-lg z-50 max-h-56 overflow-y-auto"> <div className="py-1"> <button type="button" onClick={() => { onChange(''); setIsOpen(false); }} className="w-full text-left px-4 py-2.5 hover:bg-[#F8FAFE] text-gray-600 flex items-center gap-2 text-sm" > <span className="text-blue-600">✓</span> {placeholder} </button>
              {options.map((option) => ( <button key={option} type="button" onClick={() => { onChange(option); setIsOpen(false); }} className="w-full text-left px-4 py-2.5 hover:bg-[#F8FAFE] text-gray-800 text-sm" > {option} </button>
              ))} </div> </div> )} </div> </div> ); };
export default CustomSelect;