// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { FiCheckCircle, FiArrowLeft } from "react-icons/fi";

// export interface ScheduleDemoFormData {
//   firstName: string;
//   lastName: string;
//   organizationName: string;
//   designation: string;
//   email: string;
//   contactNumber: string;
//   organizationType: string;
//   projectType: string;
//   projectTypeOther: string;
//   projectLocation: string;
//   projectDuration: string;
//   usesBim: "Yes" | "No" | "";
// }

// const PROJECT_TYPES = [
//   "Residential",
//   "Commercial",
//   "Airport",
//   "Datacentre",
//   "Rail/metro",
//   "Pharmaceutical",
//   "Hospital/Healthcare",
//   "Industrial",
//   "Oil, gas and petrochemical",
//   "Other",
// ];

// const initialFormState: ScheduleDemoFormData = {
//   firstName: "",
//   lastName: "",
//   organizationName: "",
//   designation: "",
//   email: "",
//   contactNumber: "",
//   organizationType: "",
//   projectType: "",
//   projectTypeOther: "",
//   projectLocation: "",
//   projectDuration: "",
//   usesBim: "",
// };

// export default function ScheduleDemoPage() {
//   const [formData, setFormData] =
//     useState<ScheduleDemoFormData>(initialFormState);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
//   ) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//       ...(name === "projectType" && value !== "Other"
//         ? { projectTypeOther: "" }
//         : {}),
//     }));
//   };


//   const handleSubmitScheduleDemo = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (isSubmitting) return;

//     setError(null);

//     if (!formData.usesBim) {
//       setError(
//         "Please indicate whether you use BIM/Revit or 3D modeling software."
//       );
//       return;
//     }

//     setIsSubmitting(true);

//     try {
//       const payload: ScheduleDemoFormData = {
//         ...formData,
//         projectType:
//           formData.projectType === "Other"
//             ? formData.projectTypeOther.trim() || "Other"
//             : formData.projectType,
//       };

//       const response = await fetch("/api/schedule-demo", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       const result = await response.json().catch(() => ({}));

//       if (!response.ok) {
//         throw new Error(
//           result.error || "Demo submission failed"
//         );
//       }

//       console.log("Schedule demo submitted:", payload);

//       setIsSubmitted(true);
//       setFormData(initialFormState);

//     } catch (error: unknown) {
//       console.error("Schedule demo error:", error);

//       setError(
//         error instanceof Error
//           ? error.message
//           : "Something went wrong. Please try again."
//       );

//     } finally {
//       setIsSubmitting(false);
//     }
//   };


//   const inputClass =
//     "w-full rounded-lg bg-[#0d1623] border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-lime-400/60";
//   const labelClass =
//     "block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-1.5";

//   return (
//     <main className="min-h-screen bg-[#070d14] text-white pt-32 pb-20 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-2xl mx-auto">
//         <Link
//           href="/"
//           className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-lime-400 transition-colors mb-8"
//         >
//           <FiArrowLeft />
//           Back to Home
//         </Link>

//         <div className="rounded-xl bg-[#070d14] border border-lime-400/30 p-6 sm:p-10 shadow-2xl">
//           {isSubmitted ? (
//             <div className="py-12 text-center space-y-4">
//               <FiCheckCircle className="mx-auto text-lime-400" size={52} />
//               <h1 className="text-3xl font-bold text-white">Demo Requested</h1>
//               <p className="text-gray-400 text-sm max-w-sm mx-auto">
//                 Thank you for scheduling a demo. Our team will reach out shortly
//                 to confirm your slot.
//               </p>
//               <Link
//                 href="/"
//                 className="inline-block mt-4 px-6 py-2.5 bg-lime-400 text-black font-semibold rounded hover:bg-lime-300 transition"
//               >
//                 Back to Home
//               </Link>
//             </div>
//           ) : (
//             <>
//               <div className="mb-8">
//                 <h1 className="text-3xl font-bold text-white">
//                   Schedule <span className="text-lime-400">Demo</span>
//                 </h1>
//                 <p className="text-gray-400 text-sm mt-2">
//                   Tell us about your project and we&apos;ll set up a tailored
//                   walkthrough.
//                 </p>
//               </div>

//               {error && (
//                 <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">
//                   {error}
//                 </div>
//               )}

//               <form onSubmit={handleSubmitScheduleDemo} className="space-y-5">
//                 {/* First & Last Name */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div>
//                     <label htmlFor="firstName" className={labelClass}>
//                       First Name *
//                     </label>
//                     <input
//                       id="firstName"
//                       name="firstName"
//                       type="text"
//                       required
//                       value={formData.firstName}
//                       onChange={handleChange}
//                       placeholder="John"
//                       className={inputClass}
//                     />
//                   </div>

