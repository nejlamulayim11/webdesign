export interface Project {
    id: number;
    title: string;
    description: string;
    category: "Web" | "Mobil" | "UI" | "Yazılım";
    image: string;
    tech: string[];
    github: string;
    live: string;
}

export const projects: Project[] = [
    {
        id: 1,
        title: "Araç Geçiş Takip Sistemi",
        description: "SQL ve MySQL kullanılarak geliştirilen veri yönetimi odaklı araç geçiş ve takip sistemi.",
        category: "Yazılım",
        image: "/projects/vehicle.png",
        tech: ["SQL", "MySQL"],
        github: "https://github.com/nejlamulayim11",
        live: "#",
    },
    {
        id: 2,
        title: "Otopark Ücret Yönetim Sistemi",
        description: "C++ ile geliştirilen, fiyatlandırma ve raporlama modüllerine sahip gelişmiş otopark yönetim yazılımı.",
        category: "Yazılım",
        image: "/projects/parking.png",
        tech: ["C++"],
        github: "https://github.com/nejlamulayim11",
        live: "#",
    },
    {
        id: 3,
        title: "Çiçekçi Takip Sistemi",
        description: "Veri yönetimi ve stok takibi odaklı, SQL tabanlı ticari takip sistemi.",
        category: "Yazılım",
        image: "/projects/florist.png",
        tech: ["SQL", "MySQL"],
        github: "https://github.com/nejlamulayim11",
        live: "#",
    },
    {
        id: 4,
        title: "Kişisel Portföy Web Sitesi",
        description: "Modern ve duyarlı tasarıma sahip, HTML/CSS/JS ile geliştirilen profesyonel portföy.",
        category: "Web",
        image: "/projects/portfolio.png",
        tech: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/nejlamulayim11",
        live: "#",
    }
];
