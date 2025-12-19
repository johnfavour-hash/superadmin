# SPEEDLINK Admin Panel - Assets Guide

This guide outlines all image assets needed for the authentication flow and admin dashboard. All files should be placed in the `public/assets/` folder.

## Quick Reference

| Asset | Purpose | Dimensions | Format | Location |
|-------|---------|-----------|--------|----------|
| `logo.png` | Brand logo | 200×60px or 60×60px | PNG/SVG | Sidebar, Topbar |
| `login-building.jpg` | Login page background | 600×800px | JPG | Left side of Login |
| `forgot-password-illustration.png` | Forgot password visual | 400×400px | PNG | Left side (future) |
| `verification-illustration.png` | Code verification visual | 300×300px | PNG | Left side of Verification |
| `reset-password-illustration.png` | Password reset visual | 300×300px | PNG | Left side of Reset |
| `reset-success-illustration.png` | Success confirmation visual | 300×300px | PNG | Optional enhancement |

## Authentication Flow Assets

### 1. Login Page Background Image
- **Filename**: `login-building.jpg` or `login-building.png`
- **Purpose**: Professional building/office illustration for login page left side
- **Dimensions**: 600×800px (responsive, will scale down on smaller screens)
- **File Size**: Keep under 200KB for optimal performance
- **Display**: Desktop only (hidden on mobile/tablet)
- **Reference Path**: `/assets/login-building.jpg`
- **Current State**: Placeholder SVG (needs replacement)

### 2. Forgot Password Illustration
- **Filename**: `forgot-password-illustration.png`
- **Purpose**: Visual representation of password recovery process
- **Dimensions**: 400×400px
- **Format**: PNG with transparency recommended
- **Display**: Left side on desktop
- **Reference Path**: `/assets/forgot-password-illustration.png`
- **Current State**: Icon only, full illustration optional

### 3. Verification Code Illustration
- **Filename**: `verification-illustration.png`
- **Purpose**: Visual for 2FA/code verification step
- **Dimensions**: 300×300px
- **Format**: PNG with transparency
- **Display**: Left side on desktop (emoji placeholder currently)
- **Reference Path**: `/assets/verification-illustration.png`
- **Current State**: Emoji placeholder "✓"

### 4. Reset Password Illustration
- **Filename**: `reset-password-illustration.png`
- **Purpose**: Visual for password reset step
- **Dimensions**: 300×300px
- **Format**: PNG with transparency
- **Display**: Left side on desktop (emoji placeholder currently)
- **Reference Path**: `/assets/reset-password-illustration.png`
- **Current State**: Emoji placeholder "🔐"

### 5. Reset Success Illustration (Optional)
- **Filename**: `reset-success-illustration.png`
- **Purpose**: Success confirmation visual
- **Dimensions**: 300×300px
- **Format**: PNG with transparency
- **Display**: Centered on success page
- **Reference Path**: `/assets/reset-success-illustration.png`
- **Current State**: Inline SVG checkmark (functional but can be enhanced)

## Admin Dashboard Assets

### Logo
- **Filename**: `logo.png` or `logo.svg`
- **Purpose**: SPEEDLINK company branding
- **Dimensions**: 200×60px (rectangular) or 60×60px (square)
- **Format**: PNG or SVG
- **Display Locations**:
  - Sidebar header
  - Topbar (responsive)
  - Login page (optional)
- **Reference Path**: `/assets/logo.png`
- **Current State**: Text logo "S" (needs replacement)

## Directory Structure

```
public/
└── assets/
    ├── logo.png                           (or logo.svg)
    ├── login-building.jpg                 (or .png)
    ├── forgot-password-illustration.png
    ├── verification-illustration.png
    ├── reset-password-illustration.png
    └── reset-success-illustration.png
```

## How to Use Assets in Code

All images are referenced using absolute paths starting with `/assets/`:

### For Regular Image Elements
```jsx
<img src="/assets/logo.png" alt="SPEEDLINK Logo" />
```

### For Background Images
```jsx
style={{
  backgroundImage: 'url(/assets/login-building.jpg)',
  backgroundSize: 'cover',
  backgroundPosition: 'center'
}}
```

