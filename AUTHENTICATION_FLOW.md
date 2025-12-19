# Authentication Flow Documentation

## Overview

The S-ADMIN application now includes a complete authentication and password recovery system. This document outlines the authentication flow, components, and how to integrate them with your backend.

## Authentication Pages

### 1. **Login Page** (`pages/Login.tsx`)
The main entry point for user authentication.

**Features:**
- Username/Password input fields
- Password visibility toggle
- Remember me checkbox
- Forgot password link
- Loading states and error handling
- Responsive design for mobile and desktop

**Props:**
```typescript
interface LoginProps {
  onLoginSuccess?: () => void;
  onForgotPasswordClick?: () => void;
}
```

**Usage:**
```typescript
<Login
  onLoginSuccess={() => navigateToDashboard()}
  onForgotPasswordClick={() => navigateToForgotPassword()}
/>
```

### 2. **Forgot Password Page** (`pages/ForgotPassword.tsx`)
Allows users to request a password reset by entering their email address.

**Features:**
- Email input validation
- Send code button
- Back to login link
- Error handling
- Loading states

**Props:**
```typescript
interface ForgotPasswordProps {
  onCodeSent?: (email: string) => void;
  onBackClick?: () => void;
}
```

**Usage:**
```typescript
<ForgotPassword
  onCodeSent={(email) => goToVerification(email)}
  onBackClick={() => goToLogin()}
/>
```

### 3. **Verification Code Page** (`pages/VerificationCode.tsx`)
User enters the 6-digit code sent to their email.

**Features:**
- 6-digit code input with auto-focus between fields
- Resend code functionality with countdown timer
- Code validation
- Error handling
- Responsive input fields

**Props:**
```typescript
interface VerificationCodeProps {
  email?: string;
  onCodeVerified?: (code: string) => void;
  onResendCode?: () => void;
}
```

**Usage:**
```typescript
<VerificationCode
  email="user@example.com"
  onCodeVerified={(code) => goToResetPassword(code)}
  onResendCode={() => resendVerificationCode()}
/>
```

### 4. **Reset Password Page** (`pages/ResetPassword.tsx`)
User sets a new password with validation requirements.

**Features:**
- New password input with visibility toggle
- Confirm password input with visibility toggle
- Password strength validation
  - Minimum 8 characters
  - At least one uppercase letter
  - At least one lowercase letter
  - At least one number
- Error handling and validation messages
- Loading states

**Props:**
```typescript
interface ResetPasswordProps {
  onPasswordReset?: (password: string) => void;
}
```

**Usage:**
```typescript
<ResetPassword
  onPasswordReset={(password) => goToSuccess(password)}
/>
```

### 5. **Reset Success Page** (`pages/ResetSuccess.tsx`)
Confirmation page after successful password reset.

**Features:**
- Success message
- Continue button
- Responsive design

**Props:**
```typescript
interface ResetSuccessProps {
  onContinue?: () => void;
}
```

**Usage:**
```typescript
<ResetSuccess
  onContinue={() => goToLogin()}
/>
```

## Authentication Flow in App.tsx

The main `App.tsx` component manages the authentication state and flow:

```typescript
type AuthPage = 
  | "login" 
  | "forgot-password" 
  | "verification" 
  | "reset-password" 
  | "reset-success";

const [isLoggedIn, setIsLoggedIn] = useState(false);
const [authPage, setAuthPage] = useState<AuthPage>("login");
const [resetEmail, setResetEmail] = useState("");
```

### State Management

- **isLoggedIn**: Boolean flag to determine if user is authenticated
- **authPage**: Current authentication page being displayed
- **resetEmail**: Email address used in the password reset flow (stored for verification page)

### Navigation Flow

```
Login
  ↓ (Forgot Password clicked)
Forgot Password
  ↓ (Send Code)
Verification Code
  ↓ (Code Verified)
Reset Password
  ↓ (Password Set)
Reset Success
  ↓ (Continue)
Login (back to login page)

OR

Login (Success)
  ↓
Dashboard (main app)
  ↓ (Logout from Sidebar/Topbar)
Login
```

## Component Integration with Backend

### API Endpoints Required

1. **POST /auth/login**
   ```json
   {
     "username": "string",
     "password": "string"
   }
   ```
   Response: `{ token: string, user: {...} }`

2. **POST /auth/forgot-password**
   ```json
   {
     "email": "string"
   }
   ```
   Response: `{ message: string }`

