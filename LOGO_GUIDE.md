# Logo Management Guide

Complete guide for updating the STIC Pitchbook logo in the header.

---

## 📍 Current Setup

The header currently displays a **logo placeholder** on the left side with:
- A Smith navy square with white "S"
- "STIC Pitchbook" text
- "by Smith School of Business" subtitle

**Location:** Top navigation bar, left side

---

## 🖼️ Replacing with Official Smith Logo

### Step 1: Obtain Official Logo

**Option A: Download from Smith Brand Resources**
1. Visit: https://smith.queensu.ca/brand/visual-identity/
2. Download the appropriate logo file
3. Recommended formats:
   - SVG (vector, best quality)
   - PNG with transparent background
   - 200px-400px width recommended

**Option B: Contact Smith Marketing**
- Email Smith Marketing & Communications
- Request official logo files
- Specify usage: "Digital platform header"

### Step 2: Add Logo to Project

**Place logo file here:**
```
public/
  images/
    logos/
      smith-logo.svg       (or .png)
      smith-logo-white.svg (if available)
```

**Create the directory:**
```bash
mkdir -p public/images/logos
cp /path/to/smith-logo.svg public/images/logos/
```

### Step 3: Update Header Component

**File:** `src/components/Header.js`

**Option A: Replace SVG Placeholder with Image**

Find this section (around line 18):
```javascript
{/* Logo Placeholder */}
<div className="logo-image-placeholder">
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="40" height="40" rx="4" fill="#00205B"/>
    <path d="M10 15C10 12.2386 12.2386 10 15 10H25C27.7614 10 30 12.2386 30 15V25C30 27.7614 27.7614 30 25 30H15C12.2386 30 10 27.7614 10 25V15Z" fill="white"/>
    <text x="20" y="26" fontFamily="serif" fontSize="16" fontWeight="700" fill="#00205B" textAnchor="middle">S</text>
  </svg>
</div>
```

Replace with:
```javascript
{/* Smith Logo */}
<div className="logo-image">
  <img 
    src="/images/logos/smith-logo.svg" 
    alt="Smith School of Business"
    width="40"
    height="40"
  />
</div>
```

**Option B: Use Queen's + Smith Combined Logo**

If you have a combined logo:
```javascript
{/* Queen's + Smith Logo */}
<div className="logo-image">
  <img 
    src="/images/logos/queens-smith-logo.svg" 
    alt="Queen's University Smith School of Business"
    width="120"
    height="40"
  />
</div>
```

### Step 4: Update CSS (if needed)

**File:** `src/components/Header.css`

If using an image instead of SVG placeholder, rename the class:

Find:
```css
.logo-image-placeholder {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-image-placeholder svg {
  display: block;
}
```

Update to:
```css
.logo-image {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-image img {
  display: block;
  height: 40px;
  width: auto; /* Maintains aspect ratio */
}
```

For mobile, update:
```css
@media (max-width: 640px) {
  .logo-image img {
    height: 32px;
  }
  /* ... rest of styles */
}
```

---

## 🎨 Logo Sizing Guidelines

### Desktop
- **Height:** 40px (recommended)
- **Width:** Auto (maintains aspect ratio)
- **Max Width:** 200px

### Mobile
- **Height:** 32px
- **Width:** Auto

### Spacing
- **Gap between logo and text:** 0.875rem (14px)
- **Padding:** Inherits from navbar

---

## 🖼️ Logo Format Recommendations

### SVG (Recommended)
**Pros:**
- Scales perfectly at any size
- Small file size
- Crisp on retina displays

**Cons:**
- May need proper viewBox setup

**Usage:**
```javascript
<img src="/images/logos/smith-logo.svg" alt="Smith School of Business" />
```

### PNG with Transparency
**Pros:**
- Universally supported
- Easy to work with

**Cons:**
- Larger file size
- May look pixelated on retina

**Recommendation:**
- At least 200px wide
- 2x resolution for retina (400px)

**Usage:**
```javascript
<img 
  src="/images/logos/smith-logo.png" 
  srcSet="/images/logos/smith-logo@2x.png 2x"
  alt="Smith School of Business" 
/>
```

---

## 🎯 Multiple Logo Options

You might want different logos for different contexts:

### Option 1: Smith Crown Logo
```javascript
<img src="/images/logos/smith-crown.svg" alt="Smith School of Business" />
```
*Use when Smith branding is primary*

