"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
    { href: "#inicio", label: "Inicio" },
    { href: "#servicios", label: "Servicios" },
    { href: "#marcas", label: "Marcas" },
    { href: "#nosotros", label: "Nosotros" },
    { href: "#testimonios", label: "Testimonios" },
    { href: "#noticias", label: "Noticias" },
    { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? "bg-black/80 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-primary/5"
                    : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="#inicio" className="flex items-center gap-3 group">
                        <Image
                            src="/MOTIONTECH-logo.png"
                            alt="MOTIONTECH Business Group"
                            width={48}
                            height={48}
                            className="transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="hidden sm:block">
                            <span className="text-white font-heading font-bold text-lg tracking-wide">
                                MOTION
                            </span>
                            <span className="text-[#30587F] font-heading font-bold text-lg tracking-wide">
                                TECH
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="animated-underline text-white/80 hover:text-white text-sm font-medium px-4 py-2 transition-colors duration-300"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="hidden lg:flex items-center gap-3">
                        <Link href="#contacto" className="btn-outline text-sm !py-2.5 !px-5">
                            Cotizar
                        </Link>
                        <Link href="#contacto" className="btn-primary text-sm !py-2.5 !px-5">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                />
                            </svg>
                            Agendar Cita
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden text-white p-2 relative z-50"
                        aria-label="Abrir menú de navegación"
                    >
                        <div className="w-6 h-5 flex flex-col justify-between">
                            <span
                                className={`block h-0.5 bg-white transition-all duration-300 ${isOpen ? "rotate-45 translate-y-[9px]" : ""
                                    }`}
                            />
                            <span
                                className={`block h-0.5 bg-white transition-all duration-300 ${isOpen ? "opacity-0" : ""
                                    }`}
                            />
                            <span
                                className={`block h-0.5 bg-white transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-[9px]" : ""
                                    }`}
                            />
                        </div>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="fixed inset-0 bg-black/95 backdrop-blur-2xl lg:hidden z-40"
                    >
                        <div className="flex flex-col items-center justify-center h-full gap-6">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.08 }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className="text-white text-2xl font-heading font-semibold hover:text-[#30587F] transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                                className="flex flex-col gap-3 mt-6 w-64"
                            >
                                <Link href="#contacto" onClick={() => setIsOpen(false)} className="btn-primary text-center justify-center">
                                    Agendar Cita
                                </Link>
                                <Link href="#contacto" onClick={() => setIsOpen(false)} className="btn-outline text-center justify-center">
                                    Cotizar Ahora
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
