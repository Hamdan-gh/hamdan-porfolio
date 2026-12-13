# Deployment Guide - P-DEV Portfolio

## 📋 Pre-Deployment Checklist

Before deploying your portfolio, complete these steps:

### 1. Update Personal Information
Edit `src/portfolio.js` and update:
- Personal details (name, bio, contact info)
- Social media links
- Project descriptions and URLs
- Work experience details
- Education information
- Skills and proficiencies

### 2. Add Real Assets
Replace placeholder images in `src/assets/images/`:
- `profile.png` - Your profile photo (recommended: 500x500px)
- Logo files for education and companies
- Project banner images (recommended: 1200x600px)
- Achievement/certification images

### 3. Add Resume
Place your PDF resume at `public/resume.pdf` or update the path in `src/portfolio.js`

### 4. Configure Environment Variables (Optional)
Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

Update with your credentials:
- **GitHub Token**: For fetching repositories without rate limits
- **Formspree/EmailJS**: For contact form functionality

---

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

**Easiest and fastest deployment with zero configuration:**

#### Method A: Using Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel
```

#### Method B: Using Vercel Dashboard
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Click "Deploy"

**Add Environment Variables** (if using):
- Go to Project Settings → Environment Variables
- Add your variables from `.env`

---

### Option 2: Netlify

#### Method A: Drag and Drop
```bash
# Build the project
npm run build

# Drag the 'build' folder to Netlify
```

#### Method B: Continuous Deployment
1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `build`
6. Click "Deploy site"

**Add Environment Variables**:
- Go to Site Settings → Build & Deploy → Environment
- Add your variables

---

### Option 3: GitHub Pages

1. Update `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/repository-name"
}
```

2. Deploy:
```bash
npm run deploy
```

This builds and pushes to `gh-pages` branch automatically.

---

### Option 4: Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting

# Select:
# - Public directory: build
# - Single-page app: Yes
# - GitHub auto deployment: Optional

# Build
npm run build

# Deploy
firebase deploy
```

---

### Option 5: Surge

```bash
# Install Surge
npm install -g surge

# Build
npm run build

# Deploy
cd build
surge
```

---

## 🔧 Build Optimization

### Before Production Build

1. **Optimize Images**:
   - Compress all images (use [tinypng.com](https://tinypng.com))
   - Recommended formats: WebP, PNG, JPG
   - Max size: 500KB per image

2. **Test Locally**:
```bash
npm run build
npx serve -s build
```

3. **Check Build Size**:
```bash
npm run build
# Review build/static folder sizes
```

---

## 🌐 Custom Domain Setup

### Vercel
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as instructed

### Netlify
1. Go to Domain Settings → Add custom domain
2. Update DNS or use Netlify DNS

### GitHub Pages
1. Add `CNAME` file to `public/` folder with your domain
2. Update DNS:
   ```
   Type: CNAME
   Name: www
   Value: yourusername.github.io
   ```

---

## 📧 Contact Form Setup

### Option 1: Formspree (Easiest)
1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form
3. Copy the endpoint URL
4. Add to `.env`:
   ```
   REACT_APP_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_ID
   ```

### Option 2: EmailJS
1. Sign up at [emailjs.com](https://www.emailjs.com)
2. Create email service and template
3. Add credentials to `.env`:
   ```
   REACT_APP_EMAILJS_SERVICE_ID=your_service_id
   REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
   REACT_APP_EMAILJS_USER_ID=your_user_id
   ```

### Option 3: Mailto Fallback
The contact form automatically falls back to `mailto:` if no service is configured.

---

## 🔍 SEO Optimization

### 1. Update Meta Tags
Edit `public/index.html`:
- Title
- Description
- Keywords
- Open Graph tags

### 2. Add Google Analytics (Optional)
Add to `public/index.html` before `</head>`:
```html
<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_GA_ID');
</script>
```

### 3. Create sitemap.xml
Add to `public/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

---

## 🐛 Troubleshooting

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Images Not Loading
- Check file paths are correct
- Ensure images are in `src/assets/images/`
- Use `require()` for imports

### Routing Issues on GitHub Pages
Add to `package.json`:
```json
{
  "homepage": "."
}
```

### Environment Variables Not Working
- Restart development server after adding `.env`
- Prefix all variables with `REACT_APP_`
- Re-deploy after adding variables to hosting platform

---

## 📊 Performance Monitoring

After deployment, test your site:

1. **Google PageSpeed Insights**: https://pagespeed.web.dev
2. **GTmetrix**: https://gtmetrix.com
3. **Lighthouse** (Chrome DevTools)

---

## 🔄 Continuous Deployment

### Automatic Deployment on Git Push

**Vercel/Netlify**:
- Automatically deploy on push to main branch
- Preview deployments for pull requests
- Rollback to previous deployments easily

**GitHub Actions** (for GitHub Pages):
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Install and Build
        run: |
          npm install
          npm run build
      - name: Deploy
        uses: JamesIves/github-pages-deploy-action@4.1.5
        with:
          branch: gh-pages
          folder: build
```

---

## 📞 Support

For issues or questions:
- Check README.md for general information
- Review component documentation
- Open an issue on GitHub

---

**Made with ❤️ by P-DEV**
