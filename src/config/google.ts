// ===========================================
// Google OAuth Configuration
// ===========================================

export const GOOGLE_CONFIG = {
  // Your Google Client ID
  clientId: '337902143475-t8bp6eq79cv8bce4abp4ptqfdjjb02vm.apps.googleusercontent.com',
  
  // OAuth endpoints
  authEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
  tokenEndpoint: 'https://oauth2.googleapis.com/token',
  userInfoEndpoint: 'https://www.googleapis.com/oauth2/v3/userinfo',
  
  // Scopes
  scopes: ['openid', 'email', 'profile'],
  
  // Redirect URI (update for production)
  redirectUri: typeof window !== 'undefined' ? `${window.location.origin}/auth/callback` : '',
};

// Google Sign-In initialization
export const initializeGoogleSignIn = (): Promise<any> => {
  return new Promise((resolve, reject) => {
    // Load Google Identity Services script
    if (document.getElementById('google-signin-script')) {
      resolve(window.google);
      return;
    }

    const script = document.createElement('script');
    script.id = 'google-signin-script';
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (window.google) {
        resolve(window.google);
      } else {
        reject(new Error('Google Sign-In failed to load'));
      }
    };
    script.onerror = () => reject(new Error('Failed to load Google Sign-In'));
    document.head.appendChild(script);
  });
};

// Handle Google credential response
export const handleGoogleCredential = async (credential: string): Promise<any> => {
  try {
    // Decode the JWT token from Google
    const payload = JSON.parse(atob(credential.split('.')[1]));
    
    return {
      googleId: payload.sub,
      email: payload.email,
      name: payload.name,
      avatarUrl: payload.picture,
      emailVerified: payload.email_verified,
    };
  } catch (error) {
    console.error('Failed to decode Google credential:', error);
    throw error;
  }
};

// Declare global Google types
declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: any) => void;
          prompt: (callback?: (notification: any) => void) => void;
          renderButton: (element: HTMLElement, config: any) => void;
          revoke: (hint: string, callback: () => void) => void;
        };
      };
    };
  }
}
