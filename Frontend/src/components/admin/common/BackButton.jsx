import {  ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BackButton = () => {
    const navigate = useNavigate();
  return (
    <button
  type="button"
  onClick={() => navigate(-1)}
  className="group  mt-8 flex h-[40px] items-center gap-2 rounded-[7px] bg-white px-10 text-[13px] cursor-pointer font-medium text-[#4B5563] shadow-sm transition-all duration-300 ease-out hover:-translate-y-[2px] hover:bg-[#F8FAFC] hover:shadow-md active:translate-y-0 active:scale-95"
>
  <ArrowLeft size={20} className="transition-transform duration-300 group-hover:-translate-x-1" />
  Back
</button>
  )
}

export default BackButton