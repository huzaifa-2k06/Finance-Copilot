"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HeroScene } from "@/components/3d/HeroScene";
import Link from "next/link";

export function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* 3D Background */}
            <HeroScene />

            {/* Overlay Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500">
                        Future of <span className="text-primary">Digital Reality</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto">
                        HxY pioneers the next generation of 3D-AR modeling, AI agents, and immersive web experiences.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="#contact"
                            className="group bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-bold hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(0,243,255,0.3)] hover:shadow-[0_0_30px_rgba(0,243,255,0.6)] flex items-center"
                        >
                            Start Project
                            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            href="#services"
                            className="px-8 py-4 rounded-full text-lg font-bold border border-white/20 hover:bg-white/10 transition-colors backdrop-blur-sm"
                        >
                            Explore Services
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Gradient Overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background pointer-events-none" />
        </section>
    );
}
