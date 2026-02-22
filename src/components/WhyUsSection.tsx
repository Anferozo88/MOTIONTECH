"use client";

import { motion } from "framer-motion";

const advantages = [
    {
        title: "Equipos de Diagnóstico de Última Generación",
        desc: "Herramientas profesionales STAR, ISTA y VCDS originales para cada marca.",
        icon: "🔧",
    },
    {
        title: "Técnicos Certificados",
        desc: "Personal con formación directa en protocolos de fábrica europeos.",
        icon: "🎓",
    },
    {
        title: "Repuestos 100% Originales",
        desc: "Solo componentes genuinos con trazabilidad y garantía verificable.",
        icon: "✅",
    },
    {
        title: "Codificación Especializada",
        desc: "Programación de módulos ECU, TCU, BCM con licencias oficiales.",
        icon: "💻",
    },
    {
        title: "Precios Transparentes",
        desc: "Cotización detallada sin costos ocultos ni sorpresas.",
        icon: "💰",
    },
    {
        title: "Garantía Escrita",
        desc: "Respaldo total en todos los trabajos realizados y repuestos vendidos.",
        icon: "🛡️",
    },
    {
        title: "Atención Personalizada",
        desc: "Asesores dedicados que acompañan cada proceso de principio a fin.",
        icon: "🤝",
    },
    {
        title: "Tiempos de Entrega Ágiles",
        desc: "Logística optimizada para entrega rápida de componentes en Colombia.",
        icon: "⚡",
    },
    {
        title: "Base de Datos Técnica",
        desc: "Información de compatibilidad para miles de modelos y referencias.",
        icon: "📊",
    },
    {
        title: "Ubicación Estratégica",
        desc: "Taller céntrico en Medellín con fácil acceso y parqueadero.",
        icon: "📍",
    },
];

export default function WhyUsSection() {
    return (
        <section id="nosotros" className="relative py-24 md:py-32 section-darker overflow-hidden">
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#30587F]/20 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-1.5 rounded-full bg-[#30587F]/10 border border-[#30587F]/20 text-[#4A7FA3] text-xs font-medium uppercase tracking-widest mb-4">
                        Ventajas competitivas
                    </span>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4">
                        ¿Por qué somos los{" "}
                        <span className="text-gradient">mejores de Colombia</span>?
                    </h2>
                    <p className="text-white/50 text-lg max-w-2xl mx-auto">
                        10 razones por las cuales miles de propietarios de vehículos premium confían en MOTIONTECH
                    </p>
                </motion.div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
                    {advantages.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-30px" }}
                            transition={{ duration: 0.4, delay: index * 0.06 }}
                            className="glass-card p-6 group cursor-default"
                        >
                            <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                                {item.icon}
                            </div>
                            <h3 className="font-heading font-semibold text-sm text-white mb-2 group-hover:text-[#4A7FA3] transition-colors leading-snug">
                                {item.title}
                            </h3>
                            <p className="text-white/40 text-xs leading-relaxed">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
