# Complete Setup Guide - P-DEV Portfolio

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (optional) - for version control

### Installation Steps

1. **Navigate to project folder**:
```bash
cd c:\Users\USER\Desktop\bank
```

2. **Install dependencies**:
```bash
npm install
```

If you encounter any errors, try:
```bash
npm install --legacy-peer-deps
```

3. **Start development server**:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

4. **Build for production**:
```bash
npm run build
```

---

## 📝 Configuration Guide

### 1. Personal Information (`src/portfolio.js`)

This is the **central configuration file** for your entire portfolio. Update all sections:

#### Greeting & Bio
```javascript
const greeting = {
  username: "Your Name",
  title: "Hi, I'm Your Name",
  subTitle: "Your professional headline",
  resumeLink: "/resume.pdf"
};
```

#### Social Media Links
```javascript
const socialMediaLinks = {
  github: "https://github.com/yourusername",
  linkedin: "https://www.linkedin.com/in/yourprofile",
  gmail: "your.email@gmail.com",
  twitter: "https://twitter.com/yourhandle",
  // ... more platforms
};
```

#### Skills
- Update `skillsSection.skills` array with your skills
- Modify `skillsSection.softwareSkills` with technologies you know
- Adjust proficiency percentages in `techStack.experience`

#### Work Experience
```javascript
const workExperiences = {
  experience: [
    {
      role: "Your Role",
      company: "Company Name",
      companylogo: require("./assets/images/company_logo.png"),
      date: "Start - End",
      desc: "Description",
      descBullets: ["Achievement 1", "Achievement 2"]
    }
  ]
};
```

#### Projects
- Update `bigProjects.projects` for featured projects
- GitHub repos are auto-fetched (configure `.env` for token)

---

### 2. Assets Replacement

Replace placeholder images in `src/assets/images/`:

| File | Purpose | Recommended Size |
|------|---------|------------------|
| `profile.png` | Your profile photo | 500x500px |
| `developer.svg` | Hero section illustration | Vector/SVG |
| `*_logo.png` | Company/school logos | 200x200px |
| `*_banner.png` | Project banners | 1200x600px |
| `*_cert.png` | Achievement certificates | 800x600px |

**To add images**:
1. Place files in `src/assets/images/`
2. Import in `portfolio.js`: `require("./assets/images/filename.png")`

---

### 3. Environment Variables (`.env`)

Create `.env` file from `.env.example`:

```env
# GitHub Integration (Optional - for fetching repos)
REACT_APP_GITHUB_TOKEN=your_github_personal_access_token
REACT_APP_GITHUB_USERNAME=yourusername

# Contact Form (Optional - choose one)
# Option 1: Formspree
REACT_APP_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_ID

# Option 2: EmailJS
REACT_APP_EMAILJS_SERVICE_ID=your_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
REACT_APP_EMAILJS_USER_ID=your_user_id
```

**How to get GitHub token**:
1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Generate new token with `public_repo` scope
3. Copy and paste into `.env`

---

### 4. Resume PDF

Place your resume PDF in `public/resume.pdf` or update the path in `portfolio.js`:

```javascript
const greeting = {
  resumeLink: "https://yourdomain.com/your-resume.pdf"
};
```

---

## 🎨 Theme Customization

### Colors & Styles (`src/_globalColor.scss`)

Modify theme colors:

```scss
// Primary Brand Colors
$primaryColor: #6c63ff;  // Main brand color
$accentColor: #55198b;   // Accent color

// Light Theme
$lightBackground1: #ffffff;
$textColorLight: #2d3436;

// Dark Theme
$darkBackground: #171c28;
$textColorDark: #ffffff;
```

### Typography
```scss
$fontFamily: "Montserrat", sans-serif;
$fontSizeXL: 2.5rem;
$fontWeightBold: 700;
```

---

## 📂 Project Structure

