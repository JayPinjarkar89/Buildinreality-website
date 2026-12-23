"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiLayers,
  FiShield,
  FiZap,
} from "react-icons/fi";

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

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#0b1420] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 hover:border-white/20 focus:border-lime-300/70 focus:ring-4 focus:ring-lime-300/10 disabled:cursor-not-allowed disabled:opacity-60";

const labelClass =
  "mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300";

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

    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    setError(null);

    if (!formData.usesBim) {
      setError(
        "Please let us know whether your team uses BIM, Revit or 3D modelling software."
      );
      return;
    }

    if (
      formData.projectType === "Other" &&
      !formData.projectTypeOther.trim()
    ) {
      setError("Please specify your project type.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload: ScheduleDemoFormData = {
        ...formData,
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        organizationName: formData.organizationName.trim(),
        designation: formData.designation.trim(),
        email: formData.email.trim(),
        contactNumber: formData.contactNumber.trim(),
        organizationType: formData.organizationType.trim(),
        projectLocation: formData.projectLocation.trim(),
        projectDuration: formData.projectDuration.trim(),
        projectType:
          formData.projectType === "Other"
            ? formData.projectTypeOther.trim()
            : formData.projectType,
      };

      const response = await fetch("/api/schedule-demo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.error ||
          result?.message ||
          "We couldn't submit your request. Please try again."
        );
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

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070d14] pb-16 pt-28 text-white sm:pb-24">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-lime-400/[0.07] blur-[120px]" />
        <div className="absolute -right-40 top-[28rem] h-[30rem] w-[30rem] rounded-full bg-cyan-400/[0.05] blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group mb-9 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-lime-300"
        >
          <FiArrowLeft className="transition-transform group-hover:-translate-x-1" />
          Back to home
        </Link>

        <header className="mb-10 max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/[0.07] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.17em] text-lime-300">
            <span className="h-1.5 w-1.5 rounded-full bg-lime-300 shadow-[0_0_12px_rgba(190,242,100,0.9)]" />
            14 DAYS FREE · NO OBLIGATION
          </div>

          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Experience smarter project execution.
            <span className="block text-lime-300">Start your 14-day free trial.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            Explore how SiteLens and FieldSync connect your BIM models with
            on-site reality. Share a few project details and our team will help
            you get started with a personalised 14-day free trial.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-slate-400">
            <span className="inline-flex items-center gap-2">
              <FiClock className="text-lime-300" />
              Personalised walkthrough
            </span>
            <span className="inline-flex items-center gap-2">
              <FiShield className="text-lime-300" />
              Your details stay private
            </span>
            <span className="inline-flex items-center gap-2">
              <FiZap className="text-lime-300" />
              No-obligation consultation
            </span>
          </div>
        </header>

        <div className="grid min-w-0 grid-cols-1 items-start gap-6 sm:gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-8">
          {/* Visual / value proposition */}
          <aside className="space-y-5 lg:sticky lg:top-28">
            <div className="group relative isolate overflow-hidden rounded-3xl border border-white/10 bg-[#101b28] shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
              <div className="relative aspect-[16/10] w-full sm:aspect-[16/9] lg:aspect-[4/4.5]">
                <Image
                  src="/images/schedule-demo-ar.png"
                  alt="Engineer reviewing infrastructure using an augmented reality and BIM visualisation"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.025]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07101a] via-[#07101a]/25 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#07101a]/25 to-transparent" />

                <div className="absolute left-5 top-5 rounded-xl bg-white px-3 py-2 shadow-lg sm:left-6 sm:top-6">
                  <Image
                    src="/logos/logo final.png"
                    alt="BuildInReality"
                    width={150}
                    height={42}
                    className="h-7 w-auto object-contain sm:h-8"
                  />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
                  <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-lime-300/30 bg-black/30 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-lime-200 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />
                    AR + BIM technology
                  </span>
                  <h2 className="max-w-md text-2xl font-semibold leading-tight text-white sm:text-3xl">
                    Bring the digital model closer to the real world.
                  </h2>
                  <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
                    Make project information easier to understand, coordinate
                    and act on across your site teams.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <div className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
                <div className="rounded-xl bg-lime-300/10 p-2.5 text-lime-300">
                  <FiLayers size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Model-to-site visibility
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Connect BIM information with real project conditions.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
                <div className="rounded-xl bg-lime-300/10 p-2.5 text-lime-300">
                  <FiCheckCircle size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Clearer coordination
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Help teams identify and communicate project issues.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
                <div className="rounded-xl bg-lime-300/10 p-2.5 text-lime-300">
                  <FiZap size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    A walkthrough for your needs
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Explore workflows relevant to your project and team.
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Form */}
          <section
            aria-labelledby="demo-form-heading"
            className="min-w-0 rounded-2xl border border-white/10 bg-[#0c1521]/95 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:rounded-3xl sm:p-6 md:p-8 lg:p-9"
          >
            {isSubmitted ? (
              <div className="flex min-h-[560px] flex-col items-center justify-center px-4 py-12 text-center">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-lime-300/20 bg-lime-300/10 text-lime-300 shadow-[0_0_50px_rgba(190,242,100,0.12)]">
                  <FiCheckCircle size={38} />
                </div>
                <span className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-lime-300">
                  Your free-trial request is received
                </span>
                <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Your 14-day journey starts here.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
                  Your 14-day free-trial request has been submitted
                  successfully. Our team will contact you to help with the
                  next steps and trial activation.
                </p>
                <Link
                  href="/"
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-lime-300 px-6 py-3 text-sm font-bold text-[#10170b] transition hover:-translate-y-0.5 hover:bg-lime-200 focus:outline-none focus:ring-4 focus:ring-lime-300/20"
                >
                  Back to home <FiArrowRight />
                </Link>
              </div>
            ) : (
              <>
                <div className="mb-8 border-b border-white/[0.08] pb-7">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-lime-300">
                      14-day free trial
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-medium text-slate-400">
                      Takes about 2 minutes
                    </span>
                  </div>
                  <h2
                    id="demo-form-heading"
                    className="text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                  >
                    Let’s get your free trial started
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Share a few details so we can tailor your trial experience
                    to your team and project.
                  </p>
                  <p className="mt-4 text-xs text-slate-500">
                    Fields marked <span className="text-lime-300">*</span> are
                    required.
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="mb-6 flex gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.07] px-4 py-3 text-sm text-red-300"
                  >
                    <span className="mt-0.5 shrink-0">!</span>
                    <p>{error}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Contact information */}
                  <fieldset className="space-y-4">
                    <legend className="mb-4 flex items-center gap-3 text-sm font-semibold text-white">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-lime-300/10 text-xs font-bold text-lime-300">
                        01
                      </span>
                      Your details
                    </legend>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="firstName" className={labelClass}>
                          First name <span className="text-lime-300">*</span>
                        </label>
                        <input
                          id="firstName"
                          name="firstName"
                          type="text"
                          autoComplete="given-name"
                          required
                          maxLength={80}
                          value={formData.firstName}
                          onChange={handleChange}
                          placeholder="e.g. Alex"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="lastName" className={labelClass}>
                          Last name <span className="text-lime-300">*</span>
                        </label>
                        <input
                          id="lastName"
                          name="lastName"
                          type="text"
                          autoComplete="family-name"
                          required
                          maxLength={80}
                          value={formData.lastName}
                          onChange={handleChange}
                          placeholder="e.g. Morgan"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="email" className={labelClass}>
                          Work email <span className="text-lime-300">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          maxLength={254}
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@company.com"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="contactNumber" className={labelClass}>
                          Phone number
                        </label>
                        <input
                          id="contactNumber"
                          name="contactNumber"
                          type="tel"
                          autoComplete="tel"
                          maxLength={30}
                          value={formData.contactNumber}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </fieldset>

                  <div className="h-px bg-white/[0.07]" />

                  {/* Organization information */}
                  <fieldset className="space-y-4">
                    <legend className="mb-4 flex items-center gap-3 text-sm font-semibold text-white">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-lime-300/10 text-xs font-bold text-lime-300">
                        02
                      </span>
                      About your organisation
                    </legend>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="organizationName"
                          className={labelClass}
                        >
                          Organisation name{" "}
                          <span className="text-lime-300">*</span>
                        </label>
                        <input
                          id="organizationName"
                          name="organizationName"
                          type="text"
                          autoComplete="organization"
                          required
                          maxLength={150}
                          value={formData.organizationName}
                          onChange={handleChange}
                          placeholder="Company or firm name"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="designation" className={labelClass}>
                          Your designation{" "}
                          <span className="text-lime-300">*</span>
                        </label>
                        <input
                          id="designation"
                          name="designation"
                          type="text"
                          required
                          maxLength={100}
                          value={formData.designation}
                          onChange={handleChange}
                          placeholder="e.g. Project Manager"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="organizationType" className={labelClass}>
                        Organisation type{" "}
                        <span className="text-lime-300">*</span>
                      </label>
                      <input
                        id="organizationType"
                        name="organizationType"
                        type="text"
                        required
                        maxLength={120}
                        value={formData.organizationType}
                        onChange={handleChange}
                        placeholder="e.g. Developer, contractor, consultant"
                        className={inputClass}
                      />
                    </div>
                  </fieldset>

                  <div className="h-px bg-white/[0.07]" />

                  {/* Project information */}
                  <fieldset className="space-y-4">
                    <legend className="mb-4 flex items-center gap-3 text-sm font-semibold text-white">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-lime-300/10 text-xs font-bold text-lime-300">
                        03
                      </span>
                      Your project
                    </legend>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="projectType" className={labelClass}>
                          Project type <span className="text-lime-300">*</span>
                        </label>
                        <select
                          id="projectType"
                          name="projectType"
                          required
                          value={formData.projectType}
                          onChange={handleChange}
                          className={`${inputClass} appearance-none`}
                        >
                          <option value="" disabled className="bg-[#0b1420]">
                            Select project type
                          </option>
                          {PROJECT_TYPES.map((type) => (
                            <option
                              key={type}
                              value={type}
                              className="bg-[#0b1420] text-white"
                            >
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="projectDuration"
                          className={labelClass}
                        >
                          Project duration (months){" "}
                          <span className="text-lime-300">*</span>
                        </label>
                        <input
                          id="projectDuration"
                          name="projectDuration"
                          type="number"
                          min={1}
                          max={600}
                          required
                          value={formData.projectDuration}
                          onChange={handleChange}
                          placeholder="e.g. 18"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    {formData.projectType === "Other" && (
                      <div>
                        <label
                          htmlFor="projectTypeOther"
                          className={labelClass}
                        >
                          Please specify project type{" "}
                          <span className="text-lime-300">*</span>
                        </label>
                        <input
                          id="projectTypeOther"
                          name="projectTypeOther"
                          type="text"
                          required
                          maxLength={120}
                          value={formData.projectTypeOther}
                          onChange={handleChange}
                          placeholder="Enter your project type"
                          className={inputClass}
                        />
                      </div>
                    )}

                    <div>
                      <label htmlFor="projectLocation" className={labelClass}>
                        Project location{" "}
                        <span className="text-lime-300">*</span>
                      </label>
                      <input
                        id="projectLocation"
                        name="projectLocation"
                        type="text"
                        required
                        maxLength={150}
                        value={formData.projectLocation}
                        onChange={handleChange}
                        placeholder="City, state or country"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <span className={labelClass}>
                        Does your team use BIM, Revit or 3D modelling software?{" "}
                        <span className="text-lime-300">*</span>
                      </span>
                      <div className="grid grid-cols-2 gap-3">
                        {(["Yes", "No"] as const).map((option) => {
                          const selected = formData.usesBim === option;

                          return (
                            <label
                              key={option}
                              className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-sm transition ${selected
                                  ? "border-lime-300/60 bg-lime-300/[0.08] text-white ring-2 ring-lime-300/10"
                                  : "border-white/10 bg-[#0b1420] text-slate-300 hover:border-white/20"
                                }`}
                            >
                              <input
                                type="radio"
                                name="usesBim"
                                value={option}
                                required
                                checked={selected}
                                onChange={handleChange}
                                className="h-4 w-4 accent-lime-300"
                              />
                              <span className="font-medium">{option}</span>
                              {selected && (
                                <FiCheckCircle className="ml-auto text-lime-300" />
                              )}
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </fieldset>

                  <div className="border-t border-white/[0.08] pt-6">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group flex w-full items-center justify-center gap-3 rounded-xl bg-lime-300 px-6 py-4 text-sm font-bold text-[#10170b] shadow-[0_8px_30px_rgba(190,242,100,0.12)] transition duration-200 hover:-translate-y-0.5 hover:bg-lime-200 hover:shadow-[0_12px_36px_rgba(190,242,100,0.2)] focus:outline-none focus:ring-4 focus:ring-lime-300/20 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#10170b]/30 border-t-[#10170b]" />
                          Sending your request...
                        </>
                      ) : (
                        <>
                          Start my 14-day free trial
                          <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </button>

                    <p className="mt-4 text-center text-[11px] leading-5 text-slate-500">
                      By submitting this form, you agree to be contacted by our
                      team about your 14-day free-trial request.
                    </p>
                  </div>
                </form>
              </>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
