# Premium Modern Portfolio Website

This is a minimalist, premium, and modern portfolio website built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## 🚀 Features

-   **Next.js 14+ (App Router)** for high performance and SEO.
-   **TypeScript** for type-safe code.
-   **Tailwind CSS** for a modern, responsive design system.
-   **Framer Motion** for smooth, scroll-based animations and micro-interactions.
-   **Premium Aesthetics**: Background noise, subtle glow effects, and a refined dark theme.
-   **Modular Sections**: Hero, About, Projects (with search & filter), Experience, Skills, and Contact.
-   **Fully Responsive**: Optimized for Mobile, Tablet, and Desktop.

## 🛠️ Tech Stack

-   **Frontend**: Next.js, React, TypeScript.
-   **Styling**: Tailwind CSS.
-   **Animations**: Framer Motion.
-   **Icons**: Lucide React.
-   **Typography**: Inter (Google Fonts).

## 📦 Project Structure

```text
/
├── app/
│   ├── layout.tsx      # Root layout with fonts and background effects
│   ├── page.tsx        # Main landng page composition
│   └── globals.css     # Global styles, animations, and custom theme
├── components/
│   ├── layout/         # Navbar and Footer components
│   └── sections/       # Modular page sections (Hero, About, etc.)
├── data/
│   ├── projects.ts     # Mock project data
│   ├── experience.ts   # Experience timeline data
│   └── skills.ts       # Categorized skills data
├── lib/
│   ├── utils.ts        # Tailwind class merging utility
│   └── motion.ts       # Framer Motion variants
├── public/             # Static assets
├── tailwind.config.ts  # Tailwind configuration
└── tsconfig.json       # TypeScript configuration
```

## 🏁 Getting Started

Follow these steps to run the project locally:

1.  **Clone or Copy** the project files into your desired directory.
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
3.  **Run Development Server**:
    ```bash
    npm run dev
    ```
4.  Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📝 Usage

-   **Content**: Edit the files in `src/data/` to update your projects, skills, and experience.
-   **Styles**: Modify `src/app/globals.css` to change the primary colors or background effects.
-   **SEO**: Update metadata in `src/app/layout.tsx`.

---

Developed with ❤️ by **Nejla Mulayim**.