### Option 2: Queen's + Smith Combined
```javascript
<img src="/images/logos/queens-smith.svg" alt="Queen's Smith School of Business" />
```
*Use when emphasizing Queen's affiliation*

### Option 3: Horizontal Wordmark
```javascript
<img src="/images/logos/smith-wordmark.svg" alt="Smith School of Business" />
```
*Use for maximum readability*

---

## 🌓 Dark Mode Considerations

If you later add dark mode:

**Option A: Two Logo Files**
```javascript
<img 
  src="/images/logos/smith-logo.svg" 
  className="logo-light"
  alt="Smith School of Business" 
/>
<img 
  src="/images/logos/smith-logo-white.svg" 
  className="logo-dark"
  alt="Smith School of Business" 
/>
```

```css
.logo-dark { display: none; }

@media (prefers-color-scheme: dark) {
  .logo-light { display: none; }
  .logo-dark { display: block; }
}
```

**Option B: CSS Filter**
```css
@media (prefers-color-scheme: dark) {
  .logo-image img {
    filter: brightness(0) invert(1);
  }
}
```

---

## ✅ Quick Checklist

- [ ] Obtain official Smith logo
- [ ] Add logo to `public/images/logos/`
- [ ] Update `src/components/Header.js`
- [ ] Update CSS class names if needed
- [ ] Test logo appearance
- [ ] Check mobile responsiveness
- [ ] Verify aspect ratio maintained
- [ ] Ensure logo is crisp on retina
- [ ] Test across browsers
- [ ] Get approval from Smith Marketing

---

## 🔍 Troubleshooting

### Logo Too Large
```css
.logo-image img {
  max-height: 40px;
  max-width: 200px;
  width: auto;
  height: auto;
}
```

### Logo Too Small
```css
.logo-image img {
  height: 48px; /* Increase from 40px */
}
```

### Logo Appears Pixelated
- Use SVG instead of PNG
- Or provide 2x resolution PNG
- Or increase PNG dimensions to 400px+

### Logo Not Centered
```css
.logo-image {
  display: flex;
  align-items: center;
  justify-content: center;
}
```

### Logo Breaks Layout on Mobile
```css
@media (max-width: 640px) {
  .logo-image img {
    height: 28px;
    max-width: 100px;
  }
}
```

---

## 📐 Current Placeholder Details

**Current SVG Placeholder:**
- Size: 40x40px square
- Navy background (#00205B)
- White "S" in center
- 4px border radius
- Clean, minimal design

**Purpose:**
- Visual representation until official logo obtained
- Maintains proper spacing and layout
- Shows branding hierarchy

---

## 🎨 Brand Compliance

When replacing the logo:

**Must:**
- Use official Smith logo files only
- Maintain proper clear space around logo
- Preserve logo aspect ratio
- Ensure sufficient contrast with background
- Follow Smith brand guidelines

**Don't:**
- Stretch or distort logo
- Change logo colors
- Add effects (shadows, outlines)
- Use low-resolution images
- Combine with unauthorized elements

**Reference:**
Smith Brand Guidelines: https://smith.queensu.ca/brand/

---

## 🚀 Testing After Update

```bash
# Start dev server
npm start

# Check:
# - Logo displays correctly
# - No layout shifts
# - Crisp on retina displays
# - Responsive on mobile
# - Maintains aspect ratio
# - Loads quickly

# Build for production
npm run build

# Verify:
# - Logo included in build
# - Path resolves correctly
# - Optimized file size
```

---

## 📧 Getting Help

**Smith Brand Questions:**
- Smith Marketing & Communications
- brand@smith.queensu.ca (if available)

**Technical Questions:**
- Check README.md
- Review GETTING_STARTED.md
- Contact STIC Core Board Tech Lead

**Logo Files:**
- Smith Brand Central
- Queen's Brand Central
- Request from Marketing team

---

## 💡 Pro Tips

1. **Always use official logos** - Don't create your own
2. **SVG is best** - Scales perfectly, small file size
3. **Test on retina** - Logo should be crisp at 2x resolution
4. **Get approval** - Have Smith Marketing review before launch
5. **Backup placeholder** - Keep current SVG as fallback
6. **Optimize files** - Compress images before adding
7. **Version control** - Commit with clear message about logo update

---

**Last Updated:** January 2026  
**Current Status:** SVG placeholder active  
**Ready for:** Official Smith logo replacement
