# Deployment Guide

This guide covers deploying the STIC Pitchbook application to production.

## 🚀 Quick Deploy Options

### Option 1: Netlify (Recommended for beginners)

**Pros**: Free hosting, automatic deployments, easy SSL

1. **Create a Netlify account** at [netlify.com](https://netlify.com)

2. **Connect your GitHub repository**:
   - Click "New site from Git"
   - Choose GitHub and authorize Netlify
   - Select your repository

3. **Configure build settings**:
   ```
   Build command: npm run build
   Publish directory: build
   ```

4. **Deploy**:
   - Click "Deploy site"
   - Netlify will build and deploy automatically
   - You'll get a URL like `https://your-site.netlify.app`

5. **Custom domain** (optional):
   - Go to Domain settings
   - Add your custom domain (e.g., `stic.smith.queensu.ca`)
   - Follow DNS configuration instructions

6. **Environment variables** (if needed):
   - Go to Site settings → Build & deploy → Environment
   - Add any required variables

**Auto-deployments**: Every push to main branch automatically deploys!

---

### Option 2: Vercel

**Pros**: Similar to Netlify, excellent performance

1. **Create account** at [vercel.com](https://vercel.com)

2. **Import repository**:
   - Click "New Project"
   - Import from GitHub
   - Select your repository

3. **Deploy**:
   - Vercel auto-detects React
   - Click "Deploy"
   - Get URL like `https://your-site.vercel.app`

---

### Option 3: GitHub Pages

**Pros**: Free, integrated with GitHub

1. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**:
   ```json
   {
     "homepage": "https://your-username.github.io/stic-pitchbook",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d build"
     }
   }
   ```

3. **Deploy**:
   ```bash
   npm run deploy
   ```

4. **Enable GitHub Pages**:
   - Go to repository Settings
   - Pages section
   - Select `gh-pages` branch
   - Save

**Note**: You may need to update routing for GitHub Pages. See troubleshooting below.

---

### Option 4: Traditional Hosting (cPanel, etc.)

1. **Build the app**:
   ```bash
   npm run build
   ```

2. **Upload files**:
   - Upload contents of `build/` folder to your web server
   - Ensure the server is configured to serve `index.html` for all routes

3. **Configure server**:
   
   **Apache (.htaccess)**:
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

   **Nginx**:
   ```nginx
   location / {
     try_files $uri $uri/ /index.html;
   }
   ```

---

## 🔧 Pre-Deployment Checklist

Before deploying, ensure:

- [ ] Microsoft Form URL is configured in `src/pages/SubmitStartup.js`
- [ ] All data files are updated with current information:
  - [ ] `src/data/startups.js`
  - [ ] `src/data/opportunities.js`
  - [ ] `src/data/team.js`
- [ ] Team photos are added to `public/images/team/` (if using images)
- [ ] Contact email is correct in Footer and other pages
- [ ] GitHub repository URL is updated in Footer
- [ ] All placeholder content is replaced

## 🧪 Testing Before Deployment

1. **Build locally**:
   ```bash
   npm run build
   ```

2. **Test the build**:
   ```bash
   # Install serve globally (one time only)
   npm install -g serve
   
   # Serve the build folder
   serve -s build
   ```

3. **Test in browser**:
   - Open `http://localhost:3000`
   - Test all navigation links
   - Test search and filters
   - Test responsive design (mobile view)
   - Test Submit Startup redirect

## 🔒 SSL/HTTPS Configuration

Most hosting platforms (Netlify, Vercel) provide free SSL automatically.

For custom servers:
- Use [Let's Encrypt](https://letsencrypt.org/) for free SSL certificates
- Most hosting providers offer one-click SSL installation

## 🌐 Custom Domain Setup

### Smith School Domain (stic.smith.queensu.ca)

Contact Queen's IT or Smith IT department:
- Provide your deployment URL
- Request DNS CNAME record configuration
- They will handle the DNS setup

### Your Own Domain

1. **Update DNS records** at your domain registrar:
   
   For Netlify/Vercel:
   - Add CNAME record pointing to their provided URL
   - Example: `CNAME @ your-site.netlify.app`

2. **Configure in hosting platform**:
   - Add custom domain in platform settings
   - Follow verification steps

## 🔄 Continuous Deployment

### Automatic Deployments (Recommended)

With Netlify/Vercel:
- Every push to `main` branch automatically deploys
- Pull requests create preview deployments
- No manual steps required!

### Manual Deployments

If using GitHub Pages or traditional hosting:
```bash
# Build and deploy
npm run deploy

# Or for traditional hosting:
npm run build
# Then upload build/ folder contents
```

## 📊 Analytics (Optional)

### Google Analytics

1. Create GA4 property at [analytics.google.com](https://analytics.google.com)

2. Add tracking code to `public/index.html`:
   ```html
   <!-- Google tag (gtag.js) -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-XXXXXXXXXX');
   </script>
   ```

## 🐛 Troubleshooting

### Issue: Routes don't work after deployment

**Solution**: Configure your server to serve `index.html` for all routes (see server configuration above)

### Issue: Images not loading

**Solution**: 
- Ensure images are in `public/` folder
- Use relative paths: `/images/filename.jpg`
- Rebuild and redeploy

### Issue: Microsoft Form redirect not working

**Solution**: 
- Verify the URL in `src/pages/SubmitStartup.js`
- Check browser console for errors
- Test the URL directly

### Issue: Build fails

**Solution**:
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Try building again
npm run build
```

## 📱 Performance Optimization

The React app is already optimized, but you can further improve:

1. **Enable compression** on your server (gzip/brotli)
2. **Add caching headers** for static assets
3. **Use a CDN** for global distribution (Netlify/Vercel do this automatically)

## 🔐 Security Best Practices

- Never commit sensitive data (API keys, passwords)
- Keep dependencies updated: `npm audit` and `npm update`
- Use HTTPS for production
- Review Netlify/Vercel security settings

## 📞 Support

If you encounter issues:
1. Check this guide
2. Search GitHub Issues
3. Contact: DL-STIC-CoreOps@queensu.ca

---

**Remember**: After any updates, the site will automatically rebuild and redeploy (with Netlify/Vercel) or you'll need to run `npm run deploy` manually.
