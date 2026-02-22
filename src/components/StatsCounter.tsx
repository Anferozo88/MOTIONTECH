"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface StatItem {
    label: string;
    value: number;
    suffix: string;
    icon: string;
}

const stats: StatItem[] = [
    { label: "Vehículos Atendidos", value: 5200, suffix: "+", icon: "🚗" },
    { label: "Años de Experiencia", value: 12, suffix: "+", icon: "📅" },
    { label: "Clientes Satisfechos", value: 3800, suffix: "+", icon: "⭐" },
    { label: "Piezas Distribuidas", value: 15000, suffix: "+", icon: "⚙️" },
];

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
    const [count, setCount] = useState(0);
    const [started, setStarted] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started) {
                    setStarted(true);
                }
            },
            { threshold: 0.5 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [started]);

    useEffect(() => {
        if (!started) return;
        const duration = 2000;
        const steps = 60;
        const increment = value / steps;
        let current = 0;
        const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
                setCount(value);
                clearInterval(timer);
            } else {
                setCount(Math.floor(current));
            }
        }, duration / steps);
        return () => clearInterval(timer);
    }, [started, value]);

    return (
        <div ref={ref} className="font-heading font-bold text-4xl md:text-5xl text-white">
            {count.toLocaleString("es-CO")}
            <span className="text-[#4A7FA3]">{suffix}</span>
        </div>
    );
}

export default function StatsCounter() {
    return (
        <section className="relative py-20 md:py-28 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d1117] via-[#0a1628] to-[#0d1117]" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.12 }}
                            className="text-center"
                        >
                            <div className="glass-card p-6 md:p-8 mb-0">
                                <div className="text-3xl md:text-4xl mb-4">{stat.icon}</div>
                                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                                <p className="text-white/40 text-sm mt-3 font-medium uppercase tracking-wide">
                                    {stat.label}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
