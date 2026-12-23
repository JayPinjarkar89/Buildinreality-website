"use client";

import { FiArrowRight, FiMail, FiPhone } from "react-icons/fi";
import Link from "next/link";

export function CTASection() {
  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-r from-stone-950 via-accent to-stone-950"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          {/* Heading */}
          <div className="space-y-4">
            <span className="inline-flex items-center rounded-full border border-lime-400/40 bg-lime-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-lime-400">
              Start Your 14-Day Free Trial
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-50">
              Ready to Transform Your Construction Projects?
            </h2>
            <p className="text-xl text-slate-50/80 max-w-3xl mx-auto">
              Join the construction revolution with Buildinreality. Experience
              the future of project visualization and execution today with a
              14-day free trial.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/schedule-demo"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-lime-400 text-slate-900 font-semibold hover:bg-lime-300 transition-colors cursor-pointer"
            >
              Request a Demo
              <FiArrowRight />
            </Link>
            {/*
              <button className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-slate-100/20 text-slate-50 font-semibold bg-transparent hover:bg-slate-50/10 transition">
                <FiPhone />
                Start Your Project
              </button>
              */}
          </div>

          {/* Contact Info */}
          <div className="pt-8 border-t border-slate-100/20">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-slate-50/80">
              <div className="flex items-center space-x-2">
                <FiMail />
                <span>connect@buildinreality.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiPhone />
                <span>+91 9960529110</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
