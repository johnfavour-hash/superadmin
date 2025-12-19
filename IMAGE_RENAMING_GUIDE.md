# Image Renaming Guide - SPEEDLINK Admin Panel

## Overview

Your `public/assets/` folder contains some images with names that don't match the code references. This guide shows you how to rename them to work properly with the application.

---

## Current Images vs Required Names

| Current Name | Required Name | Component | Status |
|--------------|---------------|-----------|--------|
| `speedlink icon.png` | `logo.png` | Sidebar | ⚠️ Rename needed |
| `login image.png` | `login-building.jpg` | Login page | ⚠️ Wrong format & name |
| `verify password.png` | `verification-illustration.png` | Verification | ⚠️ Rename needed |
| `reset password.png` | `reset-password-illustration.png` | Reset password | ⚠️ Rename needed |
| `confirm reset password.jpg` | `reset-success-illustration.png` | Reset success | ⚠️ Rename needed |
| `forgot password.jpg` | `forgot-password-illustration.png` | Forgot password | ⚠️ Optional, rename if using |

---

## Step-by-Step Renaming Instructions

### Method 1: File Manager (Easiest)

1. **Open File Manager**
   - Windows: Press `Win+E`
   - Navigate to: `C:\Users\DELL\Desktop\S-ADMIN\public\assets`

2. **Rename each file** by right-clicking and selecting "Rename":
   
   **File 1**:
   - From: `speedlink icon.png`
   - To: `logo.png`
   - Right-click → Rename → Type new name → Press Enter
   
   **File 2**:
   - From: `login image.png`
   - To: `login-building.jpg`
   - Right-click → Rename → Type new name → Press Enter
   
   **File 3**:
   - From: `verify password.png`
   - To: `verification-illustration.png`
   - Right-click → Rename → Type new name → Press Enter
   
   **File 4**:
   - From: `reset password.png`
   - To: `reset-password-illustration.png`
   - Right-click → Rename → Type new name → Press Enter
   
   **File 5**:
   - From: `confirm reset password.jpg`
   - To: `reset-success-illustration.png`
   - Right-click → Rename → Type new name → Press Enter
   
   **File 6** (Optional):
   - From: `forgot password.jpg`
   - To: `forgot-password-illustration.png`
   - Right-click → Rename → Type new name → Press Enter

3. **Verify** - All files should now have correct names

### Method 2: Command Line (Alternative)

Open Command Prompt and navigate to the assets folder:

```bash
cd C:\Users\DELL\Desktop\S-ADMIN\public\assets
```

Then rename using the `ren` command:

```bash
ren "speedlink icon.png" "logo.png"
ren "login image.png" "login-building.jpg"
ren "verify password.png" "verification-illustration.png"
ren "reset password.png" "reset-password-illustration.png"
ren "confirm reset password.jpg" "reset-success-illustration.png"
ren "forgot password.jpg" "forgot-password-illustration.png"
```

---

## File Format Note

⚠️ **Important**: `login-building.jpg` is currently a PNG file named with .jpg extension.

### Option A: Keep as PNG (Recommended if file is <200KB)
```
Keep the file as-is but rename to: login-building.png
Then update code reference from:
  backgroundImage: 'url(/assets/login-building.jpg)'
To:
  backgroundImage: 'url(/assets/login-building.png)'
```

### Option B: Convert PNG to JPG (Better compression)
1. Open image in any image editor (Paint, Photoshop, GIMP)
2. Export as JPG with 85% quality
3. Save as: `login-building.jpg`
4. Keep code as-is (no changes needed)

**Current file size**: 2.0MB (very large!)
**After JPG compression**: Should be ~150-200KB

---

## What Each Image Should Contain

### logo.png
- **Current file**: `speedlink icon.png`
- **Should show**: SPEEDLINK logo or company branding
- **Used in**: Sidebar top-left, top navigation
- **Size**: Should be ≤ 20KB after renaming

### login-building.jpg
- **Current file**: `login image.png`
- **Should show**: Professional office/building photo
- **Used in**: Login page left background
- **Size**: Should be ≤ 200KB (currently 2.0MB - needs compression!)
- **Action needed**: Convert PNG to JPG or reduce resolution

### verification-illustration.png
- **Current file**: `verify password.png`
- **Should show**: Verification/security themed illustration
- **Used in**: Verification code page left side
- **Size**: Should be ≤ 50KB

### reset-password-illustration.png
- **Current file**: `reset password.png`
- **Should show**: Lock/security themed illustration
- **Used in**: Reset password page left side
- **Size**: Should be ≤ 50KB

### reset-success-illustration.png
- **Current file**: `confirm reset password.jpg`
- **Should show**: Success/completion themed illustration
- **Used in**: Reset success page (optional)
- **Size**: Should be ≤ 50KB

### forgot-password-illustration.png (Optional)
- **Current file**: `forgot password.jpg`
- **Should show**: Email/recovery themed illustration
- **Used in**: Forgot password page (optional enhancement)
- **Size**: Should be ≤ 50KB

---

## Size Optimization Needed

### CRITICAL: login-building.jpg (2.0MB)

This file is **WAY TOO LARGE** (2MB vs 200KB target).

**Quick fix**:
1. **Option A**: Reduce image dimensions (currently might be 4000×5000px or larger)
   - Target: 600×800px
   - Use: https://resizeimage.net/
   
2. **Option B**: Compress the PNG file
   - Use: https://tinypng.com/
   - Upload current 2.0MB file
   - Download compressed version
   
3. **Option C**: Export as JPG instead of PNG
   - Open in image editor
   - Export as JPG with 85% quality
   - Should reduce to ~150KB

