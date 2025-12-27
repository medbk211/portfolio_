# Mohamed Briki - Developer Portfolio

## 🎨 Modern Developer Portfolio – Version Premium

A modern, professional portfolio website showcasing my skills, projects, and experience as a Full Stack Developer with a **security-first and quality-driven mindset**.

## 🎯 Objectif

Créer un **portfolio professionnel, moderne et impactant** qui présente clairement mes compétences, projets et personnalité, prêt pour :

* Recruteurs
* Clients  
* LinkedIn / GitHub

## 🎨 Features

- **Modern Dark Theme**: Clean design with #0F172A background and #38BDF8/#A855F7 accent colors
- **Responsive Design**: Fully responsive across all devices
- **Smooth Animations**: Powered by Motion (Framer Motion)
- **Security & Engineering Focus**: Dedicated section highlighting security-first approach
- **Interactive Sections**: 
  - Hero section with code mockup
  - About Me with stats and highlights
  - Technical Skills organized by category
  - **Security & Engineering Mindset** - Professional approach
  - **How I Work** - Structured methodology
  - Projects showcase with **security measures** detailed
  - Contact form with social links
  - Professional Signals section
- **SEO Optimized**: Semantic HTML and meta tags for better search visibility

## 🛠️ Tech Stack

- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Motion (Framer Motion)** - Animations
- **Vite** - Build tool
- **Lucide React** - Icons

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 🚀 Deployment

### Option 1: Netlify

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Option 2: Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Vite settings
6. Click "Deploy"

## 📝 Customization

### Update Personal Information

- Edit contact details in `/src/app/components/Contact.tsx`
- Update social links in `/src/app/components/Footer.tsx`
- Modify hero section text in `/src/app/components/Hero.tsx`

### Add/Edit Projects

Edit the projects array in `/src/app/components/Projects.tsx`:

```typescript
const projects = [
  {
    title: "Your Project",
    category: "Category",
    description: "Description",
    // ... more fields
  }
];
```

### Update Skills

Modify the skillCategories array in `/src/app/components/Skills.tsx`

## 🔐 Security & Quality Highlights

This portfolio emphasizes:

- **Security-First Mindset**: All projects showcase security implementations
- **Best Practices**: Input validation, authentication, SQL injection/XSS protection
- **Clean Architecture**: MVC pattern and separation of concerns
- **Professional Methodology**: Structured 5-step development process
- **Engineer-Level Thinking**: Problem-solution-result framework with security focus

## 🎯 Key Sections

### 1. Hero Section
Impactful introduction with professional title and value proposition in both French and English.

### 2. About Me
Storytelling approach with key stats and professional highlights.

### 3. Skills
Organized by categories: Frontend, Backend, Database, Tools & DevOps.

### 4. Security & Engineering Mindset ⭐
**NEW**: Dedicated section showcasing:
- Security-first approach
- Best practices mastered
- Professional workflow (5 steps)
- Professional signals

### 5. Projects
Each project includes:
- Business context
- Problem identified
- Solution developed
- **Security measures applied** ⭐
- Results achieved
- Technologies used

### 6. Contact
Interactive form with social links and availability status.

## 📄 SEO Meta Tags

**Recommended meta tags for maximum recruiter visibility:**

```html
<title>Mohamed Briki | Full Stack Developer - Security & Quality Focused</title>
<meta name="description" content="Développeur Full Stack spécialisé en applications web modernes, sécurisées et performantes avec Angular, FastAPI, PHP et PostgreSQL. Approche orientée sécurité et qualité logicielle.">
<meta name="keywords" content="Full Stack Developer, Secure Web Development, Angular, FastAPI, PHP, PostgreSQL, Web Developer Tunisia, Clean Architecture, Security First">
```

## 📧 Contact

- **Email**: mohamed.briki@example.com
- **LinkedIn**: [Your LinkedIn Profile]
- **GitHub**: [Your GitHub Profile]

## 📜 License

© 2025 Mohamed Briki. All rights reserved.

---

**Building value through clean code and smart design** ✨