//                   <div>
//                     <label htmlFor="lastName" className={labelClass}>
//                       Last Name *
//                     </label>
//                     <input
//                       id="lastName"
//                       name="lastName"
//                       type="text"
//                       required
//                       value={formData.lastName}
//                       onChange={handleChange}
//                       placeholder="Doe"
//                       className={inputClass}
//                     />
//                   </div>
//                 </div>

//                 {/* Organization & Designation */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div>
//                     <label htmlFor="organizationName" className={labelClass}>
//                       Organization Name *
//                     </label>
//                     <input
//                       id="organizationName"
//                       name="organizationName"
//                       type="text"
//                       required
//                       value={formData.organizationName}
//                       onChange={handleChange}
//                       placeholder="Company / Firm"
//                       className={inputClass}
//                     />
//                   </div>

//                   <div>
//                     <label htmlFor="designation" className={labelClass}>
//                       Designation *
//                     </label>
//                     <input
//                       id="designation"
//                       name="designation"
//                       type="text"
//                       required
//                       value={formData.designation}
//                       onChange={handleChange}
//                       placeholder="Project Manager, BIM Lead..."
//                       className={inputClass}
//                     />
//                   </div>
//                 </div>

//                 {/* Email & Contact Number */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div>
//                     <label htmlFor="email" className={labelClass}>
//                       Email *
//                     </label>
//                     <input
//                       id="email"
//                       name="email"
//                       type="email"
//                       required
//                       value={formData.email}
//                       onChange={handleChange}
//                       placeholder="john@company.com"
//                       className={inputClass}
//                     />
//                   </div>

//                   <div>
//                     <label htmlFor="contactNumber" className={labelClass}>
//                       Contact Number
//                     </label>
//                     <input
//                       id="contactNumber"
//                       name="contactNumber"
//                       type="tel"
//                       value={formData.contactNumber}
//                       onChange={handleChange}
//                       placeholder="+91 98765 43210"
//                       className={inputClass}
//                     />
//                   </div>
//                 </div>

//                 {/* Organization Type & Project Type */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div>
//                     <label htmlFor="organizationType" className={labelClass}>
//                       Organization Type *
//                     </label>
//                     <input
//                       id="organizationType"
//                       name="organizationType"
//                       type="text"
//                       required
//                       value={formData.organizationType}
//                       onChange={handleChange}
//                       placeholder="Developer, Contractor, Consultant..."
//                       className={inputClass}
//                     />
//                   </div>

//                   <div>
//                     <label htmlFor="projectType" className={labelClass}>
//                       Project Type *
//                     </label>
//                     <select
//                       id="projectType"
//                       name="projectType"
//                       required
//                       value={formData.projectType}
//                       onChange={handleChange}
//                       className={inputClass}
//                     >
//                       <option value="" disabled className="bg-[#0d1623]">
//                         Select project type
//                       </option>
//                       {PROJECT_TYPES.map((type) => (
//                         <option
//                           key={type}
//                           value={type}
//                           className="bg-[#0d1623] text-white"
//                         >
//                           {type}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>

//                 {/* Conditional "Other" Project Type Input */}
//                 {formData.projectType === "Other" && (
//                   <div>
//                     <label htmlFor="projectTypeOther" className={labelClass}>
//                       Please specify Project Type *
//                     </label>
//                     <input
//                       id="projectTypeOther"
//                       name="projectTypeOther"
//                       type="text"
//                       required
//                       value={formData.projectTypeOther}
//                       onChange={handleChange}
//                       placeholder="Enter your project type"
//                       className={inputClass}
//                     />
//                   </div>
//                 )}

//                 {/* Project Location & Duration */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div>
//                     <label htmlFor="projectLocation" className={labelClass}>
//                       Project Location *
//                     </label>
//                     <input
//                       id="projectLocation"
//                       name="projectLocation"
//                       type="text"
//                       required
//                       value={formData.projectLocation}
//                       onChange={handleChange}
//                       placeholder="City, State, Country"
//                       className={inputClass}
//                     />
//                   </div>

//                   <div>
//                     <label htmlFor="projectDuration" className={labelClass}>
//                       Project Duration (months) *
//                     </label>
//                     <input
//                       id="projectDuration"
//                       name="projectDuration"
//                       type="number"
//                       min={1}
//                       required
//                       value={formData.projectDuration}
//                       onChange={handleChange}
//                       placeholder="e.g., 18"
//                       className={inputClass}
//                     />
//                   </div>
//                 </div>

