import { forwardRef } from "react";

const LogoItem = forwardRef(({ logo }, ref) => {
  return (
    <div
      ref={ref}
      className="absolute left-0 top-0 select-none pointer-events-auto flex items-center justify-center w-[90px] min-[480px]:w-[110px] sm:w-[170px] md:w-[210px] lg:w-[260px] h-[34px] min-[480px]:h-[40px] sm:h-[52px] md:h-[60px] lg:h-[68px]"
    >
      {/* Inner container with responsive spacing */}
      <div className="w-full h-full flex items-center justify-center px-1.5 min-[480px]:px-2 sm:px-5 md:px-7 transition-transform duration-300 ease-out hover:scale-105">
        <img
          src={logo.src}
          alt={logo.alt}
          loading="lazy"
          className="h-[20px] min-[480px]:h-[24px] sm:h-[38px] md:h-[44px] lg:h-[48px] w-auto max-w-[62px] min-[480px]:max-w-[80px] sm:max-w-[130px] md:max-w-[150px] lg:max-w-[170px] object-contain filter grayscale-0 opacity-100 transition-transform duration-200"
          style={logo.style}
        />
      </div>
    </div>
  );
});


LogoItem.displayName = "LogoItem";

export default LogoItem;



