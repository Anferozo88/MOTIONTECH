"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const articles = [
    {
        category: "Lanzamientos",
        title: "Mercedes-Benz AMG GT 2026: Motor V8 Biturbo Redefinido",
        excerpt:
            "La nueva generación del AMG GT llega con 585 CV y un sistema de tracción total 4MATIC+ de última generación. Descubre todas las novedades.",
        date: "15 Feb 2026",
        readTime: "5 min",
        brand: "Mercedes-Benz",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80"
    },
    {
        category: "Tecnología",
        title: "BMW iDrive 9.0: La Revolución de la Interfaz Automotriz",
        excerpt:
            "El nuevo sistema de infoentretenimiento de BMW integra IA generativa y pantalla panorámica OLED. Analizamos todas sus funcionalidades.",
        date: "10 Feb 2026",
        readTime: "7 min",
        brand: "BMW",
        image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80"
    },
    {
        category: "Mantenimiento Premium",
        title: "Guía Completa: Codificación de Módulos en Audi Q8",
        excerpt:
            "Todo lo que necesitas saber sobre la codificación de módulos electrónicos en la Audi Q8. Funciones ocultas y personalización avanzada.",
        date: "5 Feb 2026",
        readTime: "8 min",
        brand: "Audi",
        image: "https://images.unsplash.com/photo-1632823465306-cdbb2352b21c?auto=format&fit=crop&q=80"
    },
];

export default function NewsPreview() {
    return (
        <section id="noticias" className="relative py-24 md:py-32 section-dark overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#30587F]/30 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6"
                >
                    <div>
                        <span className="inline-block px-4 py-1.5 rounded-full bg-[#30587F]/10 border border-[#30587F]/20 text-[#4A7FA3] text-xs font-medium uppercase tracking-widest mb-4">
                            Blog Automotriz
                        </span>
                        <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-3">
                            Noticias del mundo{" "}
                            <span className="text-gradient">premium</span>
                        </h2>
                        <p className="text-white/50 text-lg max-w-xl">
                            Las últimas novedades del mundo automotriz de alta gama
                        </p>
                    </div>
                    <Link
                        href="#noticias"
                        className="btn-outline text-sm shrink-0"
                    >
                        Ver Todas
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </motion.div>

                {/* Articles Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {articles.map((article, index) => (
                        <motion.article
                            key={article.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.12 }}
                            className="glass-card group cursor-pointer overflow-hidden"
                        >
                            {/* Image placeholder — gradient with brand accent */}
                            <div className="h-48 relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                                <Image
                                    src={article.image}
                                    alt={article.title}
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                {/* Category badge */}
                                <span className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-[#30587F]/90 text-white text-xs font-medium backdrop-blur-sm shadow-lg">
                                    {article.category}
                                </span>
                                {/* Brand badge */}
                                <span className="absolute top-4 right-4 px-3 py-1 rounded-lg bg-black/60 text-white/90 text-xs font-medium backdrop-blur-sm shadow-lg">
                                    {article.brand}
                                </span>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="font-heading font-semibold text-lg text-white mb-3 line-clamp-2 group-hover:text-[#4A7FA3] transition-colors">
                                    {article.title}
                                </h3>
                                <p className="text-white/50 text-sm leading-relaxed mb-4 line-clamp-3">
                                    {article.excerpt}
                                </p>
                                <div className="flex items-center justify-between text-xs text-white/30">
                                    <span>{article.date}</span>
                                    <span className="flex items-center gap-1">
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        {article.readTime} de lectura
                                    </span>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
