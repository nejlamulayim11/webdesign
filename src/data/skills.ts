export interface Skill {
    name: string;
    category: "Programlama Dilleri" | "Web Teknolojileri" | "Veri Tabanı" | "Tasarım & Araçlar";
}

export const skills: Skill[] = [
    { name: "C", category: "Programlama Dilleri" },
    { name: "C++", category: "Programlama Dilleri" },
    { name: "HTML", category: "Web Teknolojileri" },
    { name: "CSS", category: "Web Teknolojileri" },
    { name: "JavaScript", category: "Web Teknolojileri" },
    { name: "SQL", category: "Veri Tabanı" },
    { name: "MySQL", category: "Veri Tabanı" },
    { name: "SQL Server", category: "Veri Tabanı" },
    { name: "Rhinoceros 3D", category: "Tasarım & Araçlar" },
    { name: "SketchUp", category: "Tasarım & Araçlar" },
    { name: "Visual Studio Code", category: "Tasarım & Araçlar" },
    { name: "Microsoft 365", category: "Tasarım & Araçlar" },
];
