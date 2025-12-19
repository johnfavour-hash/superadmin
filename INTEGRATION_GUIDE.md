# Authentication Integration Guide

## Quick Start

This guide helps backend developers integrate the SPEEDLINK authentication frontend with your backend API.

## 1. Login Integration

### Frontend Code Location
File: `pages/Login.tsx`

### Update the Login Handler
In `App.tsx`, modify the `handleLoginSuccess` function:

```typescript
const handleLoginSuccess = () => {
  // Replace mock with actual API call
  setIsLoggedIn(true);
  setActivePage("dashboard");
};
```

### Backend Requirements
**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "username": "string",
  "password": "string",
  "rememberMe": "boolean (optional)"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "string",
    "username": "string",
    "email": "string",
    "role": "admin"
  }
}
```

**Error Response (401/400):**
```json
{
  "success": false,
  "error": "Invalid credentials"
}
```

### Implementation
```typescript
const handleLoginSuccess = async () => {
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: username,
        password: password,
        rememberMe: rememberMe
      })
    });
    
    if (response.ok) {
      const data = await response.json();
      // Store token
      localStorage.setItem('authToken', data.token);
      setIsLoggedIn(true);
      setActivePage("dashboard");
    } else {
      setError("Invalid username or password");
    }
  } catch (error) {
    setError("Login failed. Please try again.");
  }
};
```

---

## 2. Forgot Password Integration

### Frontend Code Location
File: `pages/ForgotPassword.tsx`

### Backend Requirements
**Endpoint:** `POST /api/auth/forgot-password`

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Verification code sent to email",
  "expiresIn": 600
}
```

**Error Response (404/400):**
```json
{
  "success": false,
  "error": "Email not found"
}
```

### Implementation in App.tsx
```typescript
const handleSendCode = async (email: string) => {
  try {
    const response = await fetch('/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    
    if (response.ok) {
      setResetEmail(email);
      setAuthPage("verification");
    } else {
      // Show error in ForgotPassword component
    }
  } catch (error) {
    // Handle error
  }
};
```

---

## 3. Verification Code Integration

### Frontend Code Location
File: `pages/VerificationCode.tsx`

### Important Notes
- User enters 6-digit code sent to their email
- Code should expire after 10 minutes (600 seconds)
- Allow up to 3 attempts before locking
- Implement rate limiting (max 5 resend requests per hour)

### Backend Requirements
**Endpoint:** `POST /api/auth/verify-code`

**Request Body:**
```json
{
  "email": "user@example.com",
  "code": "123456"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "verified": true,
  "message": "Code verified"
}
```

**Error Response (400/401):**
```json
{
  "success": false,
  "error": "Invalid or expired code",
  "attemptsRemaining": 2
}
```

### Resend Code Endpoint
**Endpoint:** `POST /api/auth/resend-code`

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Code resent",
  "expiresIn": 600
}
```

### Implementation in App.tsx
```typescript
const handleCodeVerified = async (code: string) => {
  try {
    const response = await fetch('/api/auth/verify-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: resetEmail,
        code: code
      })
    });
    
    if (response.ok) {
      setAuthPage("reset-password");
    } else {
      // Show error
    }
  } catch (error) {
    // Handle error
  }
};
```

---

## 4. Reset Password Integration

### Frontend Code Location
File: `pages/ResetPassword.tsx`

### Password Requirements (Client-side)
- Minimum 8 characters
- At least one uppercase letter (A-Z)
- At least one lowercase letter (a-z)
- At least one number (0-9)

**Important:** Enforce same requirements on backend

### Backend Requirements
**Endpoint:** `POST /api/auth/reset-password`

**Request Body:**
```json
{
  "email": "user@example.com",
  "code": "123456",
  "newPassword": "SecurePass123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Password reset successfully"
}
```

**Error Response (400/401):**
```json
{
  "success": false,
  "error": "Invalid code or email"
}
```

### Implementation in App.tsx
```typescript
const handlePasswordReset = async (password: string) => {
  try {
    const response = await fetch('/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: resetEmail,
        code: verificationCode, // Store from verification step
        newPassword: password
      })
    });
    
    if (response.ok) {
      setAuthPage("reset-success");
    } else {
      // Show error
    }
  } catch (error) {
    // Handle error
  }
};
```

---

## 5. Logout Integration

### Frontend Code Location
Files: `components/Sidebar.tsx`, `components/Topbar.tsx`, `App.tsx`

### Backend Requirements
**Endpoint:** `POST /api/auth/logout`

**Request Headers:**
```
Authorization: Bearer <jwt_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

### Implementation in App.tsx
```typescript
const handleLogout = async () => {
  try {
    const token = localStorage.getItem('authToken');
    await fetch('/api/auth/logout', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    localStorage.removeItem('authToken');
    setIsLoggedIn(false);
    setAuthPage("login");
  } catch (error) {
    // Handle error but still logout locally
    localStorage.removeItem('authToken');
    setIsLoggedIn(false);
    setAuthPage("login");
  }
};
```