**Recommended**: Do Option B (compress with TinyPNG), then rename to .jpg

---

## Verification After Renaming

### Step 1: Check Files Exist
Open File Manager and verify you see:
```
✓ logo.png
✓ login-building.jpg (or .png)
✓ verification-illustration.png
✓ reset-password-illustration.png
✓ reset-success-illustration.png
✓ forgot-password-illustration.png (optional)
```

### Step 2: Restart Dev Server
```bash
# Stop server (Ctrl+C if running)
# Then restart:
npm run dev
```

### Step 3: Test in Browser
- **Visit**: http://localhost:5173
- **Check**: 
  - Logo appears in sidebar ✓
  - Login page shows building (desktop) ✓
  - Verification shows illustration ✓
  - Reset shows illustration ✓
  - No broken image icons ✓
  - Console has no 404 errors ✓

### Step 4: Check File Sizes
Open File Manager → Assets folder → Properties

Should show approximately:
```
logo.png: 10-20 KB
login-building: 100-200 KB
verification-illustration: 30-50 KB
reset-password-illustration: 30-50 KB
reset-success-illustration: 30-50 KB
forgot-password-illustration: 30-50 KB
─────────────────────────────────
Total: < 350 KB
```

---

## Troubleshooting

### Problem: Images Still Not Showing After Rename

**Symptoms**: 404 errors in console

**Solution**:
1. Check exact filename (case-sensitive: `logo.png` not `Logo.png`)
2. Verify no spaces in filename
3. Confirm file extension matches (.png, .jpg, not both)
4. Hard refresh browser: `Ctrl+Shift+R`
5. Restart dev server: Stop with Ctrl+C, then `npm run dev`

### Problem: Wrong Image Size After Rename

**Symptoms**: Image appears stretched or squished

**Solution**:
1. Image dimensions are fine - CSS handles sizing
2. If image looks blurry, original resolution may be low
3. If image looks pixelated, compression was too aggressive

### Problem: login-building is Still 2MB

**Symptoms**: Page loads slowly

**Solution**:
1. Go to https://tinypng.com/
2. Upload the `login-building` file
3. Download compressed version
4. Replace file in `public/assets/`
5. Should be ~150KB now

---

## Summary of Actions Required

### Immediate (5 minutes)
- [ ] Rename 5-6 image files to match required names
- [ ] Verify files appear with new names

### Soon (10 minutes)
- [ ] Compress `login-building` file (currently 2MB)
- [ ] Restart dev server
- [ ] Test images appear on all pages

### Quality Check (5 minutes)
- [ ] Verify no 404 errors in console
- [ ] Check images load quickly
- [ ] Test on mobile/responsive

---

## File Naming Rules

**Important**: Filenames are case-sensitive on Mac/Linux (not on Windows usually)

**Correct format**:
```
✓ logo.png           (lowercase, hyphen format)
✓ login-building.jpg (lowercase, hyphen format)
✓ verification-illustration.png (lowercase, hyphen format)
```

**Wrong format**:
```
✗ Logo.png           (capital L)
✗ login_building.jpg (underscore instead of hyphen)
✗ loginBuilding.jpg  (camelCase)
✗ login-building.JPG (capital extension)
```

---

## Code References

These are the exact filenames the code expects:

### Login.tsx (Line 52)
```javascript
backgroundImage: `linear-gradient(...), url('/assets/login-building.jpg')`
```

### VerificationCode.tsx (Line 111)
```jsx
<img src="/assets/verification-illustration.png" ... />
```

### ResetPassword.tsx (Line 86)
```jsx
<img src="/assets/reset-password-illustration.png" ... />
```

### Sidebar.tsx (Line 159)
```jsx
<img src="/assets/logo.png" ... />
```

---

## After Renaming - What Happens

### Automatically ✓
- All auth pages will show images
- Logo will appear in sidebar
- Illustrations will show on desktop
- Illustrations will hide on mobile
- Fallbacks will NOT appear (real images are now there)

### No Changes Needed
- No code modifications required
- No environment variables needed
- No additional configuration required

---

## Quick Rename Checklist

- [ ] Rename `speedlink icon.png` → `logo.png`
- [ ] Rename `login image.png` → `login-building.jpg`
- [ ] Rename `verify password.png` → `verification-illustration.png`
- [ ] Rename `reset password.png` → `reset-password-illustration.png`
- [ ] Rename `confirm reset password.jpg` → `reset-success-illustration.png`
- [ ] Rename `forgot password.jpg` → `forgot-password-illustration.png`
- [ ] Optimize `login-building.jpg` (compress from 2MB to <200KB)
- [ ] Restart dev server: `npm run dev`
- [ ] Test all pages show correct images
- [ ] Verify no 404 errors in console

---

## Expected Outcome

After renaming and optimizing:

```
public/assets/
├── logo.png (15 KB)
├── login-building.jpg (150 KB)
├── verification-illustration.png (40 KB)
├── reset-password-illustration.png (35 KB)
├── reset-success-illustration.png (38 KB)
└── forgot-password-illustration.png (28 KB)
─────────────────────────────────────
Total: ~306 KB ✓ Perfect!
```

All images will automatically appear throughout the application!

---

## Support

If you have trouble renaming:
1. Check exact filenames (spaces matter!)
2. Verify file location: `C:\Users\DELL\Desktop\S-ADMIN\public\assets\`
3. Restart dev server after renaming
4. Hard refresh browser

---

**Ready? Start renaming! It should take only 5 minutes.** ⏱️