### For Picture Element (Responsive)
```jsx
<picture>
  <source srcSet="/assets/logo.svg" type="image/svg+xml" />
  <img src="/assets/logo.png" alt="SPEEDLINK" />
</picture>
```

## Image Optimization Best Practices

1. **Compression**:
   - Use tools like TinyPNG, ImageOptim, or ImageMagick
   - Aim for smallest file size without quality loss
   - JPG for photos (quality 85-90%)
   - PNG for illustrations with transparency

2. **File Naming**:
   - Use lowercase with hyphens (kebab-case)
   - Be descriptive: `login-building.jpg` not `bg.jpg`
   - Include purpose if multiple variants exist

3. **Performance**:
   - Keep images under 200KB each
   - Consider WebP format for modern browsers (with fallback)
   - Lazy load dashboard illustrations if needed

4. **Responsive Images**:
   - Single 2x resolution works for most cases
   - Or use picture element for art direction

## Setup Instructions

1. **Prepare Your Images**:
   - Create or export images in the specified dimensions
   - Optimize/compress the files
   - Ensure proper format (PNG, JPG, SVG)

2. **Add to Project**:
   - Place all images in `public/assets/` folder
   - Name them exactly as specified above
   - No code changes needed

3. **Verify**:
   - Start the dev server: `npm run dev`
   - Navigate to each auth page to verify images appear
   - Check on different screen sizes (mobile, tablet, desktop)
   - Open browser DevTools to confirm no 404 errors

4. **Performance Check**:
   - Use DevTools Network tab to check file sizes
   - Verify images load quickly
   - Check Core Web Vitals are not negatively impacted

## Current Implementation Status

| Component | Image Used | Status | Improvement Needed |
|-----------|-----------|--------|-------------------|
| Login | SVG building + form | ✅ Works | Replace SVG with actual image |
| ForgotPassword | Icon only | ⚠️ Partial | Add full illustration |
| VerificationCode | Emoji "✓" | ⚠️ Partial | Replace with proper illustration |
| ResetPassword | Emoji "🔐" | ⚠️ Partial | Replace with proper illustration |
| ResetSuccess | SVG checkmark | ✅ Works | Optional: Replace with illustration |
| Sidebar/Topbar | Text "S" | ⚠️ Placeholder | Replace with actual logo |

## Color Palette Reference

For illustrations, consider using these brand colors:
- Primary: `#3B82F6` (Blue)
- Secondary: `#667eea` to `#764ba2` (Purple gradient)
- Success: `#10b981` (Green)
- Error: `#ef4444` (Red)
- Background: `#F9FAFB` (Light Gray)

## Future Enhancements

1. **Dark Mode Support**:
   - Create dark mode versions of illustrations
   - Use different image path based on theme setting

2. **Localization**:
   - Consider creating locale-specific variations
   - Store in subfolders: `/assets/en/`, `/assets/es/`, etc.

3. **CDN Hosting**:
   - For production, consider hosting images on CDN
   - Update asset paths to CDN URLs
   - Improves load times and reduces server bandwidth

4. **WebP Support**:
   - Create WebP versions for modern browsers
   - Use picture element with format fallback
   - Reduces file size by ~25-30%

## Troubleshooting

### Images Not Displaying
- Check browser DevTools Network tab for 404 errors
- Verify file names match exactly (case-sensitive on Linux/Mac)
- Ensure files are in `public/assets/` folder
- Clear browser cache and restart dev server

### Images Look Blurry
- Check image resolution (should be at least 1.5-2x the display size)
- Use `image-rendering: crisp-edges` for pixel art
- Consider using SVG for vector graphics

### Large File Sizes
- Compress images using TinyPNG or similar
- Use JPG for photographs instead of PNG
- Consider progressive JPEG for large images
- Remove unnecessary metadata from images

## Support

For questions about asset optimization or implementation:
1. Check the INTEGRATION_GUIDE.md for API-related assets
2. Review AUTHENTICATION_FLOW.md for flow-specific styling
3. Refer to component source code for exact dimensions

---

**Last Updated**: 2024
**Version**: 1.0