//                 {/* BIM / 3D Modeling Radio */}
//                 <div>
//                   <span className={labelClass}>
//                     Do you use BIM / Revit or any 3D modeling software? *
//                   </span>
//                   <div className="flex items-center gap-6 mt-2">
//                     {(["Yes", "No"] as const).map((option) => (
//                       <label
//                         key={option}
//                         className="flex items-center gap-2.5 text-sm text-gray-200 cursor-pointer"
//                       >
//                         <input
//                           type="radio"
//                           name="usesBim"
//                           value={option}
//                           required
//                           checked={formData.usesBim === option}
//                           onChange={handleChange}
//                           className="h-4 w-4 accent-lime-400 cursor-pointer"
//                         />
//                         {option}
//                       </label>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Submit */}
//                 <div className="pt-3">
//                   <button
//                     type="submit"
//                     disabled={isSubmitting}
//                     className="w-full sm:w-auto px-8 py-3 text-sm font-semibold bg-lime-400 text-black rounded-lg hover:bg-lime-300 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
//                   >
//                     {isSubmitting ? "Submitting..." : "Schedule Demo"}
//                   </button>
//                 </div>
//               </form>
//             </>
//           )}
//         </div>
//       </div>
//     </main>
//   );
// }


"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiCheckCircle, FiArrowLeft } from "react-icons/fi";

export interface ScheduleDemoFormData {
  firstName: string;
  lastName: string;
  organizationName: string;
  designation: string;
  email: string;
  contactNumber: string;
  organizationType: string;
  projectType: string;
  projectTypeOther: string;
  projectLocation: string;
  projectDuration: string;
  usesBim: "Yes" | "No" | "";
}

const PROJECT_TYPES = [
  "Residential",
  "Commercial",
  "Airport",
  "Datacentre",
  "Rail/metro",
  "Pharmaceutical",
  "Hospital/Healthcare",
  "Industrial",
  "Oil, gas and petrochemical",
  "Other",
];

const initialFormState: ScheduleDemoFormData = {
  firstName: "",
  lastName: "",
  organizationName: "",
  designation: "",
  email: "",
  contactNumber: "",
  organizationType: "",
  projectType: "",
  projectTypeOther: "",
  projectLocation: "",
  projectDuration: "",
  usesBim: "",
};

