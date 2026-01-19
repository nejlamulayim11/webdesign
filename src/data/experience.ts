export interface Experience {
    id: number;
    company: string;
    role: string;
    period: string;
    description: string[];
}

export const experiences: Experience[] = [
    {
        id: 1,
        company: "BADEX LTD",
        role: "Gönüllü Stajyer Mühendis",
        period: "Güncel",
        description: [
            "Kurumsal web projelerinin analizi, bakımı ve performans optimizasyonu süreçlerinde aktif rol alma.",
            "Dijital araçlar ve sistem odaklı yaklaşımla proje takibini organize ederek iş akışı verimliliğini artırma.",
            "Ekip içi koordinasyon sağlayarak projelerin zamanında ve hatasız teslimini gerçekleştirme."
        ],
    },
    {
        id: 2,
        company: "ARCH OF SIGMA",
        role: "Gönüllü Stajyer Mühendis",
        period: "Daha Önce",
        description: [
            "Proje yönetimi ve disiplinler arası iletişim eğitimleri ile disiplinli çalışma ortamlarında iş akışı yönetimi.",
            "Ürün geliştirme süreçlerini fikir aşamasından nihai çıktıya kadar takip ederek teknik raporlama.",
            "Rhinoceros 3D ve SketchUp kullanarak somut proje çıktıları üretme."
        ],
    },
];
