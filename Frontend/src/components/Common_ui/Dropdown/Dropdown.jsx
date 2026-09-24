import { useState } from "react";
import { ChevronDown } from "lucide-react";


export default function Dropdown({
  title,
  icon,
  items,
  mobile = false
}) {

  const [open,setOpen] = useState(false);


  return (

    <div className={mobile ? "" : "relative"}>


      <button
        onClick={()=>setOpen(!open)}
        className="
          flex
          items-center
          justify-between
          gap-2
          w-full
        "
      >

        <span className="flex items-center gap-2">
          {icon}
          {title}
        </span>


        <ChevronDown
          size={14}
          className={
            open ? "rotate-180" : ""
          }
        />

      </button>



      {
        open && (

          <div
            className={
              mobile

              ?

              "flex flex-col gap-3 pl-5 mt-3"

              :

              `
              absolute
              top-8
              left-0
              bg-white
              text-[#012C95]
              w-56
              rounded-lg
              shadow-lg
              overflow-hidden
              z-50
              `
            }
          >


          {
            items.map(item=>(

              <p
                key={item}
                className={
                  mobile

                  ?

                  "text-white"

                  :

                  `
                  px-4
                  py-3
                  hover:bg-gray-100
                  cursor-pointer
                  `
                }
              >
                {item}
              </p>

            ))
          }


          </div>

        )
      }


    </div>

  );
}