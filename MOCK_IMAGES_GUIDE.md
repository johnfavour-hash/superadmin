# Mock Images Guide

## Overview

The authentication system uses SVG mock images and emoji placeholders that are embedded directly in the components. This guide explains how to replace them with actual images when you receive them from your designer.

## Current Mock Images

### 1. Login Page Background (Left Side)

**Current Implementation:**
- SVG gradient background with building icon emoji (🏢)
- Located in: `pages/Login.tsx`
- SVG embedded directly in the component

**To Replace with Actual Image:**

1. Save your actual building image to: `public/assets/building.jpg`

2. Update the Login component's left side div:

```typescript
// BEFORE (current):
backgroundImage: `
  linear-gradient(rgba(59, 130, 246, 0.3), rgba(30, 64, 175, 0.3)),
  url('data:image/svg+xml;utf8,...')
`

// AFTER (with actual image):
backgroundImage: `
  linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)),
  url('/assets/building.jpg')
`,
backgroundSize: "cover",
backgroundPosition: "center",
```

### 2. Forgot Password Page Illustration (Left Side)

**Current Implementation:**
- Emoji placeholder (😕)
- Located in: `pages/ForgotPassword.tsx`

**To Replace with Actual Image:**

1. Save your actual illustration to: `public/assets/forgot-password.svg` or `.png`

2. Replace the emoji with:

```typescript
// BEFORE:
<div style={{ fontSize: "120px", textAlign: "center" }}>
  😕
</div>

// AFTER:
<img
  src="/assets/forgot-password.svg"
  alt="Forgot Password"
  style={{
    width: "300px",
    height: "300px",
    objectFit: "contain",
  }}
/>
```

### 3. Verification Code Page Illustration (Left Side)

**Current Implementation:**
- Checkmark emoji (✓)
- Located in: `pages/VerificationCode.tsx`

**To Replace with Actual Image:**

1. Save your actual illustration to: `public/assets/verification.svg` or `.png`

2. Replace the emoji with:

```typescript
// BEFORE:
<div style={{ fontSize: "100px" }}>
  ✓
</div>

// AFTER:
<img
  src="/assets/verification.svg"
  alt="Verification"
  style={{
    width: "300px",
    height: "300px",
    objectFit: "contain",
  }}
/>
```

### 4. Reset Password Page Illustration (Left Side)

**Current Implementation:**
- Lock emoji (🔐)
- Located in: `pages/ResetPassword.tsx`

**To Replace with Actual Image:**

1. Save your actual illustration to: `public/assets/reset-password.svg` or `.png`

2. Replace the emoji with:

```typescript
// BEFORE:
<div style={{ fontSize: "120px", textAlign: "center" }}>
  🔐
</div>

// AFTER:
<img
  src="/assets/reset-password.svg"
  alt="Reset Password"
  style={{
    width: "300px",
    height: "300px",
    objectFit: "contain",
  }}
/>
```

### 5. Success Page Icon

**Current Implementation:**
- Checkmark inside blue circle with green background
- Located in: `pages/ResetSuccess.tsx`

**To Replace with Actual Image:**

The success page uses SVG checkmark which is inline. If you want to replace it:

```typescript
// BEFORE (current SVG):
<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2">
  <polyline points="20 6 9 17 4 12"></polyline>
</svg>

// AFTER (with image):
<img
  src="/assets/success-check.png"
  alt="Success"
  style={{
    width: "60px",
    height: "60px",
    objectFit: "contain",
  }}
/>
```

## File Structure for Images

Create this structure in your `public` folder:

```
public/
├── assets/
│   ├── building.jpg              (Login page background)
│   ├── forgot-password.svg       (Forgot password illustration)
│   ├── verification.svg          (Verification code illustration)
│   ├── reset-password.svg        (Reset password illustration)
│   ├── success-check.png         (Success checkmark icon)
│   └── logo.png                  (Company logo - if needed)
```

## Image Specifications

### Building Image (Login Page)
- **Size:** 1920x1080px or higher for desktop
- **Format:** JPG or PNG
- **Aspect Ratio:** 16:9 or flexible
- **Usage:** Full background on left side of login page

### Illustration Images (Forgot Password, Verification, Reset Password)
- **Size:** 400x400px to 600x600px
- **Format:** SVG (recommended) or PNG
- **Background:** Transparent background
- **Usage:** Left side illustration on medium/large screens
- **Hidden on:** Mobile devices (width < 1024px)

