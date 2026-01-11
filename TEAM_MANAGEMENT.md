# How to Update Team Members & Roles

Complete guide for managing the STIC Core Board team on the website.

---

## 📋 Adding/Updating Team Members

### Location
**File:** `src/data/team.js`

This is the single source of truth for all team members.

---

## ✏️ Adding a New Team Member

### Step 1: Open the team data file
```bash
open src/data/team.js
```

### Step 2: Add a new team member object
```javascript
{
  id: 9,                                    // Unique number, increment from last
  name: "John Smith",                       // Full name
  role: "Analyst",                          // Their role/title
  program: "MBA '26, Smith School of Business",  // Program & year
  description: "Brief description of responsibilities.",  // Optional
  image: "/images/team/john-smith.jpg",    // Path to photo (or null)
  linkedin: "https://linkedin.com/in/johnsmith",  // LinkedIn URL (or null)
  email: "john.smith@queensu.ca"           // Email (or null)
}
```

### Step 3: Add team photo (optional)
1. Add photo to: `public/images/team/`
2. Recommended: 500x500px, JPG or PNG
3. Name it clearly: `firstname-lastname.jpg`
4. Update `image` field with path: `"/images/team/firstname-lastname.jpg"`

---

## 🎭 Available Roles

Current STIC Core Board roles (as of January 2026):

### Leadership
- **President / Chair** - Strategic direction, external representation
- **Business / Operations Lead** - Day-to-day operations, logistics

### Functional Leads
- **Tech Lead** - Technical feasibility, prototyping
- **Communications Lead** - Messaging, social media
- **Partnerships & Affiliates Lead** - External relationships
- **Business/Strategy Lead** - Validation, go-to-market

### **Analysts** ⭐ NEW ROLE
- Assess startup ideas
- Drive "bake & build" bi-weekly cadence
- Accelerate ideas to products
- Review business models
- Facilitate pitch preparation
- Track venture progress

---

## 📸 Adding Team Photos

### Best Practices
**Image Specs:**
- **Size:** 500x500px (square)
- **Format:** JPG or PNG
- **File Size:** Under 500KB
- **Style:** Professional headshot, solid background preferred

**Where to Put Photos:**
```
public/
  images/
    team/
      john-smith.jpg
      jane-doe.jpg
      alex-chen.jpg
```

**How to Reference:**
```javascript
image: "/images/team/john-smith.jpg"
```

**No Photo Available:**
```javascript
image: null  // Will show placeholder with initials
```

---

## 🔄 Updating Existing Members

### Change Role
```javascript
{
  id: 6,
  name: "Sarah Johnson",
  role: "Analyst",  // Changed from "Tech Lead"
  // ... rest unchanged
}
```

### Add Links
```javascript
{
  id: 7,
  name: "Mike Chen",
  role: "Analyst",
  program: "MBA '26, Smith School of Business",
  description: "Drives venture evaluation and acceleration.",
  image: "/images/team/mike-chen.jpg",
  linkedin: "https://linkedin.com/in/mikechen",  // Added
  email: "mike.chen@queensu.ca"                   // Added
}
```

### Remove Member
Simply delete or comment out the entire member object:
```javascript
// {
//   id: 8,
//   name: "Former Member",
//   ...
// },
```

---

## 📊 Current Team Structure

As of January 2026, the team includes:

**Leadership (2):**
- President/Chair
- Operations Lead

**Functional Leads (3):**
- Tech Lead
- Communications Lead
- Partnerships Lead

**Analysts (3+):** ⭐
- Analyst #1
- Analyst #2
- Analyst #3
- *(Add more as needed)*

**Total Display:** 4 per row on desktop, responsive on mobile

---

## 🎯 Role Descriptions for Analysts

Use these descriptions when adding new analysts:

**Standard:**
```javascript
description: "Assesses startup ideas, drives bake & build bi-weekly cadence, and accelerates ideas to products."
```

**Alternative 1:**
```javascript
description: "Evaluates ventures, coordinates founder sessions, and supports product development."
```

**Alternative 2:**
```javascript
description: "Reviews business models, facilitates pitch preparation, and tracks venture progress."
```

