"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const services = [
    {
        title: "Diagnóstico Avanzado",
        desc: "Análisis completo con equipos de última generación: STAR Diagnosis, ISTA, VCDS. Identificamos cada falla con precisión milimétrica.",
        price: "Desde $150.000 COP",
        icon: "🔍",
        features: ["Escaneo completo de módulos", "Lectura de códigos de falla", "Informe técnico detallado"],
        image: "https://images.unsplash.com/photo-1632823465306-cdbb2352b21c?auto=format&fit=crop&q=80"
    },
    {
        title: "Codificación de Módulos",
        desc: "Programación y codificación de módulos ECU, TCU, BCM con licencias y software oficial de cada marca.",
        price: "Desde $250.000 COP",
        icon: "💻",
        features: ["Codificación SCN/FDL", "Activación de funciones", "Actualización de firmware"],
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80"
    },
    {
        title: "Venta de Componentes",
        desc: "Repuestos originales y de alta especificación para Mercedes-Benz, BMW, Audi y otras marcas premium europeas.",
        price: "Consultar catálogo",
        icon: "⚙️",
        features: ["Piezas 100% originales", "Garantía verificable", "Envío a toda Colombia"],
        image: "https://images.unsplash.com/photo-1486262715619-67b85e0bc0aa?auto=format&fit=crop&q=80"
    },
    {
        title: "Mantenimiento Preventivo",
        desc: "Servicio integral de mantenimiento para preservar el rendimiento y valor de su vehículo premium.",
        price: "Desde $350.000 COP",
        icon: "🛠️",
        features: ["Cambio de aceite sintético", "Revisión de frenos", "Diagnóstico preventivo"],
        image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80"
    },
    {
        title: "Cotización Transparente",
        desc: "Proceso de cotización en 5 pasos con precios claros, sin costos ocultos. Respuesta en máximo 2 horas hábiles.",
        price: "Gratuito",
        icon: "📋",
        features: ["Respuesta en 2 horas", "Sin compromiso", "Desglose detallado"],
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80"
    },
];

export default function ServicesSection() {
    return (
        <section id="servicios" className="relative py-24 md:py-32 section-dark overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#30587F]/30 to-transparent" />

            {/* Background orb */}
            <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#30587F]/5 rounded-full blur-[150px]" />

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
                        Nuestros Servicios
                    </span>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4">
                        Servicios{" "}
                        <span className="text-gradient">Premium</span>
                    </h2>
                    <p className="text-white/50 text-lg max-w-2xl mx-auto">
                        Soluciones integrales para el cuidado y rendimiento de su vehículo de alta gama
                    </p>
                </motion.div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`glass-card group flex flex-col overflow-hidden ${index === 4 ? "lg:col-span-1 md:col-span-2 lg:col-start-2" : ""
                                }`}
                        >
                            {/* Image Header */}
                            <div className="h-40 relative w-full overflow-hidden mb-6">
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/40 to-transparent" />

                                <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-xl shadow-lg">
                                    {service.icon}
                                </div>
                                <span className="absolute bottom-4 right-4 text-xs font-medium text-white bg-[#30587F]/90 backdrop-blur-md px-3 py-1.5 rounded-lg shadow-lg">
                                    {service.price}
                                </span>
                            </div>

                            <div className="p-6 pt-0 flex flex-col flex-1">
                                {/* Title & Desc */}
                                <h3 className="font-heading font-semibold text-xl text-white mb-3 group-hover:text-[#4A7FA3] transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-white/50 text-sm leading-relaxed mb-5 flex-1">
                                    {service.desc}
                                </p>

                                {/* Features */}
                                <ul className="space-y-2.5 mb-6">
                                    {service.features.map((feat) => (
                                        <li key={feat} className="flex items-center gap-2.5 text-white/60 text-sm">
                                            <svg className="w-4 h-4 text-[#2E7D52] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                            </svg>
                                            {feat}
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA */}
                                <Link
                                    href="#contacto"
                                    className="w-full text-center py-3 rounded-xl border border-[#30587F]/30 text-[#4A7FA3] text-sm font-medium hover:bg-[#30587F]/15 hover:border-[#30587F]/50 transition-all duration-300"
                                >
                                    Solicitar Servicio
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
