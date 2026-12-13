# Customization Guide for Hamdan's Portfolio

## 🎯 For Hamdan: Quick Customization Steps

This guide is specifically for **Hamdan Sibdoo Zakaria Hamidu (P-DEV)** to customize the portfolio with real data.

---

## 1. Personal Photos & Images

### Profile Photo
1. Take or select a professional headshot (500x500px recommended)
2. Name it `profile.png`
3. Place in: `src/assets/images/profile.png`

### Project Banners
Create banners for your projects (1200x600px):
- `agrolink_banner.png` - AgroLink screenshot/mockup
- `higan_banner.png` - HIGAN TECHNOLOGIES branding
- `exsie_banner.png` - EXSIE Delivery app
- `sanisentinel_banner.png` - SaniSentinel system
- `sanitracker_banner.png` - SaniTrack IoT device
- `ecogrow_banner.png` - EcoGrow platform
- `assessment_banner.png` - Assessment system interface

### Logos
Add logos (200x200px transparent PNG):
- `uds_logo.png` - University for Development Studies
- `school_logo.png` - Open Heaven School
- `agrolink_logo.png` - AgroLink logo
- `higan_logo.png` - HIGAN TECHNOLOGIES logo
- `bdf_logo.png` - Better Dream Foundation
- `parliament_logo.png` - Student Parliament
- `cardano_logo.png` - Cardano logo

### Certificates
Scan or screenshot your certificates:
- `millennium_cert.png` - Millennium Fellowship
- `graduation_cert.png` - UDS graduation certificate
- `bdf_achievement.png` - BDF achievements
- `cardano_badge.png` - Cardano Ambassador badge

---

## 2. Update Contact Information

Edit `src/portfolio.js`:

```javascript
const socialMediaLinks = {
  github: "https://github.com/YOUR_ACTUAL_GITHUB",
  linkedin: "https://www.linkedin.com/in/hamdan-hamidu-ACTUAL",
  gmail: "hamdanhamidu@gmail.com", // Your real email
  twitter: "https://twitter.com/YOUR_HANDLE",
  facebook: "https://www.facebook.com/YOUR_PROFILE",
  instagram: "https://www.instagram.com/YOUR_HANDLE",
};

const contactInfo = {
  number: "+233-XX-XXX-XXXX", // Your real phone
  email_address: "hamdanhamidu@gmail.com"
};
```

---

## 3. Update Project URLs

Replace placeholder `#` with real URLs:

```javascript
const bigProjects = {
  projects: [
    {
      projectName: "AgroLink",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://agrolinkgh.com" // ✅ Already correct
        }
      ]
    },
    {
      projectName: "HIGAN TECHNOLOGIES",
      footerLink: [
        {
          name: "Learn More",
          url: "https://YOUR_HIGAN_WEBSITE.com" // Add real URL
        }
      ]
    },
    {
      projectName: "EcoGrow",
      footerLink: [
        {
          name: "View Project",
          url: "https://YOUR_ECOGROW_URL.com" // Add real URL or GitHub repo
        }
      ]
    }
    // ... update others
  ]
};
```

---

## 4. Update GitHub Integration

### Get GitHub Token
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Select scope: `public_repo`
4. Copy the token

### Add to `.env`
Create `.env` file:
```env
REACT_APP_GITHUB_USERNAME=YOUR_ACTUAL_GITHUB_USERNAME
REACT_APP_GITHUB_TOKEN=ghp_YOUR_TOKEN_HERE
```

---

## 5. Resume PDF

### Create Your Resume
1. Design a professional PDF resume
2. Include:
   - Contact info
   - Education (UDS Computer Science)
   - Work experience (AgroLink, HIGAN, National Service)
   - Skills (React, Node.js, IoT, etc.)
   - Projects
   - Leadership roles

3. Save as `resume.pdf`
4. Place in: `public/resume.pdf`

---

## 6. Update Blog/Article Links

If you have written articles, update `blogSection.blogs`:

```javascript
const blogSection = {
  blogs: [
    {
      url: "https://medium.com/@hamdan/article-url",
      title: "Real Article Title",
      description: "Real description"
    }
  ]
};
```

If you don't have blogs yet, set:
```javascript
const blogSection = {
  display: false // Hides blog section
};
```

---

## 7. Update Talk/Event Details

If you have slides or event recordings:

```javascript
const talkSection = {
  talks: [
    {
      title: "Youth Empowerment Through Technology",
      subtitle: "Better Dream Foundation Ghana Workshop",
      slides_url: "https://slides.com/YOUR_SLIDES",
      event_url: "https://facebook.com/event/LINK"
    }
  ]
};
```