**Alternative 3:**
```javascript
description: "Conducts market research, validates assumptions, and supports founders in execution."
```

---

## 🔧 Adding New Roles

### Step 1: Add role to recruitment section
**File:** `src/pages/Team.js`

Find the `roles-grid` section and add:
```javascript
<div className="role-item">
  <h4>🎨 New Role Name</h4>
  <p>Brief description of what this role does</p>
</div>
```

### Step 2: Add team members with that role
**File:** `src/data/team.js`

Add members with `role: "New Role Name"`

---

## 📝 Complete Example: Adding an Analyst

### 1. Add to team.js
```javascript
{
  id: 9,
  name: "Emma Rodriguez",
  role: "Analyst",
  program: "MBA '26, Smith School of Business",
  description: "Conducts market research, validates assumptions, and supports founders in execution.",
  image: "/images/team/emma-rodriguez.jpg",
  linkedin: "https://linkedin.com/in/emmarodriguez",
  email: "emma.rodriguez@queensu.ca"
}
```

### 2. Add photo
- Save photo as: `public/images/team/emma-rodriguez.jpg`
- 500x500px, professional headshot
- Under 500KB file size

### 3. Test locally
```bash
npm start
```
Navigate to `/team` to see the new member

### 4. Commit changes
```bash
git add src/data/team.js public/images/team/emma-rodriguez.jpg
git commit -m "Add Emma Rodriguez as Analyst"
git push
```

---

## 🎨 Styling Notes

**Current Card Design:**
- **Image:** 160x160px square with rounded corners
- **Layout:** 4 columns desktop, 3 tablet, 2 mobile
- **Spacing:** 2rem vertical, 1.5rem horizontal
- **Style:** Clean, compact, professional

**Social Icons:**
- LinkedIn and Email appear as circular buttons
- 32px size, Smith navy background
- Hover effect: slight lift + darker navy

---

## 🚀 Quick Commands

**View team data:**
```bash
cat src/data/team.js
```

**Edit team data:**
```bash
nano src/data/team.js
# or use your preferred editor
```

**Test changes:**
```bash
npm start
# Visit http://localhost:3000/team
```

**Add photo:**
```bash
cp /path/to/photo.jpg public/images/team/firstname-lastname.jpg
```

---

## ✅ Checklist: Adding a New Analyst

- [ ] Open `src/data/team.js`
- [ ] Copy an existing analyst object
- [ ] Update `id` (increment from last)
- [ ] Update `name`
- [ ] Keep `role: "Analyst"`
- [ ] Update `program` with year
- [ ] Choose/write `description`
- [ ] Add photo to `public/images/team/` (optional)
- [ ] Update `image` path (or set to `null`)
- [ ] Add `linkedin` URL (or set to `null`)
- [ ] Add `email` (or set to `null`)
- [ ] Save file
- [ ] Test with `npm start`
- [ ] Commit and push changes

---

## 🎓 Role Distribution Recommendations

For a well-balanced STIC Core Board:

**Minimum Structure:**
- 1 President/Chair
- 1 Operations Lead
- 2-3 Functional Leads
- 3-5 Analysts

**Optimal Structure:**
- 1 President/Chair
- 1 Operations Lead
- 3-4 Functional Leads
- 5-8 Analysts

**Large Board:**
- 1-2 Co-Presidents
- 2 Operations/Business Leads
- 4-5 Functional Leads
- 8-12 Analysts

The 4-column grid accommodates growth well!

---

## 📧 Contact for Questions

**Technical Issues:**
- Check README.md
- Review GETTING_STARTED.md
- Open GitHub issue

**Content Questions:**
- Email: DL-STIC-CoreOps@queensu.ca
- Contact current President/Chair

---

## 🔄 Maintenance Schedule

**Weekly:**
- Check for role changes
- Update contact information

**Monthly:**
- Review team photos
- Update program years if needed
- Add new members as they join

**Annually:**
- Major team refresh (usually September)
- Update all graduation years
- Archive departed members

---

**Last Updated:** January 2026  
**Current Team Size:** 8 members (5 leads + 3 analysts)  
**Ready for Growth:** Yes! ✨
