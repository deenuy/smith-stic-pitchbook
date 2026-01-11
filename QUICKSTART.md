# Quick Start Guide for Complete Beginners

**Never used React or GitHub before? This guide is for you!**

## 📖 What You Need to Know

This website is built with React, which is like LEGO blocks for websites. You don't need to be a programmer to make changes!

## 🎯 Common Tasks (No Coding Required)

### Task 1: Update Startup Information

1. Go to the GitHub repository
2. Navigate to `src/data/startups.js`
3. Click the pencil icon (✏️) to edit
4. Find the startup section and update it
5. Scroll down and click "Propose changes"
6. Click "Create pull request"

**Example**: Changing a startup's description
```javascript
// Find this:
{
  name: "My Startup",
  description: "Old description",
  // ...
}

// Change to:
{
  name: "My Startup",
  description: "New updated description here",
  // ...
}
```

### Task 2: Add a New Startup

Copy an existing startup block and modify it:

```javascript
// Copy this template:
{
  id: 999,  // Change to next available number
  name: "Your Startup Name",
  description: "What does your startup do?",
  industry: "Technology",
  stage: "Building",  // or "Pre-revenue" or "Revenue"
  affiliation: "Smith School of Business",
  tags: ["Technology", "AI"],
  website: "https://yoursite.com",
  lookingFor: "What are you looking for?"
}
```

### Task 3: Update Team Photos

1. Add your photo to `public/images/team/` folder
2. Edit `src/data/team.js`
3. Update the `image` field with your photo path

## 🖥️ For Technical Users

### First Time Setup

```bash
# 1. Install Node.js from nodejs.org (download LTS version)

# 2. Open Terminal/Command Prompt

# 3. Clone the project
git clone https://github.com/your-org/stic-pitchbook.git
cd stic-pitchbook

# 4. Install dependencies (only needed once)
npm install

# 5. Start the development server
npm start
```

Your browser will open to `http://localhost:3000`

### Making Changes

```bash
# 1. Make sure you're on the main branch
git checkout main
git pull

# 2. Create a new branch for your changes
git checkout -b my-changes

# 3. Make your edits in your code editor

# 4. Save and test in browser (it auto-refreshes!)

# 5. When happy, commit your changes
git add .
git commit -m "Describe what you changed"

# 6. Push to GitHub
git push origin my-changes

# 7. Go to GitHub and create a Pull Request
```

## 🆘 Common Issues

### "npm: command not found"
**Solution**: Install Node.js from [nodejs.org](https://nodejs.org)

### "Permission denied"
**Solution**: Don't use `sudo`. If on Mac/Linux, fix permissions:
```bash
sudo chown -R $USER /usr/local/lib/node_modules
```

### Site doesn't update after changes
**Solution**: 
- Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
- Stop server (Ctrl+C) and restart with `npm start`

### Build errors
**Solution**:
```bash
# Delete and reinstall dependencies
rm -rf node_modules
npm install
npm start
```

## 📱 Testing Your Changes

Before submitting:

1. **Desktop view**: Everything looks good?
2. **Mobile view**: Resize browser to phone size
3. **All pages**: Click through every page
4. **Search**: Try searching for startups
5. **Links**: Click all buttons and links

## 🎓 Learning Resources

### Absolute Basics
- [What is React?](https://react.dev/learn) - Official React tutorial
- [Git in 15 minutes](https://try.github.io/) - Interactive Git tutorial
- [VS Code Basics](https://code.visualstudio.com/docs/introvideos/basics) - Code editor tutorial

### HTML/CSS Refresher
- [HTML Basics](https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML)
- [CSS Basics](https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps)

### JavaScript Essentials
- [JavaScript Basics](https://javascript.info/first-steps)
- [Modern JavaScript](https://javascript.info/)

## 🎯 Your First Contribution

**Goal**: Add yourself to the team page!

1. Fork the repository on GitHub
2. Clone your fork
3. Install dependencies: `npm install`
4. Start server: `npm start`
5. Edit `src/data/team.js` - add your info
6. See changes at `http://localhost:3000/team`
7. Commit and push
8. Create pull request

**You did it! 🎉**

## 💡 Tips for Success

- **Start small**: Make one change at a time
- **Ask for help**: No question is too basic
- **Use GitHub Desktop**: Easier than command line if you're new
- **Save often**: Commit frequently with clear messages
- **Test locally**: Always test before pushing
- **Read error messages**: They often tell you exactly what's wrong

## 🔧 Useful Tools

- **Code Editor**: [VS Code](https://code.visualstudio.com/) (free, recommended)
- **Git GUI**: [GitHub Desktop](https://desktop.github.com/) (easier than command line)
- **Browser DevTools**: Right-click → Inspect (helps debug issues)

## 🤔 FAQ

**Q: Will I break the website?**
A: No! Your changes only affect your copy until someone reviews and approves them.

**Q: How long do pull requests take to review?**
A: Usually 1-3 days. Core Board members will review and provide feedback.

**Q: Can I delete my changes if I mess up?**
A: Yes! Before pushing, you can `git reset --hard` to undo everything.

**Q: What if I don't understand something in the code?**
A: Ask! Email DL-STIC-CoreOps@queensu.ca or open a GitHub issue.

**Q: Do I need to learn all of React?**
A: No! You can make most changes by following existing patterns.

## 📞 Getting Help

**Stuck? Confused? That's normal!**

1. Check this guide
2. Check [CONTRIBUTING.md](./CONTRIBUTING.md)
3. Search Google: "react [your question]"
4. Ask the team: DL-STIC-CoreOps@queensu.ca
5. Open a GitHub issue

**Remember**: Every expert was once a beginner. We're here to help you learn!

---

## 🎓 Next Steps

Once comfortable with basics:

1. Read [README.md](./README.md) - Project overview
2. Read [CONTRIBUTING.md](./CONTRIBUTING.md) - Detailed guidelines
3. Read [DEPLOYMENT.md](./DEPLOYMENT.md) - Publishing the site
4. Try making a small change
5. Submit your first pull request!

**Welcome to the team! 🚀**
