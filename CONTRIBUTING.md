# Contributing to STIC Pitchbook

Thank you for your interest in contributing! This guide will help you make changes safely and effectively.

## 🎯 Who Can Contribute?

- STIC Core Board members
- Smith students with ideas for improvements
- Anyone who finds bugs or has suggestions

## 🚀 Quick Contribution Guide

### For Non-Technical Changes (Content Updates)

If you just need to update startup info, opportunities, or team members:

1. **Navigate to the data file** you want to edit:
   - Startups: `src/data/startups.js`
   - Opportunities: `src/data/opportunities.js`
   - Team: `src/data/team.js`

2. **Click the edit (pencil) icon** on GitHub

3. **Make your changes** following the existing format

4. **Scroll down and describe your changes**

5. **Click "Propose changes"**

6. **Create pull request**

That's it! A core board member will review and merge.

---

## 💻 For Technical Changes

### Prerequisites

- Git installed
- Node.js 16+ installed
- Basic command line knowledge
- A code editor (VS Code recommended)

### Setup

1. **Fork the repository** (click Fork button on GitHub)

2. **Clone your fork**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/stic-pitchbook.git
   cd stic-pitchbook
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Create a branch**:
   ```bash
   git checkout -b your-feature-name
   ```
   
   Use descriptive names:
   - `update-team-photos`
   - `fix-search-bug`
   - `add-filter-feature`

5. **Start development server**:
   ```bash
   npm start
   ```

### Making Changes

1. **Edit files** in your code editor

2. **Test your changes**:
   - Check all pages work
   - Test on mobile view (resize browser)
   - Ensure no console errors

3. **Commit your changes**:
   ```bash
   git add .
   git commit -m "Brief description of what you changed"
   ```
   
   Good commit messages:
   - ✅ "Add new startups from January cohort"
   - ✅ "Fix search filter for industry dropdown"
   - ✅ "Update team member photos and bios"
   - ❌ "changes"
   - ❌ "fixed stuff"

4. **Push to your fork**:
   ```bash
   git push origin your-feature-name
   ```

5. **Create Pull Request**:
   - Go to your fork on GitHub
   - Click "Compare & pull request"
   - Describe what you changed and why
   - Click "Create pull request"

---

## 📁 File Structure Guide

### Where to Make Changes

| What you want to change | File to edit |
|------------------------|--------------|
| Startup information | `src/data/startups.js` |
| Opportunities | `src/data/opportunities.js` |
| Team members | `src/data/team.js` |
| Microsoft Form URL | `src/pages/SubmitStartup.js` |
| Contact email | `src/components/Footer.js` |
| Colors/styling | `src/index.css` or component CSS files |
| Page content | Files in `src/pages/` |
| Navigation links | `src/components/Header.js` |

### Understanding the Structure

```
src/
├── components/        # Reusable pieces (Header, Footer, Cards)
├── data/             # DATA FILES - EDIT THESE MOST OFTEN!
├── pages/            # Full page components
├── App.js            # Main app (rarely needs changes)
└── index.css         # Global styles (colors, fonts)
```

---

## ✅ Code Style Guide

Keep it simple and consistent:

### JavaScript

```javascript
// Good: Clear variable names
const filteredStartups = startups.filter(...)

// Bad: Unclear names
const fs = startups.filter(...)

// Good: Comments for complex logic
// Filter startups by search query and selected industry
const results = startups.filter(startup => {
  // Check if name matches search
  const matchesSearch = startup.name.includes(query);
  return matchesSearch;
});
```

### CSS

```css
/* Good: Descriptive class names */
.startup-card {
  padding: 1.5rem;
}

/* Bad: Cryptic names */
.sc {
  padding: 1.5rem;
}
```

### Data Files

```javascript
// Follow existing pattern exactly
{
  id: 6,  // Increment from last
  name: "Startup Name",
  description: "Clear description",
  // ... same fields as others
}
```

---

## 🎨 Adding Images

### Team Photos

1. **Prepare image**:
   - Square format (1:1 ratio)
   - At least 400x400 pixels
   - File size under 500KB
   - Format: JPG or PNG

2. **Add to project**:
   ```
   public/images/team/firstname-lastname.jpg
   ```

3. **Update data file**:
   ```javascript
   {
     name: "First Last",
     image: "/images/team/firstname-lastname.jpg",
     // ...
   }
   ```

### Event Photos

Same process, but use:
```
public/images/events/event-name-1.jpg
```

---

## 🐛 Reporting Bugs

Found something broken?

1. **Check if it's already reported**: Look at GitHub Issues

2. **Create a new issue**:
   - Click "Issues" tab on GitHub
   - Click "New issue"
   - Title: Short description (e.g., "Search not working on mobile")
   - Description: 
     - What you expected to happen
     - What actually happened
     - Steps to reproduce
     - Screenshots if helpful

3. **Be specific**:
   - ✅ "Search box doesn't filter results when typing on iPhone Safari"
   - ❌ "Search is broken"

---

## 💡 Suggesting Features

Have an idea?

1. **Create an issue** with label "enhancement"

2. **Describe**:
   - What problem does this solve?
   - How would it work?
   - Why is it valuable?

3. **Keep scope reasonable**: Small, focused changes are easier to implement

---

## ✋ What NOT to Change

Avoid changing these without discussion:

- ❌ Core React structure (`App.js`, routing)
- ❌ Build configuration (`package.json` scripts)
- ❌ Component architecture
- ❌ Color scheme (without Core Board approval)

If you think these need changes, open an issue first!

---

## 🔍 Code Review Process

After submitting a pull request:

1. **Automated checks** will run (if configured)
2. **Core Board member** will review
3. They may:
   - Approve and merge ✅
   - Request changes 📝
   - Ask questions 💬

**Respond to feedback**: If changes are requested, make them and push again.

---

## 🤝 Best Practices

### Do:
- ✅ Test your changes before submitting
- ✅ Write clear commit messages
- ✅ Follow existing code patterns
- ✅ Ask questions if unsure
- ✅ Keep pull requests focused (one feature/fix at a time)

### Don't:
- ❌ Submit untested code
- ❌ Change multiple unrelated things in one PR
- ❌ Copy code without understanding it
- ❌ Remove comments without good reason

---

## 📚 Learning Resources

New to React or Git?

- [React Official Tutorial](https://react.dev/learn)
- [Git Handbook](https://guides.github.com/introduction/git-handbook/)
- [GitHub Pull Request Tutorial](https://docs.github.com/en/pull-requests)

---

## 🆘 Need Help?

Stuck on something?

1. **Check the docs**: README.md, DEPLOYMENT.md
2. **Ask the team**: DL-STIC-CoreOps@queensu.ca
3. **Open an issue**: Describe what you're trying to do

**No question is too simple!** We're here to help.

---

## 🎓 Handoff Guidelines

### For Outgoing Core Board Members

When transitioning:

1. **Document any unfinished work** in issues
2. **Update team photos/info** in `src/data/team.js`
3. **Brief incoming members** on pending PRs
4. **Share deployment credentials** (Netlify/Vercel)

### For Incoming Core Board Members

1. **Read all documentation** (README, DEPLOYMENT, this file)
2. **Set up development environment** following README
3. **Make a small test change** to learn the process
4. **Review open issues and PRs**

---

## 📜 Code of Conduct

- Be respectful and professional
- Provide constructive feedback
- Welcome new contributors
- Focus on what's best for STIC

---

## 🙏 Thank You!

Your contributions help STIC grow and serve the Smith community better. Every improvement, no matter how small, makes a difference!

---

**Questions about this guide?** Open an issue or email DL-STIC-CoreOps@queensu.ca
