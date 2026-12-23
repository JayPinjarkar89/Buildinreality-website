// import Image from "next/image";
// import Link from "next/link";
// import React from "react";
// import { HiOutlineEye, HiOutlineRefresh, HiOutlineArrowRight } from "react-icons/hi";
// import { HiCheckCircle } from "react-icons/hi2";

// export function Ecosystem() {
//   return (
//     <section id="technology" className="w-full bg-[#0a0c0a] py-24 px-6 md:px-12 flex flex-col items-center text-white">
//       {/* Section Header */}
//       <div className="text-center max-w-5xl mx-auto px-4 mb-10 sm:mb-12 md:mb-16">
//         <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#a3e635] leading-tight md:whitespace-nowrap">
//           THE BUILDINREALITY ECOSYSTEM
//         </h2>
//         <p className="mt-3 text-[10px] sm:text-xs md:text-sm tracking-[0.2em] uppercase text-gray-400">
//           ENGINEERED FOR ABSOLUTE PRECISION
//         </p>
//       </div>

//       {/* Cards Container */}
//       <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-8">

//         {/* Card 1: FieldSync */}
//         <div className="bg-[#121412] border border-gray-800/80 rounded-2xl p-8 md:p-12 flex flex-col justify-between relative overflow-hidden shadow-xl">
//           <div className="absolute top-6 right-6 text-[#a3e635]/20 text-4xl">
//             <HiOutlineEye />
//           </div>

//           <div>
//             <div className="flex justify-center mb-6">
//               <Image
//                 src="/logos/fieldsync.png"
//                 alt="FieldSync"
//                 className="object-contain"
//                 width={400}
//                 height={90}
//               />
//             </div>
//             <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8">
//               A spatial twin platform that captures every millimeter of the job site. SiteLens uses autonomous reality capture to synchronize your physical site with your digital BIM in real-time.
//             </p>

//             <ul className="space-y-4 mb-12">
//               <li className="flex items-center gap-3 text-white text-base">
//                 <span className="text-[#a3e635] text-xl shrink-0"><HiCheckCircle /></span>
//                 Lidar-Grade Site Mapping
//               </li>
//               <li className="flex items-center gap-3 text-white text-base">
//                 <span className="text-[#a3e635] text-xl shrink-0"><HiCheckCircle /></span>
//                 Automated BIM Comparison
//               </li>
//               <li className="flex items-center gap-3 text-white text-base">
//                 <span className="text-[#a3e635] text-xl shrink-0"><HiCheckCircle /></span>
//                 Remote Stakeholder Access
//               </li>
//             </ul>
//           </div>

//           <div>
//             <Link
//               href="/services/#fieldsync"
//               className="inline-flex items-center gap-2 text-[#a3e635] font-semibold text-base hover:text-lime-400 transition-colors group"
//             >
//               Learn more about FieldSync
//               <HiOutlineArrowRight className="transition-transform group-hover:translate-x-1" />
//             </Link>
//           </div>
//         </div>

//         {/* Card 2: SiteLens */}
//         <div className="bg-[#121412] border border-gray-800/80 rounded-2xl p-8 md:p-12 flex flex-col justify-between relative overflow-hidden shadow-xl">
//           <div className="absolute top-6 right-6 text-[#a3e635]/20 text-4xl">
//             <HiOutlineRefresh />
//           </div>
//           <div>
//             <div className="flex justify-center mb-10">
//               <Image
//                 src="/logos/sitelens.png"
//                 alt="SiteLens"
//                 className="object-contain"
//                 width={320}
//                 height={90}
//               />
//             </div>
//             <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8">
//               Put intelligence in the palms of your workforce. SiteLens delivers precision AR overlays and automated progress reporting directly to field devices.
//             </p>

//             <ul className="space-y-4 mb-12">
//               <li className="flex items-center gap-3 text-white text-base">
//                 <span className="text-[#a3e635] text-xl shrink-0"><HiCheckCircle /></span>
//                 AR Visual Inspection
//               </li>
//               <li className="flex items-center gap-3 text-white text-base">
//                 <span className="text-[#a3e635] text-xl shrink-0"><HiCheckCircle /></span>
//                 Offline Field Capabilities
//               </li>
//               <li className="flex items-center gap-3 text-white text-base">
//                 <span className="text-[#a3e635] text-xl shrink-0"><HiCheckCircle /></span>
//                 Instant Deviation Alerts
//               </li>
//             </ul>
//           </div>

