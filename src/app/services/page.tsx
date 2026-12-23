"use client";

import { Toaster } from "react-hot-toast";
import { FiArrowRight } from "react-icons/fi";
import { ProjectCapabilities } from "@/components/ProjectCapabilities";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <h2 className="sr-only">Our Services</h2>
      <ProjectCapabilities />
      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="container mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center rounded-full border border-lime-400/40 bg-lime-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-lime-400 mb-6">
            Start Your 14-Day Free Trial
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Ready to Transform Your{" "}
            <span className="text-lime-400">Construction Process</span>?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 text-pretty">
            Experience the future of construction with our comprehensive AR/VR
            solutions. Get started today with a 14-day free trial and see the
            difference technology can make.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/schedule-demo"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-lime-400 text-slate-900 font-semibold hover:bg-lime-300 transition-colors cursor-pointer"
            >
              Request a Demo
              <FiArrowRight />
            </Link>
            <Toaster position="top-right" />
          </div>
        </div>
      </section>
    </div>
  );
}
