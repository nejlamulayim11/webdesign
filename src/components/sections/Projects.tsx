"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, Project } from "@/data/projects";
import { Github, ExternalLink, Search } from "lucide-react";
import { fadeIn } from "@/lib/motion";

export default function Projects() {
    const [filter, setFilter] = useState<"Hepsi" | "Web" | "Mobil" | "UI" | "Yazılım">("Hepsi");
    const [search, setSearch] = useState("");

    const filteredProjects = useMemo(() => {
        return projects.filter((project) => {
            const matchesFilter = filter === "Hepsi" || project.category === filter;
            const matchesSearch = project.title.toLowerCase().includes(search.toLowerCase()) ||
                project.tech.some(t => t.toLowerCase().includes(search.toLowerCase()));
            return matchesFilter && matchesSearch;
        });
    }, [filter, search]);

    const categories = ["Hepsi", "Web", "Mobil", "UI", "Yazılım"] as const;

    return (
        <section id="projects" className="py-24 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
                    <motion.div
                        variants={fadeIn("right", 0.2)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="flex flex-col gap-4"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Projeler</h2>
                        <div className="w-16 h-1 bg-primary rounded-full" />
                        <p className="text-foreground/50 max-w-sm">
                            Seçilmiş çalışmalarım ve teknik detayları.
                        </p>
                    </motion.div>

                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/30" size={18} />
                            <input
                                type="text"
                                placeholder="Ara (örn: Next.js)..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-10 pr-4 py-2 rounded-full bg-accent/20 border border-accent/30 focus:border-primary/50 outline-none w-full sm:w-64 transition-all"
                            />
                        </div>
                        <div className="flex bg-accent/20 p-1 rounded-full border border-accent/20">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setFilter(cat)}
                                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${filter === cat ? "bg-primary text-white shadow-lg shadow-primary/20" : "hover:text-primary"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} />
                        ))}
                    </AnimatePresence>
                </motion.div>

                {filteredProjects.length === 0 && (
                    <div className="text-center py-20 text-foreground/30 text-lg">
                        Aramanızla eşleşen proje bulunamadı.
                    </div>
                )}
            </div>
        </section>
    );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
    return (
        <motion.div
            layout
            variants={fadeIn("up", (index % 3) * 0.1)}
            initial="hidden"
            whileInView="show"
            exit={{ opacity: 0, scale: 0.9 }}
            viewport={{ once: true }}
            className="group relative rounded-2xl bg-card border border-accent/30 overflow-hidden hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-primary/5 shadow-md flex flex-col"
        >
            <div className="relative h-48 overflow-hidden">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-primary/80 backdrop-blur-md text-[10px] font-bold text-white uppercase tracking-widest">
                        {project.category}
                    </span>
                </div>
            </div>

            <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-sm text-foreground/60 flex-1">{project.description}</p>
            </div>
        </motion.div>
    );
}