//           <div>
//             <Link
//               href="/services/#sitelens"
//               className="inline-flex items-center gap-2 text-[#a3e635] font-semibold text-base hover:text-lime-400 transition-colors group"
//             >
//               Learn more about SiteLens
//               <HiOutlineArrowRight className="transition-transform group-hover:translate-x-1" />
//             </Link>
//           </div>
//         </div>
//       </div >
//     </section >
//   );
// }


import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  HiOutlineEye,
  HiOutlineRefresh,
  HiOutlineArrowRight,
} from "react-icons/hi";
import { HiCheckCircle } from "react-icons/hi2";

const ecosystemItems = [
  {
    name: "FieldSync",
    logo: "/logos/fieldsync.png",
    logoWidth: 320,
    icon: <HiOutlineEye />,
    description:
      "A spatial twin platform that captures every millimeter of the job site. SiteLens uses autonomous reality capture to synchronize your physical site with your digital BIM in real-time.",
    features: [
      "Lidar-Grade Site Mapping",
      "Automated BIM Comparison",
      "Remote Stakeholder Access",
    ],
    href: "/services/#fieldsync",
  },
  {
    name: "SiteLens",
    logo: "/logos/sitelens.png",
    logoWidth: 320,
    icon: <HiOutlineRefresh />,
    description:
      "Put intelligence in the palms of your workforce. SiteLens delivers precision AR overlays and automated progress reporting directly to field devices.",
    features: [
      "AR Visual Inspection",
      "Offline Field Capabilities",
      "Instant Deviation Alerts",
    ],
    href: "/services/#sitelens",
  },
];

export function Ecosystem() {
  return (
    <section
      id="technology"
      className="w-full bg-[#0a0c0a] text-white
      px-5 sm:px-8 lg:px-12 xl:px-16
      py-16 sm:py-20 lg:py-24 xl:py-28"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <div className="text-center mb-12 lg:mb-16 xl:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl
            lg:text-5xl xl:text-6xl
            font-bold text-[#a3e635] leading-tight">
            THE BUILDINREALITY ECOSYSTEM
          </h2>

          <p className="mt-4 text-[10px] sm:text-xs md:text-sm
            tracking-[0.2em] text-gray-400 uppercase">
            ENGINEERED FOR ABSOLUTE PRECISION
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2
          gap-6 lg:gap-8 xl:gap-10 items-stretch">

          {ecosystemItems.map((item) => (
            <div
              key={item.name}
              className="relative flex flex-col h-full
                bg-[#121412] border border-gray-800/80
                rounded-2xl sm:rounded-3xl
                p-7 sm:p-9 lg:p-10 xl:p-12
                overflow-hidden shadow-xl
                transition-all duration-300
                hover:border-[#a3e635]/40"
            >
              {/* Decorative icon */}
              <div className="absolute top-7 right-7
                text-[#a3e635]/20 text-3xl sm:text-4xl">
                {item.icon}
              </div>

              {/* Logo */}
              <div className="flex items-center justify-center
                h-24 sm:h-28 lg:h-32 mb-7 sm:mb-8">
                <Image
                  src={item.logo}
                  alt={item.name}
                  width={item.logoWidth}
                  height={90}
                  className="w-auto h-auto max-w-[75%]
                    max-h-[85px] sm:max-h-[100px]
                    object-contain"
                  priority
                />
              </div>

              {/* Description */}
              <p className="text-gray-300
                text-sm sm:text-base lg:text-lg
                leading-7 lg:leading-8 mb-8">
                {item.description}
              </p>

              {/* Features */}
              <ul className="space-y-5 mb-10">
                {item.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3
                      text-sm sm:text-base text-white"
                  >
                    <HiCheckCircle
                      className="text-[#a3e635] text-xl
                        shrink-0"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-auto pt-5 border-t border-gray-800/70">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-2
                    text-[#a3e635] font-semibold
                    text-sm sm:text-base
                    hover:text-lime-400 transition-colors group"
                >
                  Learn more about {item.name}

                  <HiOutlineArrowRight
                    className="transition-transform
                      group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
