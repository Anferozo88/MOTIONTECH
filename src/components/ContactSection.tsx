"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const subjects = [
    "Consulta técnica",
    "Cotización",
    "Información de repuestos",
    "Agendamiento de cita",
    "Empleo",
    "Otro",
];

export default function ContactSection() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: Integrar con backend API para envío de formulario de contacto
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
    };

    return (
        <section id="contacto" className="relative py-24 md:py-32 section-darker overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#30587F]/20 to-transparent" />

            {/* Background orbs */}
            <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-[#30587F]/5 rounded-full blur-[120px]" />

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
                        Contáctenos
                    </span>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4">
                        ¿Listo para{" "}
                        <span className="text-gradient">comenzar</span>?
                    </h2>
                    <p className="text-white/50 text-lg max-w-2xl mx-auto">
                        Escríbanos y un asesor especializado le responderá en máximo 2 horas hábiles
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6 }}
                    >
                        <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
                            {submitted && (
                                <div className="p-4 rounded-xl bg-[#2E7D52]/15 border border-[#2E7D52]/30 text-[#2E7D52] text-sm">
                                    ✅ ¡Mensaje enviado correctamente! Nos pondremos en contacto pronto.
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label htmlFor="name" className="block text-white/60 text-sm mb-2 font-medium">
                                        Nombre completo *
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/25 focus:border-[#30587F] focus:ring-1 focus:ring-[#30587F] focus:outline-none transition-all"
                                        placeholder="Ej: Juan Pérez"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-white/60 text-sm mb-2 font-medium">
                                        Correo electrónico *
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/25 focus:border-[#30587F] focus:ring-1 focus:ring-[#30587F] focus:outline-none transition-all"
                                        placeholder="juan@ejemplo.com"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label htmlFor="phone" className="block text-white/60 text-sm mb-2 font-medium">
                                        Teléfono celular *
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        required
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/25 focus:border-[#30587F] focus:ring-1 focus:ring-[#30587F] focus:outline-none transition-all"
                                        placeholder="+57 300 123 4567"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="subject" className="block text-white/60 text-sm mb-2 font-medium">
                                        Asunto *
                                    </label>
                                    <select
                                        id="subject"
                                        required
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-[#30587F] focus:ring-1 focus:ring-[#30587F] focus:outline-none transition-all appearance-none cursor-pointer"
                                    >
                                        <option value="" className="bg-[#1A1A1A]">Seleccione un asunto</option>
                                        {subjects.map((s) => (
                                            <option key={s} value={s} className="bg-[#1A1A1A]">
                                                {s}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-white/60 text-sm mb-2 font-medium">
                                    Mensaje *
                                </label>
                                <textarea
                                    id="message"
                                    required
                                    rows={4}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/25 focus:border-[#30587F] focus:ring-1 focus:ring-[#30587F] focus:outline-none transition-all resize-none"
                                    placeholder="Describa su consulta, marca, modelo y año del vehículo..."
                                />
                            </div>

                            <button type="submit" className="btn-primary w-full justify-center !py-4">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                </svg>
                                Enviar Mensaje
                            </button>

                            <p className="text-white/20 text-xs text-center">
                                Al enviar este formulario acepta nuestra política de privacidad conforme a la Ley 1581 de 2012
                            </p>
                        </form>
                    </motion.div>

                    {/* Map & Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col gap-6"
                    >
                        {/* Map */}
                        <div className="glass-card overflow-hidden flex-1 min-h-[300px]">
                            <iframe
                                title="Ubicación de MOTIONTECH Business Group"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.1!2d-75.5906!3d6.2457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTQnNDQuNSJOIDc1wrAzNScyNi4yIlc!5e0!3m2!1ses!2sco!4v1700000000000!5m2!1ses!2sco"
                                width="100%"
                                height="100%"
                                style={{ border: 0, minHeight: "300px" }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>

                        {/* Info Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="glass-card p-5 flex items-start gap-4">
                                <div className="w-11 h-11 rounded-xl bg-[#30587F]/15 border border-[#30587F]/25 flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5 text-[#4A7FA3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-white font-medium text-sm mb-1">Dirección</p>
                                    <p className="text-white/40 text-xs leading-relaxed">
                                        Carrera 65 #30A-53, Medellín, Antioquia, Colombia
                                    </p>
                                </div>
                            </div>

                            <a
                                href="tel:+573208308342"
                                className="glass-card p-5 flex items-start gap-4 hover:border-[#30587F]/50 transition-colors"
                            >
                                <div className="w-11 h-11 rounded-xl bg-[#30587F]/15 border border-[#30587F]/25 flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5 text-[#4A7FA3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-white font-medium text-sm mb-1">Teléfono</p>
                                    <p className="text-white/40 text-xs">+57 320 830 8342</p>
                                </div>
                            </a>

                            <div className="glass-card p-5 flex items-start gap-4">
                                <div className="w-11 h-11 rounded-xl bg-[#30587F]/15 border border-[#30587F]/25 flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5 text-[#4A7FA3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-white font-medium text-sm mb-1">Horario</p>
                                    <p className="text-white/40 text-xs leading-relaxed">
                                        Lun-Vie: 8:00 — 18:00
                                        <br />
                                        Sáb: 8:00 — 13:00
                                    </p>
                                </div>
                            </div>

                            <a
                                href="https://wa.me/573208308342"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="glass-card p-5 flex items-start gap-4 hover:border-[#25D366]/40 transition-colors"
                            >
                                <div className="w-11 h-11 rounded-xl bg-[#25D366]/15 border border-[#25D366]/25 flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-white font-medium text-sm mb-1">WhatsApp</p>
                                    <p className="text-white/40 text-xs">Chat directo</p>
                                </div>
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
