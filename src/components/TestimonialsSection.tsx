"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Testimonial {
    name: string;
    vehicle: string;
    rating: number;
    text: string;
    source: string;
    date: string;
}

const testimonials: Testimonial[] = [
    {
        name: "Carlos Restrepo",
        vehicle: "Mercedes-Benz C300 2022",
        rating: 5,
        text: "Excelente servicio de diagnóstico. Identificaron el problema de mi C300 en menos de una hora. El equipo es muy profesional y los precios son justos para la calidad premium que ofrecen.",
        source: "Google",
        date: "Enero 2026",
    },
    {
        name: "María Fernanda López",
        vehicle: "BMW X5 2021",
        rating: 5,
        text: "Llevé mi X5 para codificación de módulos y quedé impresionada. Activaron funciones que ni sabía que tenía mi vehículo. Totalmente recomendados para cualquier BMW.",
        source: "Facebook",
        date: "Diciembre 2025",
    },
    {
        name: "Andrés Gutiérrez",
        vehicle: "Audi A4 2023",
        rating: 5,
        text: "Los mejores de Medellín para vehículos europeos. Consiguieron el repuesto original que necesitaba mi A4 en tiempo récord. Servicio de primera categoría.",
        source: "Google",
        date: "Noviembre 2025",
    },
    {
        name: "Valentina Ochoa",
        vehicle: "Mercedes-Benz GLE 2020",
        rating: 5,
        text: "MOTIONTECH se ha convertido en mi taller de confianza. El mantenimiento preventivo que le hacen a mi GLE es impecable. Siempre me explican todo con transparencia.",
        source: "Facebook",
        date: "Octubre 2025",
    },
    {
        name: "Santiago Mejía",
        vehicle: "Porsche Cayenne 2022",
        rating: 4,
        text: "Buscaba un taller especializado para mi Cayenne y estos muchachos saben lo que hacen. La cotización fue clara y sin sorpresas. Muy satisfecho con el resultado.",
        source: "Google",
        date: "Septiembre 2025",
    },
];

function Stars({ rating }: { rating: number }) {
    return (
        <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <svg
                    key={star}
                    className={`w-4 h-4 ${star <= rating ? "text-[#D4A843]" : "text-white/10"}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
        </div>
    );
}

export default function TestimonialsSection() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % testimonials.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    const avgRating = (
        testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length
    ).toFixed(1);

    return (
        <section id="testimonios" className="relative py-24 md:py-32 section-darker overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#30587F]/20 to-transparent" />

            {/* Background orb */}
            <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-[#30587F]/5 rounded-full blur-[150px]" />

            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-1.5 rounded-full bg-[#30587F]/10 border border-[#30587F]/20 text-[#4A7FA3] text-xs font-medium uppercase tracking-widest mb-4">
                        Testimonios
                    </span>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4">
                        Lo que dicen nuestros{" "}
                        <span className="text-gradient">clientes</span>
                    </h2>
                    <div className="flex items-center justify-center gap-3 mt-4">
                        <Stars rating={5} />
                        <span className="text-white font-heading font-bold text-2xl">{avgRating}</span>
                        <span className="text-white/40 text-sm">/ 5.0 — {testimonials.length} reseñas</span>
                    </div>
                </motion.div>

                {/* Carousel */}
                <div className="relative max-w-4xl mx-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.5 }}
                            className="glass-card p-8 md:p-12"
                        >
                            <div className="flex flex-col md:flex-row gap-8">
                                {/* Avatar */}
                                <div className="flex-shrink-0 flex flex-col items-center">
                                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#30587F] to-[#1E3D57] flex items-center justify-center text-2xl font-heading font-bold text-white mb-3">
                                        {testimonials[current].name.split(" ").map((n) => n[0]).join("")}
                                    </div>
                                    <span className="text-xs text-white/30 bg-white/5 px-2 py-1 rounded-md">
                                        {testimonials[current].source}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="flex-1">
                                    <Stars rating={testimonials[current].rating} />
                                    <p className="text-white/70 text-base md:text-lg leading-relaxed mt-4 mb-6 italic">
                                        &ldquo;{testimonials[current].text}&rdquo;
                                    </p>
                                    <div>
                                        <p className="text-white font-heading font-semibold">
                                            {testimonials[current].name}
                                        </p>
                                        <p className="text-white/40 text-sm">
                                            {testimonials[current].vehicle} — {testimonials[current].date}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation dots */}
                    <div className="flex justify-center gap-2 mt-8">
                        {testimonials.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrent(idx)}
                                aria-label={`Ver testimonio ${idx + 1}`}
                                className={`h-2 rounded-full transition-all duration-300 ${idx === current
                                        ? "w-8 bg-[#30587F]"
                                        : "w-2 bg-white/15 hover:bg-white/30"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