---

## 6. Token Management

### Store Token After Login
```typescript
localStorage.setItem('authToken', data.token);
```

### Use Token in Authenticated Requests
```typescript
const headers = {
  'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
  'Content-Type': 'application/json'
};

fetch('/api/dashboard', { headers });
```

### Handle Token Expiration
Add interceptor for 401 responses:
```typescript
if (response.status === 401) {
  localStorage.removeItem('authToken');
  setIsLoggedIn(false);
  setAuthPage("login");
}
```

---

## 7. Error Handling

### Common Error Scenarios

**Invalid Credentials (Login)**
- Status: 401 Unauthorized
- Show: "Invalid username or password"

**Email Not Found (Forgot Password)**
- Status: 404 Not Found
- Show: "Email address not found"

**Invalid/Expired Code**
- Status: 400 Bad Request
- Show: "Invalid or expired code. Please try again"

**Weak Password (Reset)**
- Status: 400 Bad Request
- Show: "Password does not meet requirements"

**Rate Limited**
- Status: 429 Too Many Requests
- Show: "Too many attempts. Please try again later"

---

## 8. Security Best Practices

### Frontend
✓ Validate passwords client-side before sending
✓ Clear sensitive data from memory after use
✓ Use HTTPS only in production
✓ Implement CSRF tokens for state-changing requests
✓ Never log sensitive data to console in production

### Backend
✓ Hash passwords with bcrypt or similar (min 10 rounds)
✓ Validate passwords on server-side
✓ Enforce rate limiting (5 login attempts per IP per 15 min)
✓ Set code expiration (10 minutes)
✓ Implement CORS properly
✓ Use HTTPS/TLS for all endpoints
✓ Validate and sanitize all inputs
✓ Implement JWT token rotation
✓ Use secure session cookies (HttpOnly, Secure, SameSite flags)

---

## 9. API Endpoint Summary

| Action | Method | Endpoint | Requires Auth |
|--------|--------|----------|---------------|
| Login | POST | `/api/auth/login` | No |
| Forgot Password | POST | `/api/auth/forgot-password` | No |
| Verify Code | POST | `/api/auth/verify-code` | No |
| Resend Code | POST | `/api/auth/resend-code` | No |
| Reset Password | POST | `/api/auth/reset-password` | No |
| Logout | POST | `/api/auth/logout` | Yes |

---

## 10. Testing Checklist

### Login Tests
- [ ] Valid credentials → Success
- [ ] Invalid username → Error
- [ ] Invalid password → Error
- [ ] Remember me saves preference
- [ ] Password visibility toggle works

### Forgot Password Tests
- [ ] Valid email → Code sent
- [ ] Invalid email → Error
- [ ] Email not in system → Error

### Verification Tests
- [ ] Valid code → Verified
- [ ] Invalid code → Error
- [ ] Expired code → Error
- [ ] Resend code works
- [ ] Auto-focus between fields works

### Reset Password Tests
- [ ] Password meets requirements → Success
- [ ] Password too short → Error
- [ ] Password without uppercase → Error
- [ ] Password without number → Error
- [ ] Passwords don't match → Error

### General Tests
- [ ] Logout works from sidebar
- [ ] Logout works from topbar (desktop)
- [ ] Session timeout triggers re-login
- [ ] Invalid token redirects to login
- [ ] Mobile responsive
- [ ] Error messages display correctly

---

## 11. Environment Configuration

### Add to .env
```
VITE_API_BASE_URL=http://localhost:3000/api
VITE_TOKEN_STORAGE_KEY=authToken
VITE_CODE_EXPIRY_SECONDS=600
```

### Use in Frontend
```typescript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const response = await fetch(`${API_BASE_URL}/auth/login`, {...});
```

---

## 12. Troubleshooting

### "CORS error on login"
- Check backend CORS configuration
- Ensure credentials mode is set: `credentials: 'include'`

### "Token not persisting"
- Verify localStorage is not disabled
- Check browser privacy settings
- Ensure token is being saved correctly

### "Code expires too quickly"
- Backend should set expiration to 10 minutes (600 seconds)
- Frontend timer counts down
- Server validates expiration on verification

### "Password validation mismatch"
- Ensure frontend and backend validation rules match
- Both should require: 8+ chars, uppercase, lowercase, number

---

## Support & Questions

For integration issues or questions:
1. Check the AUTHENTICATION_FLOW.md for detailed component documentation
2. Review example implementations above
3. Ensure all API endpoints are implemented
4. Verify error response formats match expectations
5. Test with tools like Postman before frontend integration

---

## Next Steps

1. Implement all API endpoints on backend
2. Update handler functions in `App.tsx`
3. Test authentication flow end-to-end
4. Implement token refresh mechanism
5. Add session timeout handling
6. Deploy and monitor for issues