### Success Checkmark Icon
- **Size:** 60x60px
- **Format:** PNG or SVG
- **Color:** Green (#059669) or match your brand
- **Background:** Optional (can use transparent)

## How to Update Each Page

### Login Page (`pages/Login.tsx`)

Find this section around line 50-60:
```typescript
{/* Left Side - Building Image Background */}
{window.innerWidth > 1024 && (
  <div
    style={{
      flex: 1,
      backgroundImage: `linear-gradient(...),
        url('data:image/svg+xml;utf8,...')`
```

Replace with:
```typescript
{/* Left Side - Building Image Background */}
{window.innerWidth > 1024 && (
  <div
    style={{
      flex: 1,
      backgroundImage: "url('/assets/building.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    {/* You can remove the emoji placeholder div */}
  </div>
)}
```

### Forgot Password Page (`pages/ForgotPassword.tsx`)

Find this section:
```typescript
<div style={{ fontSize: "120px", textAlign: "center" }}>
  😕
</div>
```

Replace with:
```typescript
<img
  src="/assets/forgot-password.svg"
  alt="Forgot Password Illustration"
  style={{
    width: "100%",
    maxWidth: "300px",
    height: "auto",
    objectFit: "contain",
  }}
/>
```

### Verification Code Page (`pages/VerificationCode.tsx`)

Find this section:
```typescript
<div style={{ width: "200px", height: "200px", ... }}>
  ✓
</div>
```

Replace with:
```typescript
<img
  src="/assets/verification.svg"
  alt="Verification Illustration"
  style={{
    width: "200px",
    height: "200px",
    objectFit: "contain",
  }}
/>
```

### Reset Password Page (`pages/ResetPassword.tsx`)

Find this section:
```typescript
<div style={{ fontSize: "120px", textAlign: "center" }}>
  🔐
</div>
```

Replace with:
```typescript
<img
  src="/assets/reset-password.svg"
  alt="Reset Password Illustration"
  style={{
    width: "100%",
    maxWidth: "300px",
    height: "auto",
    objectFit: "contain",
  }}
/>
```

### Success Page (`pages/ResetSuccess.tsx`)

The SVG checkmark is already nice but if you want to replace:

Find this section:
```typescript
<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2">
  <polyline points="20 6 9 17 4 12"></polyline>
</svg>
```

Replace with:
```typescript
<img
  src="/assets/success-check.png"
  alt="Success Checkmark"
  style={{
    width: "60px",
    height: "60px",
    objectFit: "contain",
  }}
/>
```

## Logo Placement

If you need to add a logo in the login form:

In `pages/Login.tsx`, find the logo section:
```typescript
{/* Logo Icon */}
<div style={{ textAlign: "center", marginBottom: "32px" }}>
  <div style={{ ... }}>
    S
  </div>
</div>
```

Replace with:
```typescript
{/* Logo Section */}
<div style={{ textAlign: "center", marginBottom: "32px" }}>
  <img
    src="/assets/logo.png"
    alt="Company Logo"
    style={{
      height: "50px",
      marginBottom: "12px",
      objectFit: "contain",
    }}
  />
</div>
```

## Responsive Image Handling

The images are already hidden on mobile (< 1024px) using `display: window.innerWidth > 1024 ? "block" : "none"`. This is correct and shows the form full-width on mobile.

If you want to show a different illustration on mobile, add:

```typescript
{/* For tablets/large screens */}
{window.innerWidth > 768 && (
  <img src="/assets/illustration.svg" alt="..." />
)}

{/* For mobile only */}
{window.innerWidth <= 768 && (
  <img src="/assets/mobile-illustration.svg" alt="..." />
)}
```

## Testing Image Integration

1. Copy your images to `public/assets/` folder
2. Update the component paths as shown above
3. Run `npm run dev`
4. Check that images load correctly at different screen sizes
5. Verify image sizes are optimized (< 500KB each)

## Performance Tips

1. **Optimize images:** Use tools like TinyPNG or ImageOptim
2. **Use WebP format:** Modern browsers support WebP for smaller files
3. **Responsive images:** Consider using different sizes for different devices
4. **Lazy loading:** Add `loading="lazy"` to img tags (optional)

```typescript
<img
  src="/assets/building.jpg"
  alt="Building"
  loading="lazy"
  style={{ ... }}
/>
```

## Browser Support

- All modern browsers support JPG, PNG, SVG, and WebP
- For old browsers (IE11), use PNG fallback
- SVG is recommended for illustrations (scalable, smaller file size)

## Common Issues & Solutions

### Issue: Image not showing
**Solution:** 
- Check path is correct: `/assets/filename.ext`
- Ensure file is in `public/assets/` folder
- Check browser console for 404 errors
- Clear browser cache (Ctrl+Shift+Delete)

### Issue: Image too large
**Solution:**
- Optimize image before uploading
- Use appropriate image format (SVG for icons, JPG for photos)
- Set max-width/max-height in CSS

### Issue: Image distorted
**Solution:**
- Use `objectFit: "contain"` to preserve aspect ratio
- Use `objectFit: "cover"` for background images
- Ensure image dimensions match expected aspect ratio

## Quick Checklist

- [ ] Save all images to `public/assets/` folder
- [ ] Update image paths in each component
- [ ] Test on desktop (> 1024px width)
- [ ] Test on tablet (768px - 1024px)
- [ ] Test on mobile (< 768px)
- [ ] Verify images load without errors
- [ ] Check image quality and sizing
- [ ] Optimize file sizes
- [ ] Test on different browsers
- [ ] Update this guide with final image locations

## Next Steps

1. Receive final images from designer
2. Place them in `public/assets/` folder
3. Update component paths as described
4. Test thoroughly across devices
5. Deploy to production

---

**Last Updated:** 2024
**Status:** Ready for Image Integration