"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "@/lib/motion";
import { GraduationCap, Languages, Award, BookOpen } from "lucide-react";

export default function About() {
    const education = [
        {
            school: "Avrupa Lefke Üniversitesi",
            degree: "Yazılım Mühendisliği Lisansı (İngilizce)",
            details: "3. Sınıf Öğrencisi - Beklenen Mezuniyet: 2027"
        },
        {
            school: "Gaziantep Kolej Vakfı Anadolu Lisesi",
            degree: "Lise Diploması",
            details: "Mezuniyet: 2021"
        },
    ];

    const languages = [
        { name: "Türkçe", level: "Anadil" },
        { name: "İngilizce", level: "B2 (İyi Seviye)" },
        { name: "Almanca", level: "A2 (Temel Seviye)" },
    ];

    return (
        <section id="about" className="py-24 px-6 bg-card/50">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    <motion.div
                        variants={fadeIn("right", 0.2)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="flex flex-col gap-6"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Hakkımda</h2>
                        <div className="w-20 h-1 bg-primary rounded-full" />

                        <p className="text-lg text-foreground/70 leading-relaxed">
                            Güçlü analitik ve problem çözme becerilerine sahip, teknoloji sektöründe kariyer hedefleyen proaktif bir
                            <strong> Yazılım Mühendisliği</strong> öğrencisiyim. Öğrenmeye açık, takım çalışmasına yatkın ve
                            sonuç odaklı yaklaşımımla, dinamik yazılım geliştirme süreçlerine değer katmayı amaçlıyorum.
                        </p>
                        <p className="text-lg text-foreground/70 leading-relaxed">
                            Yazılım geliştirme, veri yönetimi ve dijital dönüşüm süreçlerinde teknik yetkinliklerimi kullanarak yenilikçi
                            çözümler üretmeye hazırım. C, C++, HTML, CSS, JavaScript ve SQL dillerinde tecrübeliyim.
                        </p>

                        <div className="flex flex-col gap-4 mt-4">
                            <h3 className="flex items-center gap-2 text-xl font-bold text-primary">
                                <Languages size={20} /> Diller
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {languages.map((lang) => (
                                    <span key={lang.name} className="px-3 py-1 rounded-lg bg-accent/30 text-sm border border-accent/20">
                                        <strong>{lang.name}:</strong> {lang.level}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        variants={fadeIn("left", 0.3)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="flex flex-col gap-8"
                    >
                        <h3 className="flex items-center gap-2 text-2xl font-bold">
                            <GraduationCap className="text-primary" /> Eğitim
                        </h3>
                        <div className="flex flex-col gap-6">
                            {education.map((edu, index) => (
                                <div key={index} className="p-6 rounded-2xl bg-accent/20 border border-accent/10 hover:border-primary/30 transition-all">
                                    <h4 className="font-bold text-lg">{edu.school}</h4>
                                    <p className="text-primary font-medium">{edu.degree}</p>
                                    <p className="text-sm text-foreground/50 mt-1">{edu.details}</p>
                                </div>
                            ))}
                        </div>

                        <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20">
                            <h4 className="flex items-center gap-2 font-bold mb-3">
                                <Award className="text-primary" size={20} /> Başarılar & Roller
                            </h4>
                            <ul className="text-sm text-foreground/70 flex flex-col gap-2">
                                <li>• Huawei Student Developers (HSD) Sosyal Medya Komite Başkanlığı</li>
                                <li>• InnoData Rise Üniversite Temsilciliği</li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
