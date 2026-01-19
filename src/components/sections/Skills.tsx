"use client";

import React from "react";
import { motion } from "framer-motion";
import { skills } from "@/data/skills";
import { fadeIn, staggerContainer } from "@/lib/motion";

export default function Skills() {
    const categories = ["Programlama Dilleri", "Web Teknolojileri", "Veri Tabanı", "Tasarım & Araçlar"];

    return (
        <section id="skills" className="py-24 px-6">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    variants={fadeIn("up", 0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="flex flex-col items-center text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Yetenekler</h2>
                    <div className="w-16 h-1 bg-primary rounded-full mb-6" />
                    <p className="text-foreground/50 max-w-md">
                        Projelerimde kullandığım modern araçlar ve teknolojiler.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {categories.map((category, catIdx) => (
                        <motion.div
                            key={category}
                            variants={staggerContainer(0.1, catIdx * 0.2)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            className="flex flex-col gap-8"
                        >
                            <h3 className="text-xl font-bold border-b border-accent/30 pb-4 text-primary uppercase tracking-widest text-center">
                                {category}
                            </h3>
                            <div className="flex flex-wrap justify-center gap-3">
                                {skills
                                    .filter((s) => s.category === category)
                                    .map((skill) => (
                                        <motion.span
                                            key={skill.name}
                                            variants={fadeIn("up", 0.1)}
                                            whileHover={{ scale: 1.05, translateY: -2 }}
                                            className="px-4 py-2 rounded-xl bg-accent/20 border border-accent/10 hover:border-primary/50 hover:bg-primary/5 transition-all text-sm font-medium cursor-default"
                                        >
                                            {skill.name}
                                        </motion.span>
                                    ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
