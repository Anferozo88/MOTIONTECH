"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const brands = [
    { name: "Mercedes-Benz", desc: "Diagnóstico STAR, codificación SCN y programación de módulos", image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80" },
    { name: "BMW", desc: "ISTA diagnostics, codificación E-Sys y programación FDL", image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80" },
    { name: "Audi", desc: "VAG-COM / VCDS, codificación de módulos y adaptaciones", image: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&q=80" },
    { name: "Porsche", desc: "PIWIS diagnostics y programación de sistemas avanzados", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80" },
    { name: "MINI", desc: "Diagnóstico especializado y codificación de módulos MINI", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80" },
    { name: "Lamborghini", desc: "Diagnóstico de superdeportivos y sistemas de competición", image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80" },
];

export default function BrandsSection() {
    return (
        <section id="marcas" className="relative py-24 md:py-32 section-dark overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#30587F]/30 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-1.5 rounded-full bg-[#30587F]/10 border border-[#30587F]/20 text-[#4A7FA3] text-xs font-medium uppercase tracking-widest mb-4">
                        Especialización
                    </span>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4">
                        Marcas que{" "}
                        <span className="text-gradient">Dominamos</span>
                    </h2>
                    <p className="text-white/50 text-lg max-w-2xl mx-auto">
                        Certificados y especializados en las marcas más exigentes del mundo automotriz premium
                    </p>
                </motion.div>

                {/* Brands Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {brands.map((brand, index) => (
                        <motion.div
                            key={brand.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass-card group cursor-pointer overflow-hidden p-0 flex flex-col h-full"
                        >
                            <div className="h-32 relative w-full overflow-hidden">
                                <Image
                                    src={brand.image}
                                    alt={brand.name}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 group-hover:opacity-100"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] to-transparent mix-blend-multiply" />
                            </div>

                            <div className="p-6 relative -mt-8 flex flex-col flex-1">
                                <div className="w-14 h-14 rounded-2xl bg-[#0a1628] border border-[#30587F]/30 flex items-center justify-center text-white font-heading font-bold text-xl mb-4 shadow-lg group-hover:border-[#4A7FA3] transition-colors relative z-10">
                                    {brand.name.charAt(0)}
                                </div>

                                <h3 className="font-heading font-semibold text-xl text-white mb-2 group-hover:text-[#4A7FA3] transition-colors">
                                    {brand.name}
                                </h3>
                                <p className="text-white/50 text-sm leading-relaxed flex-1">
                                    {brand.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