export default function ScheduleDemoPage() {
  const [formData, setFormData] =
    useState<ScheduleDemoFormData>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "projectType" && value !== "Other"
        ? { projectTypeOther: "" }
        : {}),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.usesBim) {
      setError(
        "Please indicate whether you use BIM/Revit or 3D modeling software."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const payload: ScheduleDemoFormData = {
        ...formData,
        projectType:
          formData.projectType === "Other"
            ? formData.projectTypeOther.trim() || "Other"
            : formData.projectType,
      };

      const response = await fetch("/api/schedule-demo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.message || "Failed to submit demo request.");
      }

      setIsSubmitted(true);
      setFormData(initialFormState);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-lg bg-[#0d1623] border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-lime-400/60";
  const labelClass =
    "block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-1.5";

  return (
    <main className="min-h-screen bg-[#070d14] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-lime-400 transition-colors mb-6"
        >
          <FiArrowLeft />
          Back to Home
        </Link>
        <div className="mb-8 space-y-3">
          <span className="inline-flex items-center rounded-full border border-lime-400/40 bg-lime-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-lime-400">
            Start Your 14-Day Free Trial
          </span>
          <h1 className="text-3xl font-bold text-white">
            Schedule <span className="text-lime-400">Demo</span>
          </h1>
          <p className="text-gray-400 text-sm">
            Tell us about your project and we&apos;ll set up a tailored walkthrough
            and activate your 14-day trial.
          </p>
        </div>

        {/* Image at top on mobile, beside the form on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          <aside className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-xl border border-lime-400/30 bg-[#0d1623] shadow-2xl">
              <div className="relative aspect-[16/10] lg:aspect-[4/5] w-full">
                <Image
                  src="/images/schedule-demo-ar.png"
                  alt="Engineer inspecting elevated metro infrastructure with AR and BIM overlay on a tablet"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070d14] via-[#070d14]/35 to-transparent" />

                {/* Top-Right Logo Overlay */}
                <div className="absolute top-4 left-4 z-10 rounded-lg bg-white/90 px-3 py-2 backdrop-blur-sm shadow-md">
                  <Image
                    src="/logos/logo final.png"
                    alt="BuildInReality Logo"
                    width={140}
                    height={40}
                    className="h-7 sm:h-8 w-auto object-contain"
                  />
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-2">
                <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-lime-400">
                  Live AR + BIM Walkthrough
                </span>
                <h2 className="text-xl font-bold text-white">
                  Verify Site Execution Before Rework Happens
                </h2>
                <p className="text-sm text-gray-300 leading-relaxed">
                  See how SiteLens and FieldSync align 3D/BIM models directly with
                  active infrastructure and field scans.
                </p>
              </div>
            </div>
          </aside>


          {/* Form Column */}
          <div className="lg:col-span-7 rounded-xl bg-[#070d14] border border-lime-400/30 p-6 sm:p-10 shadow-2xl">
            {isSubmitted ? (
              <div className="py-12 text-center space-y-4">
                <FiCheckCircle className="mx-auto text-lime-400" size={52} />
                <h1 className="text-3xl font-bold text-white">Demo Requested</h1>
                <p className="text-gray-400 text-sm max-w-sm mx-auto">
                  Thank you for scheduling a demo. Our team will reach out
                  shortly to confirm your slot.
                </p>
                <Link
                  href="/"
                  className="inline-block mt-4 px-6 py-2.5 bg-lime-400 text-black font-semibold rounded hover:bg-lime-300 transition"
                >
                  Back to Home
                </Link>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-white">
                    Schedule <span className="text-lime-400">Demo</span>
                  </h1>
                  <p className="text-gray-400 text-sm mt-2">
                    Tell us about your project and we&apos;ll set up a tailored
                    walkthrough.
                  </p>
                </div>

                {error && (
                  <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* First & Last Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className={labelClass}>
                        First Name *
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="John"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="lastName" className={labelClass}>
                        Last Name *
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Doe"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Organization & Designation */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="organizationName" className={labelClass}>
                        Organization Name *
                      </label>
                      <input
                        id="organizationName"
                        name="organizationName"
                        type="text"
                        required
                        value={formData.organizationName}
                        onChange={handleChange}
                        placeholder="Company / Firm"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="designation" className={labelClass}>
                        Designation *
                      </label>
                      <input
                        id="designation"
                        name="designation"
                        type="text"
                        required
                        value={formData.designation}
                        onChange={handleChange}
                        placeholder="Project Manager, BIM Lead..."
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Email & Contact Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className={labelClass}>
                        Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="contactNumber" className={labelClass}>
                        Contact Number
                      </label>
                      <input
                        id="contactNumber"
                        name="contactNumber"
                        type="tel"
                        value={formData.contactNumber}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Organization Type & Project Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="organizationType" className={labelClass}>
                        Organization Type *
                      </label>
                      <input
                        id="organizationType"
                        name="organizationType"
                        type="text"
                        required
                        value={formData.organizationType}
                        onChange={handleChange}
                        placeholder="Developer, Contractor, Consultant..."
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="projectType" className={labelClass}>
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="" disabled className="bg-[#0d1623]">
                          Select project type
                        </option>
                        {PROJECT_TYPES.map((type) => (
                          <option
                            key={type}
                            value={type}
                            className="bg-[#0d1623] text-white"
                          >
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Conditional "Other" Project Type Input */}
                  {formData.projectType === "Other" && (
                    <div>
                      <label htmlFor="projectTypeOther" className={labelClass}>
                        Please specify Project Type *
                      </label>
                      <input
                        id="projectTypeOther"
                        name="projectTypeOther"
                        type="text"
                        required
                        value={formData.projectTypeOther}
                        onChange={handleChange}
                        placeholder="Enter your project type"
                        className={inputClass}
                      />
                    </div>
                  )}

                  {/* Project Location & Duration */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="projectLocation" className={labelClass}>
                        Project Location *
                      </label>
                      <input
                        id="projectLocation"
                        name="projectLocation"
                        type="text"
                        required
                        value={formData.projectLocation}
                        onChange={handleChange}
                        placeholder="City, State, Country"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="projectDuration" className={labelClass}>
                        Project Duration (months) *
                      </label>
                      <input
                        id="projectDuration"
                        name="projectDuration"
                        type="number"
                        min={1}
                        required
                        value={formData.projectDuration}
                        onChange={handleChange}
                        placeholder="e.g., 18"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* BIM / 3D Modeling Radio */}
                  <div>
                    <span className={labelClass}>
                      Do you use BIM / Revit or any 3D modeling software? *
                    </span>
                    <div className="flex items-center gap-6 mt-2">
                      {(["Yes", "No"] as const).map((option) => (
                        <label
                          key={option}
                          className="flex items-center gap-2.5 text-sm text-gray-200 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="usesBim"
                            value={option}
                            required
                            checked={formData.usesBim === option}
                            onChange={handleChange}
                            className="h-4 w-4 accent-lime-400 cursor-pointer"
                          />
                          {option}
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-8 py-3 text-sm font-semibold bg-lime-400 text-black rounded-lg hover:bg-lime-300 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {isSubmitting ? "Submitting..." : "Schedule Demo"}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
