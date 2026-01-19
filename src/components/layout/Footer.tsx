import React from "react";
import Link from "next/link";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="py-12 px-6 border-t border-accent/30 bg-card/30">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex flex-col gap-2 text-center md:text-left">
                    <Link href="#home" className="text-xl font-bold tracking-tighter">
                        NM.
                    </Link>
                    <p className="text-sm text-foreground/50 max-w-xs">
                        Premium estetik ve performansa odaklanarak modern web deneyimleri tasarlıyor ve geliştiriyorum.
                    </p>
                </div>

                <div className="flex gap-6">
                    <Link href="#" className="p-2 rounded-full bg-accent/50 hover:bg-primary/20 hover:text-primary transition-all">
                        <Github size={20} />
                    </Link>
                    <Link href="#" className="p-2 rounded-full bg-accent/50 hover:bg-primary/20 hover:text-primary transition-all">
                        <Twitter size={20} />
                    </Link>
                    <Link href="#" className="p-2 rounded-full bg-accent/50 hover:bg-primary/20 hover:text-primary transition-all">
                        <Linkedin size={20} />
                    </Link>
                    <Link href="#" className="p-2 rounded-full bg-accent/50 hover:bg-primary/20 hover:text-primary transition-all">
                        <Mail size={20} />
                    </Link>
                </div>

                <p className="text-sm text-foreground/40">
                    © {new Date().getFullYear()} Nejla Mulayim. Tüm hakları saklıdır.
                </p>
            </div>
        </footer>
    );
}
