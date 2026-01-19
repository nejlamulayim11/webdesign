"use client";

import React from "react";
import { motion } from "framer-motion";
import { experiences } from "@/data/experience";
import { fadeIn } from "@/lib/motion";
import { Briefcase } from "lucide-react";

export default function Experience() {
    return (
        <section id="experience" className="py-24 px-6 bg-card/30">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    variants={fadeIn("up", 0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="flex flex-col items-center text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Deneyim</h2>
                    <div className="w-16 h-1 bg-primary rounded-full mb-6" />
                    <p className="text-foreground/50 max-w-md">
                        Profesyonel kariyerimdeki önemli kilometre taşları.
                    </p>
                </motion.div>

                <div className="relative border-l border-accent/50 ml-6 md:ml-0 md:flex md:flex-col md:items-center">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            variants={fadeIn(index % 2 === 0 ? "right" : "left", 0.1 * index)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, margin: "-100px" }}
                            className={`relative mb-12 last:mb-0 pl-10 md:pl-0 md:w-[45%] ${index % 2 === 0 ? "md:self-start md:pr-12 md:text-right" : "md:self-end md:pl-12 md:text-left"
                                }`}
                        >
                            {/* Timeline Dot */}
                            <div
                                className={`absolute top-1 w-4 h-4 rounded-full bg-primary shadow-[0_0_15px_rgba(139,92,246,0.5)] z-10 
                ${index % 2 === 0
                                        ? "left-[-8px] md:left-auto md:right-[-8px]"
                                        : "left-[-8px] md:left-[-8px]"
                                    }`}
                            />

                            {/* Experience Card */}
                            <div className="p-6 rounded-2xl bg-accent/20 border border-accent/10 hover:border-primary/30 transition-all group">
                                <div className={`flex items-center gap-3 mb-2 ${index % 2 === 0 ? "justify-start md:flex-row-reverse" : "justify-start"
                                    }`}>
                                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                        <Briefcase size={18} />
                                    </div>
                                    <span className="text-sm font-bold text-primary">{exp.period}</span>
                                </div>
                                <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                                <h4 className="text-sm font-medium text-foreground/50 mb-4">{exp.company}</h4>
                                <ul className={`flex flex-col gap-2 ${index % 2 === 0 ? "md:items-end" : "md:items-start"}`}>
                                    {exp.description.map((item, i) => (
                                        <li key={i} className="text-sm text-foreground/70 leading-relaxed">
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