---

## 8. Configure Contact Form

### Option 1: Use Formspree (Recommended)
1. Go to [formspree.io](https://formspree.io)
2. Sign up with your email
3. Create a new form
4. Copy the endpoint
5. Add to `.env`:
```env
REACT_APP_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID
```

### Option 2: EmailJS
1. Sign up at [emailjs.com](https://www.emailjs.com)
2. Set up email service
3. Create template
4. Add to `.env`:
```env
REACT_APP_EMAILJS_SERVICE_ID=service_xxx
REACT_APP_EMAILJS_TEMPLATE_ID=template_xxx
REACT_APP_EMAILJS_USER_ID=user_xxx
```

### Option 3: Use Mailto (No setup needed)
If you don't configure above, form will use `mailto:` automatically.

---

## 9. Verify All Data

Go through `src/portfolio.js` and verify:

### Education Section ✅
- UDS details are correct
- Graduation date: November 27, 2026
- National Service details

### Work Experience ✅
- AgroLink founder details
- HIGAN TECHNOLOGIES
- Open Heaven School role
- Better Dream Foundation role
- Student Parliament position
- Cardano Ambassador

### Skills ✅
- HTML, CSS, JavaScript, React
- Node.js, Express, REST APIs
- Python, C++
- IoT (ESP32, Arduino)
- Blockchain, Smart Contracts
- Paystack, Arkesel integration

### Projects ✅
- AgroLink (agrolinkgh.com)
- HIGAN TECHNOLOGIES
- EXSIE Delivery
- SaniSentinel
- SaniTrack
- EcoGrow
- Smart Assessment System

---

## 10. Theme Colors (Optional)

If you want to change brand colors, edit `src/_globalColor.scss`:

```scss
// AgroLink green theme example:
$primaryColor: #10b981; // Green
$accentColor: #059669;

// Or keep default purple:
$primaryColor: #6c63ff;
$accentColor: #55198b;
```

---

## 11. Test Locally

```bash
npm start
```

Check each section:
- ✅ Hero section with correct name
- ✅ Skills displayed properly
- ✅ Work experience cards
- ✅ Education cards
- ✅ All projects showing
- ✅ GitHub repos loading
- ✅ Achievements with images
- ✅ Contact form working
- ✅ Social links correct
- ✅ Resume button works
- ✅ Dark/light mode toggle

---

## 12. Build & Deploy

When everything looks good:

```bash
npm run build
```

Deploy to Vercel (easiest):
```bash
npm i -g vercel
vercel login
vercel
```

Or follow [DEPLOYMENT.md](./DEPLOYMENT.md) for other options.

---

## 📸 Screenshots to Take

For your project banners, capture:

1. **AgroLink**: Homepage or farmer dashboard
2. **HIGAN**: Company branding or main platform
3. **EXSIE**: Delivery app interface
4. **SaniSentinel**: Dashboard or monitoring view
5. **SaniTrack**: ESP32 device or web dashboard
6. **EcoGrow**: Blockchain verification interface
7. **Assessment**: Grading system interface

---

## 🎨 Design Tips

- **Keep it professional**: Use clean, high-quality images
- **Consistency**: Use similar styling for all project banners
- **Branding**: Incorporate AgroLink/HIGAN colors
- **Clarity**: Make sure text is readable
- **Mobile**: Test how images look on phone

---

## 📝 Content Writing Tips

For project descriptions:
- Start with the problem you solved
- Mention technologies used
- Highlight impact/results
- Keep it concise (2-3 sentences)

Example:
> "AgroLink connects smallholder farmers in Northern Ghana with buyers and logistics drivers through a modern web platform. Features include real-time marketplace, Paystack payments, SMS notifications via Arkesel, and logistics tracking. Serving hundreds of farmers across the region."

---

## ✅ Final Checklist

Before going live:

- [ ] All images replaced (no placeholders)
- [ ] Resume PDF added
- [ ] Contact information updated
- [ ] Social media links verified
- [ ] GitHub username in `.env`
- [ ] Contact form configured
- [ ] Project URLs updated
- [ ] All descriptions proofread
- [ ] Tested on mobile
- [ ] Tested in dark mode
- [ ] No broken links
- [ ] Built successfully
- [ ] Deployed online

---

## 🆘 Need Help?

If something isn't working:
1. Check SETUP_GUIDE.md
2. Review browser console for errors
3. Verify file paths are correct
4. Make sure `npm install` completed
5. Check that images are in correct folders

---

**Your portfolio is ready to showcase your amazing work! 🚀**

**Made with ❤️ for P-DEV (Hamdan Hamidu)**
