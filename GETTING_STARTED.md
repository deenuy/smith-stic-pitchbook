# Getting Started with STIC Pitchbook

**Complete setup guide from zero to deployed website**

## 📋 Prerequisites Checklist

Before you start, make sure you have:

- [ ] A computer (Mac, Windows, or Linux)
- [ ] Internet connection
- [ ] 30 minutes of time
- [ ] Admin access to install software
- [ ] GitHub account (free - create at github.com)

## 🚀 Step-by-Step Setup

### Step 1: Install Required Software (One-time setup)

#### Install Node.js

1. Go to [nodejs.org](https://nodejs.org)
2. Download the **LTS version** (not Current)
3. Run the installer
4. Accept all default options
5. Verify installation:
   ```bash
   # Open Terminal (Mac) or Command Prompt (Windows)
   node --version
   npm --version
   ```
   You should see version numbers like `v18.x.x` and `8.x.x`

#### Install Git

**Windows:**
1. Download from [git-scm.com](https://git-scm.com)
2. Run installer with default options

**Mac:**
- Git is pre-installed! Just verify:
  ```bash
  git --version
  ```

#### Install Code Editor (Recommended)

1. Download [VS Code](https://code.visualstudio.com)
2. Install with default options
3. Open VS Code

### Step 2: Get the Code

#### Option A: Using GitHub Desktop (Easier)

1. Download [GitHub Desktop](https://desktop.github.com)
2. Install and sign in with your GitHub account
3. Click "Clone Repository"
4. Select the STIC Pitchbook repository
5. Choose where to save it on your computer
6. Click "Clone"

#### Option B: Using Command Line

```bash
# Open Terminal/Command Prompt
# Navigate to where you want the project
cd ~/Documents  # or wherever you want

# Clone the repository
git clone https://github.com/YOUR_ORG/stic-pitchbook.git

# Enter the project folder
cd stic-pitchbook
```

### Step 3: Install Dependencies

```bash
# Make sure you're in the project folder
# Then run:
npm install
```

This will take 2-5 minutes. It downloads all the code libraries needed.

**What if it fails?**
- Check your internet connection
- Make sure Node.js is installed
- Try: `npm cache clean --force` then `npm install` again

### Step 4: Configure Microsoft Form

1. Create your Microsoft Form for startup submissions
2. Get the form URL
3. Open `src/pages/SubmitStartup.js` in VS Code
4. Find line 5:
   ```javascript
   const MICROSOFT_FORM_URL = 'https://forms.office.com/YOUR_FORM_URL_HERE';
   ```
5. Replace with your actual form URL
6. Save the file (Ctrl+S or Cmd+S)

### Step 5: Add Your Content

#### Add Startups

1. Open `src/data/startups.js`
2. Replace sample data with actual startups
3. Follow the template:
   ```javascript
   {
     id: 1,
     name: "Startup Name",
     description: "What the startup does",
     industry: "Technology",
     stage: "Building",
     affiliation: "Smith School of Business",
     tags: ["Technology", "AI"],
     website: "https://startup.com",
     lookingFor: "Looking for co-founder and investors"
   }
   ```

#### Add Opportunities

1. Open `src/data/opportunities.js`
2. Add current opportunities
3. Follow the existing format

#### Add Team Members

1. Open `src/data/team.js`
2. Update with Core Board information
3. Add photos to `public/images/team/` (optional for now)

### Step 6: Test Locally

```bash
# Start the development server
npm start
```

Your browser will automatically open to `http://localhost:3000`

**Test everything:**
- [ ] Click through all pages
- [ ] Try the search function
- [ ] Test filters
- [ ] Check mobile view (resize browser)
- [ ] Verify Submit Startup redirects

**To stop the server:** Press `Ctrl+C` in terminal

### Step 7: Deploy to Production

Choose your deployment method:

#### Option A: Netlify (Recommended - Easiest)

1. Create account at [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub
4. Select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `build`
6. Click "Deploy site"
7. Wait 2-3 minutes
8. Your site is live! 🎉

**Custom Domain:**
- Go to Domain settings
- Add your domain
- Update DNS (ask IT department for help)

#### Option B: Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your repository
5. Click "Deploy"
6. Done! 🚀

**See [DEPLOYMENT.md](./DEPLOYMENT.md) for more options**

## ✅ Post-Deployment Checklist

- [ ] Website loads at your URL
- [ ] All pages work
- [ ] Search functions properly
- [ ] Forms redirect correctly
- [ ] Mobile version works
- [ ] Share URL with team
- [ ] Set up Google Analytics (optional)
- [ ] Bookmark admin panel (Netlify/Vercel)

## 🎓 Next Steps

Now that it's running:

1. **Make it yours:**
   - Update team photos
   - Add more startups
   - Customize content

2. **Learn the workflow:**
   - Read [CONTRIBUTING.md](./CONTRIBUTING.md)
   - Try making a small change
   - Practice the git workflow

3. **Share with community:**
   - Announce to students
   - Add to Smith website
   - Share on social media

## 🐛 Common Issues & Solutions

### Issue: "npm: command not found"
**Solution:** Node.js isn't installed or not in PATH
- Reinstall Node.js
- Restart your terminal/computer
- Verify with `node --version`

### Issue: "Port 3000 already in use"
**Solution:** Another app is using port 3000
```bash
# Kill the process (Mac/Linux)
lsof -ti:3000 | xargs kill -9

# Or use a different port
PORT=3001 npm start
```

### Issue: Build fails with errors
**Solution:** 
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Changes don't appear
**Solution:**
- Hard refresh: Ctrl+Shift+R (Cmd+Shift+R on Mac)
- Clear browser cache
- Check you saved the file
- Restart dev server

### Issue: Deployment fails
**Solution:**
- Check build works locally: `npm run build`
- Look at deployment logs in Netlify/Vercel
- Verify all files are committed to GitHub

## 📚 Learning Path

**Week 1: Basics**
- [ ] Get it running locally
- [ ] Make a small content change
- [ ] Deploy to production

**Week 2: Understanding**
- [ ] Read through README.md
- [ ] Explore the file structure
- [ ] Try modifying styles

**Week 3: Contributing**
- [ ] Add a new startup
- [ ] Update team information
- [ ] Make your first pull request

**Week 4: Mastery**
- [ ] Help someone else set it up
- [ ] Fix a bug or add a feature
- [ ] Review someone's pull request

## 🆘 Getting Help

**Stuck? Here's what to do:**

1. **Check documentation:**
   - This file
   - [README.md](./README.md)
   - [DEPLOYMENT.md](./DEPLOYMENT.md)
   - [CONTRIBUTING.md](./CONTRIBUTING.md)

2. **Search online:**
   - "React [your question]"
   - "npm [your error message]"
   - Stack Overflow

3. **Ask the team:**
   - Email: DL-STIC-CoreOps@queensu.ca
   - Open a GitHub Issue
   - Ask in STIC Slack/Teams

**Remember:** Every expert was once a beginner!

## 🎉 Success Indicators

You're ready when:
- ✅ Site runs locally without errors
- ✅ You can make a change and see it
- ✅ Site is deployed and accessible online
- ✅ Form submissions work
- ✅ Mobile version looks good
- ✅ You understand basic workflow

## 📝 Maintenance Schedule

**Weekly:**
- Check for new startups to add
- Update opportunities
- Monitor form submissions

**Monthly:**
- Update team photos/info
- Review and merge pull requests
- Check for package updates: `npm outdated`

**Quarterly:**
- Update dependencies: `npm update`
- Refresh content
- Gather feedback from users

**Annually:**
- Major content refresh
- Redesign if needed
- Hand off to new Core Board

## 🏆 You're Ready!

If you've completed all steps:

**Congratulations! 🎊**

You've successfully:
- Set up a professional web application
- Learned basic React development
- Deployed a production website
- Joined the STIC technical team

**Now go build something amazing!** 🚀

---

**Questions?** Email DL-STIC-CoreOps@queensu.ca

**Feedback?** Open a GitHub Issue or submit a PR
