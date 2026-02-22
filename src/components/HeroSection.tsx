"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
    return (
        <section
            id="inicio"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Animated Background */}
            <div className="absolute inset-0">
                {/* Dark gradient base */}
                <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0a0f1a] to-[#0d1a2d]" />

                {/* Animated orbs */}
                <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-[#30587F]/20 rounded-full blur-[120px] animate-float" />
                <div className="absolute bottom-1/4 left-1/6 w-[400px] h-[400px] bg-[#1E3D57]/15 rounded-full blur-[100px] animate-float" style={{ animationDelay: "3s" }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#30587F]/5 rounded-full blur-[150px]" />

                {/* Grid overlay */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(rgba(48,88,127,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(48,88,127,0.5) 1px, transparent 1px)`,
                        backgroundSize: "60px 60px",
                    }}
                />

                {/* Top gradient fade */}
                <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/50 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-32 md:py-40">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    {/* Text Side */}
                    <div className="flex-1 text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="inline-block px-4 py-2 rounded-full bg-[#30587F]/15 border border-[#30587F]/30 text-[#4A7FA3] text-sm font-medium mb-6">
                                🏆 #1 en Colombia — Vehículos Premium
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.15 }}
                            className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6"
                        >
                            <span className="text-gradient">Diagnosticamos,</span>
                            <br />
                            <span className="text-white">Codificamos y{" "}</span>
                            <br />
                            <span className="text-gradient">Cotizamos</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="text-white/60 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
                        >
                            Especialistas en diagnóstico avanzado, codificación de módulos y distribución de
                            componentes de alta precisión para{" "}
                            <span className="text-[#4A7FA3] font-medium">Mercedes-Benz</span>,{" "}
                            <span className="text-[#4A7FA3] font-medium">BMW</span> y{" "}
                            <span className="text-[#4A7FA3] font-medium">Audi</span>.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.45 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                        >
                            <Link href="#contacto" className="btn-primary text-base !py-4 !px-8 justify-center">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                Agendar Cita
                            </Link>
                            <Link href="#servicios" className="btn-outline text-base !py-4 !px-8 justify-center">
                                Ver Servicios
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </motion.div>
                    </div>

                    {/* Visual Side — High Quality Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 20 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="flex-1 hidden md:flex justify-center lg:justify-end items-center relative w-full mt-10 lg:mt-0"
                    >
                        <div className="relative w-full max-w-[600px] xl:max-w-[750px] aspect-[4/3] flex items-center justify-center p-6 lg:p-8">
                            {/* Glowing rings */}
                            <div className="absolute inset-0 rounded-[2.5rem] border border-[#30587F]/20 animate-pulse" />
                            <div className="absolute inset-4 lg:inset-6 rounded-[2.2rem] border border-[#30587F]/15 animate-pulse" style={{ animationDelay: "1s" }} />

                            {/* Image container */}
                            <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-[#30587F]/40 glow-primary z-10">
                                <Image
                                    src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=2069&auto=format&fit=crop"
                                    alt="MOTIONTECH Premium Diagnosis"
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-1000"
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-tr from-[#0a1628]/60 via-transparent to-transparent mix-blend-multiply" />
                            </div>

                            {/* Floating badges */}
                            <motion.div
                                animate={{ y: [-8, 8, -8] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-12 -left-8 lg:-left-12 glass-card px-5 py-3 rounded-xl z-20 shadow-xl border border-[#30587F]/30"
                            >
                                <span className="text-sm font-heading font-semibold text-white">Mercedes-Benz</span>
                            </motion.div>
                            <motion.div
                                animate={{ y: [8, -8, 8] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute bottom-16 -left-4 lg:-left-6 glass-card px-5 py-3 rounded-xl z-20 shadow-xl border border-[#30587F]/30"
                            >
                                <span className="text-sm font-heading font-semibold text-white">BMW</span>
                            </motion.div>
                            <motion.div
                                animate={{ y: [-5, 10, -5] }}
                                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute bottom-8 right-8 glass-card px-5 py-3 rounded-xl z-20 shadow-xl border border-[#30587F]/30"
                            >
                                <span className="text-sm font-heading font-semibold text-white">Audi</span>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050810] to-transparent" />
        </section>
    );
}