3. **POST /auth/verify-code**
   ```json
   {
     "email": "string",
     "code": "string"
   }
   ```
   Response: `{ valid: boolean }`

4. **POST /auth/reset-password**
   ```json
   {
     "email": "string",
     "newPassword": "string"
   }
   ```
   Response: `{ message: string }`

5. **POST /auth/logout**
   Response: `{ message: string }`

### Implementation Example

Update the relevant handlers in `App.tsx`:

```typescript
const handleLoginSuccess = async () => {
  try {
    // const response = await fetch('/api/auth/login', {...})
    setIsLoggedIn(true);
    setActivePage("dashboard");
  } catch (error) {
    // Handle error
  }
};

const handleSendCode = async (email: string) => {
  try {
    // const response = await fetch('/api/auth/forgot-password', {...})
    setResetEmail(email);
    setAuthPage("verification");
  } catch (error) {
    // Handle error
  }
};

const handleCodeVerified = async (code: string) => {
  try {
    // const response = await fetch('/api/auth/verify-code', {...})
    setAuthPage("reset-password");
  } catch (error) {
    // Handle error
  }
};

const handlePasswordReset = async (password: string) => {
  try {
    // const response = await fetch('/api/auth/reset-password', {...})
    setAuthPage("reset-success");
  } catch (error) {
    // Handle error
  }
};

const handleLogout = async () => {
  try {
    // const response = await fetch('/api/auth/logout', {...})
    setIsLoggedIn(false);
    setAuthPage("login");
  } catch (error) {
    // Handle error
  }
};
```

## Styling & Design

All authentication pages use:
- **Primary Color**: #3B82F6 (Blue)
- **Secondary Colors**: Grays (#6B7280, #E5E7EB, etc.)
- **Success Color**: #10B981 (Green)
- **Error Color**: #DC2626 (Red)
- **Border Radius**: 8-12px
- **Box Shadows**: Subtle shadows for depth
- **Responsive**: Mobile-first design that adapts to all screen sizes

## Logout Functionality

Logout is available in two places:

1. **Sidebar Sign Out Button**: Click the "Sign Out" button at the bottom of the sidebar
2. **Topbar User Profile**: Click the user profile section in the top-right (desktop view)

Both trigger the `handleLogout` function which:
- Clears authentication state
- Navigates back to login page
- Resets the email field

## Security Considerations

1. **Password Validation**: Enforced client-side and should be enforced server-side
2. **Code Expiration**: Should implement server-side expiration for verification codes
3. **Rate Limiting**: Implement rate limiting for login attempts and code generation
4. **HTTPS**: Always use HTTPS in production
5. **Token Management**: Store JWT tokens securely (HttpOnly cookies recommended)
6. **Session Management**: Implement proper session timeout and refresh token rotation

## Future Enhancements

1. Two-factor authentication (2FA)
2. Social login integration (Google, GitHub, etc.)
3. Remember device functionality
4. Login history and device management
5. Password strength indicator
6. Account lockout after failed attempts
7. Email verification on account creation
8. Biometric authentication (fingerprint/face ID)

## Testing

To test the authentication flow:

1. **Login Page**: Enter any username and password, click Login (currently mocked)
2. **Forgot Password**: Enter an email and click Send Code
3. **Verification**: Enter 6 digits (any digits work in mock mode)
4. **Reset Password**: Enter a password meeting requirements
5. **Success**: Click Continue to return to login

Note: The current implementation uses mock data. Connect to your backend API to use real authentication.

## Component Props Summary

| Component | Key Props | Required |
|-----------|-----------|----------|
| Login | onLoginSuccess, onForgotPasswordClick | No |
| ForgotPassword | onCodeSent, onBackClick | No |
| VerificationCode | email, onCodeVerified, onResendCode | No |
| ResetPassword | onPasswordReset | No |
| ResetSuccess | onContinue | No |

## File Structure

```
S-ADMIN/
├── pages/
│   ├── Login.tsx
│   ├── ForgotPassword.tsx
│   ├── VerificationCode.tsx
│   ├── ResetPassword.tsx
│   ├── ResetSuccess.tsx
│   ├── Dashboard.tsx
│   ├── University.tsx
│   ├── Subscription.tsx
│   └── Settings.tsx
├── components/
│   ├── Sidebar.tsx (with onLogout prop)
│   └── Topbar.tsx (with onLogout prop)
└── App.tsx (main auth flow controller)
```