```
p-dev-portfolio/
├── public/
│   ├── index.html          # HTML template
│   ├── resume.pdf          # Your resume (add this)
│   ├── manifest.json       # PWA manifest
│   └── robots.txt          # SEO robots file
│
├── src/
│   ├── assets/
│   │   └── images/         # All images go here
│   │
│   ├── components/         # React components
│   │   ├── header/         # Navigation header
│   │   ├── greeting/       # Hero section
│   │   ├── skills/         # Skills section
│   │   ├── workExperience/ # Experience timeline
│   │   ├── education/      # Education cards
│   │   ├── projects/       # GitHub repos
│   │   ├── startupProjects/ # Featured projects
│   │   ├── achievement/    # Achievements/certs
│   │   ├── blogs/          # Blog articles
│   │   ├── talks/          # Talks & events
│   │   ├── contact/        # Contact form
│   │   ├── footer/         # Site footer
│   │   ├── profile/        # Profile card
│   │   ├── topButton/      # Scroll to top
│   │   ├── socialMedia/    # Social links
│   │   ├── softwareSkill/  # Tech icons
│   │   ├── skillProgress/  # Proficiency bars
│   │   └── animations/     # Custom fade animations
│   │
│   ├── contexts/
│   │   └── StyleContext.js # Theme context (dark/light)
│   │
│   ├── containers/
│   │   └── Main.js         # Main layout container
│   │
│   ├── portfolio.js        # ⭐ MAIN CONFIG FILE
│   ├── _globalColor.scss   # Theme variables
│   ├── index.scss          # Global styles
│   ├── App.js              # Root component
│   └── index.js            # Entry point
│
├── .env.example            # Environment variables template
├── .gitignore              # Git ignore rules
├── package.json            # Dependencies
├── README.md               # Project overview
├── DEPLOYMENT.md           # Deployment guide
└── SETUP_GUIDE.md          # This file
```

---

## 🧩 Component Features

### Header
- Sticky navigation
- Smooth scroll to sections
- Mobile hamburger menu
- Dark/light theme toggle

### Greeting (Hero)
- Animated entrance
- Social media links
- CTA buttons (Contact, Resume)
- Developer illustration

### Skills
- Tech stack icons
- Description bullets
- Responsive grid

### Proficiency
- Animated progress bars
- Skill percentage display
- Smooth animations

### Work Experience
- Timeline cards
- Company logos
- Expandable descriptions
- Hover effects

### Education
- Institution cards
- Degree details
- Achievement bullets

### Featured Projects
- Filter by category
- Project banners
- External links
- Hover animations

### GitHub Projects
- Auto-fetch repositories
- Language badges
- Stars/forks count
- Fallback data

### Achievements
- Certificate/award images
- External links
- Modal support

### Contact Form
- Input validation
- Loading states
- Success/error messages
- Formspree/EmailJS integration
- Mailto fallback

### Theme Toggle
- Light/dark modes
- LocalStorage persistence
- Smooth transitions
- System preference detection

---

## 🔧 Troubleshooting

### "Module not found" errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Images not loading
- Verify file paths are correct
- Ensure images are in `src/assets/images/`
- Use `require()` syntax for imports

### Build fails
```bash
# Check for syntax errors
npm run build

# Review error messages
# Fix any import/export issues
```

### Port 3000 already in use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
PORT=3001 npm start
```

### Hot reload not working
- Restart development server
- Clear browser cache
- Check for console errors

---

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

All components adapt automatically!

---

## ⚡ Performance Tips

1. **Optimize Images**:
   - Use WebP format when possible
   - Compress images ([tinypng.com](https://tinypng.com))
   - Keep file sizes < 500KB

2. **Lazy Loading**:
   - Images load on scroll
   - Fade animations trigger on viewport

3. **Code Splitting**:
   - React.lazy for route-based splitting
   - Dynamic imports for heavy components

---

## 🎯 SEO Optimization

### Meta Tags (`public/index.html`)
```html
<meta name="description" content="Your portfolio description" />
<meta name="keywords" content="developer, portfolio, react" />
<meta property="og:title" content="Your Name - Portfolio" />
<meta property="og:description" content="Description" />
<meta property="og:image" content="%PUBLIC_URL%/og-image.png" />
```

### Sitemap (`public/sitemap.xml`)
Create for better indexing

### Robots.txt (`public/robots.txt`)
Already configured!

---

## 🚀 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions for:
- Vercel
- Netlify
- GitHub Pages
- Firebase
- Surge

---

## 🤝 Getting Help

If you encounter issues:

1. Check this guide first
2. Review component files for examples
3. Check browser console for errors
4. Verify `portfolio.js` configuration
5. Ensure all dependencies are installed

---

## 📚 Additional Resources

- [React Documentation](https://reactjs.org/)
- [Create React App](https://create-react-app.dev/)
- [SCSS Documentation](https://sass-lang.com/)
- [Font Awesome Icons](https://fontawesome.com/icons)
- [Vercel Deployment](https://vercel.com/docs)
- [Netlify Deployment](https://docs.netlify.com/)

---

## ✅ Checklist Before Launch

- [ ] Updated `portfolio.js` with all personal info
- [ ] Replaced all placeholder images
- [ ] Added resume PDF
- [ ] Configured `.env` variables
- [ ] Tested all sections
- [ ] Verified mobile responsiveness
- [ ] Tested contact form
- [ ] Checked all external links
- [ ] Updated meta tags for SEO
- [ ] Tested in multiple browsers
- [ ] Built production version (`npm run build`)
- [ ] Deployed to hosting platform

---

**Made with ❤️ by P-DEV**
