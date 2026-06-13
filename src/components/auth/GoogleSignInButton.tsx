import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { GOOGLE_CONFIG, initializeGoogleSignIn, handleGoogleCredential } from '../../config/google';
import useStore from '../../store/useStore';

interface GoogleSignInButtonProps {
  referralCode?: string;
  text?: 'signin' | 'signup';
}

export default function GoogleSignInButton({ referralCode, text = 'signin' }: GoogleSignInButtonProps) {
  const navigate = useNavigate();
  const { loginWithGoogle } = useStore();
  const buttonRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initGoogle = async () => {
      try {
        const google = await initializeGoogleSignIn();
        
        google.accounts.id.initialize({
          client_id: GOOGLE_CONFIG.clientId,
          callback: async (response: any) => {
            setIsLoading(true);
            setError('');
            
            try {
              const userInfo = await handleGoogleCredential(response.credential);
              
              if (!userInfo.emailVerified) {
                setError('Please use a verified Google account');
                setIsLoading(false);
                return;
              }

              // Login with Google - requires real verified Google ID
              const success = loginWithGoogle(
                userInfo.email,
                userInfo.name,
                userInfo.avatarUrl,
                referralCode,
                userInfo.googleId
              );

              if (success) {
                navigate('/dashboard');
              } else {
                setError('Authentication failed. Please try again.');
              }
            } catch (err) {
              setError('Google authentication failed');
            }
            
            setIsLoading(false);
          },
          auto_select: false,
          cancel_on_tap_outside: true,
        });

        // Render the button
        if (buttonRef.current) {
          google.accounts.id.renderButton(buttonRef.current, {
            type: 'standard',
            theme: 'outline',
            size: 'large',
            text: text === 'signin' ? 'signin_with' : 'signup_with',
            shape: 'rectangular',
            logo_alignment: 'left',
            width: '100%',
          });
        }

        setIsInitialized(true);
      } catch (err) {
        console.error('Google Sign-In initialization failed:', err);
        setError('Google Sign-In unavailable');
      }
    };

    initGoogle();
  }, [text, referralCode, loginWithGoogle, navigate]);

  if (error) {
    return (
      <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
        {error}
      </div>
    );
  }

  return (
    <div className="relative">
      {!isInitialized && (
        <div className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium">
          <Loader2 className="w-5 h-5 animate-spin" />
          Loading Google Sign-In...
        </div>
      )}
      <div 
        ref={buttonRef} 
        className={`w-full ${!isInitialized ? 'hidden' : ''}`}
        style={{ minHeight: '44px' }}
      />
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-xl">
          <Loader2 className="w-5 h-5 animate-spin text-white" />
        </div>
      )}
    </div>
  );
}
