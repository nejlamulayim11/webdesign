"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { fadeIn } from "@/lib/motion";
import { Mail, MapPin, Phone, Send, Linkedin, Github } from "lucide-react";

export default function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Fake submit
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitted(true);
            setTimeout(() => setSubmitted(false), 3000);
        }, 1500);
    };

    return (
        <section id="contact" className="py-24 px-6 bg-card/50">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    variants={fadeIn("up", 0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="flex flex-col items-center text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">İletişim</h2>
                    <div className="w-16 h-1 bg-primary rounded-full mb-6" />
                    <p className="text-foreground/50 max-w-md">
                        Bir projeniz mi var? Birlikte çalışmak için mesaj atabilirsiniz.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <motion.div
                        variants={fadeIn("right", 0.3)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="flex flex-col gap-8"
                    >
                        <h3 className="text-2xl font-bold mb-4">Bana Ulaşın</h3>

                        <div className="flex items-center gap-6 p-6 rounded-2xl bg-accent/20 border border-accent/10 hover:border-primary/30 transition-all">
                            <div className="p-4 rounded-xl bg-primary/10 text-primary">
                                <Mail size={24} />
                            </div>
                            <div className="overflow-hidden">
                                <p className="text-sm text-foreground/50">E-posta</p>
                                <p className="font-bold truncate">ntysoftware@gmail.com</p>
                            </div>
                        </div>


                        <div className="flex flex-wrap gap-4 mt-4">
                            <a
                                href="https://linkedin.com/in/nejla-mulayim"
                                target="_blank"
                                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-accent/50 hover:bg-primary/20 hover:text-primary transition-all font-bold"
                            >
                                <Linkedin size={20} /> LinkedIn
                            </a>
                            <a
                                href="https://github.com/nejlamulayim11"
                                target="_blank"
                                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-accent/50 hover:bg-primary/20 hover:text-primary transition-all font-bold"
                            >
                                <Github size={20} /> GitHub
                            </a>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        variants={fadeIn("left", 0.3)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="p-8 rounded-3xl bg-card border border-accent/30 shadow-xl"
                    >
                        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="name" className="text-sm font-medium text-foreground/70">İsim</label>
                                    <input
                                        id="name"
                                        type="text"
                                        required
                                        className="p-4 rounded-xl bg-accent/20 border border-accent/10 focus:border-primary/50 outline-none transition-all"
                                        placeholder="Adınız Soyadınız"
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="email" className="text-sm font-medium text-foreground/70">E-posta</label>
                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        className="p-4 rounded-xl bg-accent/20 border border-accent/10 focus:border-primary/50 outline-none transition-all"
                                        placeholder="email@example.com"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="message" className="text-sm font-medium text-foreground/70">Mesaj</label>
                                <textarea
                                    id="message"
                                    required
                                    rows={5}
                                    className="p-4 rounded-xl bg-accent/20 border border-accent/10 focus:border-primary/50 outline-none transition-all resize-none"
                                    placeholder="Mesajınız..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`flex items-center justify-center gap-3 py-4 rounded-xl bg-primary text-white font-bold transition-all hover:opacity-90 active:scale-95 ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                                    }`}
                            >
                                {isSubmitting ? "Gönderiliyor..." : submitted ? "Gönderildi!" : (
                                    <>Gönder <Send size={18} /></>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
