"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import { fadeIn } from "@/lib/motion";

export default function Hero() {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-24 px-6 overflow-hidden relative">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

                <motion.div
                    variants={fadeIn("right", 0.4)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="flex flex-col items-start text-left gap-8"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold tracking-[0.3em] uppercase border border-primary/20 backdrop-blur-md">
                        Mühendislik & Tasarım
                    </div>

                    <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-tight text-white">
                        Nejla <br />
                        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Mulayim</span>
                    </h1>

                    <p className="text-lg md:text-xl text-foreground/50 max-w-xl leading-relaxed">
                        Yazılım geliştirme ve veri yönetimi süreçlerinde modern çözümler üreten, detay odaklı Yazılım Mühendisliği adayı.
                    </p>

                    <div className="flex flex-wrap items-center gap-6 pt-4">
                        <a
                            href="#projects"
                            className="px-10 py-4 rounded-full bg-primary text-white font-bold hover:opacity-90 transition-all hover:scale-105 shadow-xl shadow-primary/25 text-sm"
                        >
                            Projelerim
                        </a>
                        <div className="flex gap-4">
                            <a
                                href="https://github.com/nejlamulayim11"
                                target="_blank"
                                className="p-4 rounded-full bg-white/5 border border-white/10 text-white hover:bg-primary/20 transition-all"
                                title="GitHub"
                            >
                                <Github size={24} />
                            </a>
                            <a
                                href="https://linkedin.com/in/nejla-mulayim"
                                target="_blank"
                                className="p-4 rounded-full bg-white/5 border border-white/10 text-white hover:bg-primary/20 transition-all"
                                title="LinkedIn"
                            >
                                <Linkedin size={24} />
                            </a>
                        </div>
                    </div>
                </motion.div>

                {/* Visual Orb Asset - Perfectly Clipped */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="relative flex justify-center items-center h-full"
                >
                    <div className="absolute w-[100%] h-[100%] bg-primary/30 blur-[120px] rounded-full animate-pulse" />
                    <motion.div
                        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                        className="relative z-10 w-full max-w-[450px] aspect-square rounded-full flex items-center justify-center overflow-hidden"
                        style={{
                            maskImage: 'radial-gradient(circle, black 50%, transparent 70%)',
                            WebkitMaskImage: 'radial-gradient(circle, black 50%, transparent 70%)',
                        }}
                    >
                        <img
                            src="/hero-orb.png"
                            alt="Celestial Orb"
                            className="w-full h-full object-cover mix-blend-lighten"
                        />
                    </motion.div>
                </motion.div>
            </div>

            {/* Background Atmosphere */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(var(--primary),0.05)_0%,transparent_70%)] pointer-events-none" />
        </section>
    );
}
