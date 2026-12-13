# Vercel Deployment Guide

This guide will help you deploy your portfolio to Vercel.

## Prerequisites

- A GitHub account (you already have this ✅)
- A Vercel account (sign up at https://vercel.com using your GitHub account)

## Deployment Steps

### Method 1: Deploy via Vercel Dashboard (Recommended)

1. **Sign up/Login to Vercel**
   - Go to https://vercel.com
   - Click "Sign Up" and choose "Continue with GitHub"
   - Authorize Vercel to access your GitHub account

2. **Import Your Project**
   - Click "Add New..." → "Project"
   - Select "Import Git Repository"
   - Find and select your `hamdan-porfolio` repository
   - Click "Import"

3. **Configure Project**
   - **Project Name**: `hamdan-portfolio` (or your preferred name)
   - **Framework Preset**: Create React App (should auto-detect)
   - **Root Directory**: `./` (leave as default)
   - **Build Command**: `npm run build` (should be pre-filled)
   - **Output Directory**: `build` (should be pre-filled)
   - **Install Command**: `npm install` (should be pre-filled)

4. **Environment Variables (Optional)**
   - If you need GitHub token or email service:
   - Click "Environment Variables"
   - Add variables from `.env.example` if needed
   - For now, you can skip this and deploy without them

5. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes for the build to complete
   - Your portfolio will be live at `https://your-project-name.vercel.app`

### Method 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Select your account
# - Link to existing project? No
# - What's your project's name? hamdan-portfolio
# - In which directory is your code located? ./
# - Want to override the settings? No

# For production deployment
vercel --prod
```

## Post-Deployment

### Custom Domain (Optional)

1. Go to your project on Vercel dashboard
2. Click on "Settings" → "Domains"
3. Add your custom domain
4. Follow instructions to configure DNS

### Automatic Deployments

- Every time you push to `main` branch, Vercel will automatically deploy
- Preview deployments are created for pull requests
- You can configure branch deployments in Settings

## Project Configuration

Your project is already configured with:
- ✅ `vercel.json` - Vercel configuration file
- ✅ `package.json` - Build scripts
- ✅ All necessary dependencies
- ✅ Proper routing setup for single-page application

## Build Verification (Optional - Run Locally)

Before deploying, you can test the build locally:

```bash
# Build the project
npm run build

# Serve the build folder
npx serve -s build

# Open http://localhost:3000 to preview
```

## Troubleshooting

### Build Fails
- Check the build logs on Vercel dashboard
- Ensure all dependencies are in `package.json`
- Try building locally: `npm run build`

### Images Not Showing
- Ensure all images are in `src/assets/images`
- Check that imports use `require()` correctly

### Routes Not Working
- The `vercel.json` file handles SPA routing
- All routes redirect to `index.html`

## Environment Variables (If Needed Later)

If you want to add GitHub integration or contact form:

1. Go to Vercel Dashboard → Your Project
2. Settings → Environment Variables
3. Add:
   - `REACT_APP_GITHUB_USERNAME` = `Hamdan-gh`
   - Other variables as needed

## Support

- Vercel Documentation: https://vercel.com/docs
- Vercel Support: https://vercel.com/support

## Your Portfolio URLs

After deployment, your portfolio will be accessible at:
- **Production**: `https://your-project-name.vercel.app`
- **GitHub**: `https://github.com/Hamdan-gh/hamdan-porfolio`

---

## Quick Start (TL;DR)

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "New Project"
4. Import `hamdan-porfolio` repository
5. Click "Deploy"
6. Wait 2-3 minutes
7. Your portfolio is live! 🎉
