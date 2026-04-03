import React from "react";
import Image from "next/image";


function Trustedbyleaders() {


  const logos: { src: string; width: number; height?: number }[] = [
    { src: "/Trustedlogo1.png", width: 100 },
    { src: "/Trustedlogo.png", width: 100, height: 100 },
    { src: "/Trustedlogo2.png", width: 120 },
    { src: "/Trustedlogo5.png", width: 150 },
    { src: "/Trustedlogo3.png", width: 60 },
    { src: "/Trustedlogo6.png", width: 130 },
    { src: "/Trustedlogo4.png", width: 60 },
  ];

  
  return (
    <section className="w-full py-12 md:py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-center mb-8 sm:mb-10">
          <p className="text-md md:text-xl font-bold text-center">
            Trusted by leaders in 50+ industries
          </p>
        </div>
        <div className="flex flex-nowrap bg-gray-100 py-5 items-center justify-between gap-x-2 sm:gap-x-8 px-4 sm:px-0 w-full lg:px-8 px-4">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex min-w-0 flex-shrink items-center justify-center transition-all duration-300 cursor-pointer hover:scale-105"
            >
              <Image
                src={logo.src}
                alt={`Partner Logo ${index + 1}`}
                width={logo.width}
                height={100}
                className="h-4 sm:h-6 md:h-8 w-auto object-contain drop-shadow-sm"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Trustedbyleaders;
