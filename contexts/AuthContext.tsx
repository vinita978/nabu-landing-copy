import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { GoogleIdentityAuth } from "../utils/googleAuth";
import { frontendErrorHandler } from "../lib/frontendErrorHandler";

interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: any;
  error: string | null;
}

interface AuthContextType extends AuthState {
  login: () => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Initialize Google Auth only on client side
let googleAuth: GoogleIdentityAuth | null = null;

const initGoogleAuth = () => {
  if (typeof window !== 'undefined' && !googleAuth) {
    // Check if we have a valid Google Client ID
    // Try both NEXT_PUBLIC_ and regular env var for compatibility
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID;
    
    if (!clientId || clientId === 'your-google-client-id.apps.googleusercontent.com') {
      console.error('❌ Google Client ID not configured. Please set NEXT_PUBLIC_GOOGLE_CLIENT_ID in .env file');
      console.error('Current env vars:', {
        NEXT_PUBLIC_GOOGLE_CLIENT_ID: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
        GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID
      });
      return null;
    }

    console.log('✅ Google Client ID found:', clientId.substring(0, 20) + '...');

    googleAuth = new GoogleIdentityAuth({
      clientId: clientId,
      redirectUri: `${window.location.origin}/checkout`,
      scopes: ["openid", "email", "profile"]
    });
  }
  return googleAuth;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    isLoading: true,
    user: null,
    error: null,
  });

  // Check for OAuth callback on mount
  useEffect(() => {
    const handleCallback = async () => {
      // Only run on client side
      if (typeof window === 'undefined') {
        setAuthState((prev) => ({ ...prev, isLoading: false }));
        return;
      }

      const urlParams = new URLSearchParams(window.location.search);
      
      // Google Identity Services doesn't use traditional OAuth callbacks
      // Just clear any old OAuth session data and check for existing token
      sessionStorage.removeItem("oauth_state");
      sessionStorage.removeItem("oauth_code_verifier");
      
      // Check if we have an existing token to validate
      const existingToken = sessionStorage.getItem("access_token");
      if (existingToken) {
        try {
          console.log("Validating existing Google token...");
          setAuthState((prev) => ({ ...prev, isLoading: true, error: null }));

          const googleAuthInstance = initGoogleAuth();
          if (!googleAuthInstance) {
            throw new Error("Google Auth not initialized");
          }

          const userInfo = await googleAuthInstance.validateToken(existingToken);
          if (!userInfo) {
            // Token is invalid, remove it
            sessionStorage.removeItem("access_token");
            setAuthState((prev) => ({ ...prev, isLoading: false }));
            return;
          }

          console.log("Google token validation successful:", { userInfo });

          setAuthState({
            isAuthenticated: true,
            isLoading: false,
            user: userInfo,
            error: null,
          });

          // Clean URL of any OAuth parameters
          window.history.replaceState(
            {},
            document.title,
            window.location.pathname
          );
        } catch (error) {
          console.error("OAuth callback error:", error);
          
          // If it's a state parameter issue, clear the URL and provide helpful message
          if (error instanceof Error && error.message.includes("state parameter")) {
            // Clear the URL of OAuth parameters
            window.history.replaceState(
              {},
              document.title,
              window.location.pathname
            );
            
            setAuthState({
              isAuthenticated: false,
              isLoading: false,
              user: null,
              error: "Authentication session expired. Please try signing in again.",
            });
          } else {
            setAuthState({
              isAuthenticated: false,
              isLoading: false,
              user: null,
              error:
                error instanceof Error ? error.message : "Authentication failed",
            });
          }
        }
      } else {
        // No existing token, user needs to sign in
        setAuthState((prev) => ({ ...prev, isLoading: false }));
      }
    };

    handleCallback();
  }, []);

  const login = async () => {
    try {
      // Prevent multiple simultaneous login attempts
      if (authState.isLoading) {
        console.log("Login already in progress, ignoring duplicate request");
        return;
      }

      // Clear any existing auth data before starting new flow
      sessionStorage.removeItem("access_token");
      sessionStorage.removeItem("oauth_state");
      sessionStorage.removeItem("oauth_code_verifier");

      setAuthState((prev) => ({ ...prev, isLoading: true, error: null }));
      const googleAuthInstance = initGoogleAuth();
      if (!googleAuthInstance) {
        throw new Error("Google OAuth not configured. Please set GOOGLE_CLIENT_ID in .env file and restart server.");
      }
      
      // Use Google Identity Services for authentication
      const { access_token, userInfo } = await googleAuthInstance.startAuthFlow();
      
      // Store token and update state
      sessionStorage.setItem("access_token", access_token);
      setAuthState({
        isAuthenticated: true,
        isLoading: false,
        user: userInfo,
        error: null,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Login failed";
      
      // Handle authentication errors with centralized error handling
      frontendErrorHandler.handleGenericError(
        error instanceof Error ? error : new Error(errorMessage),
        { module: 'auth-context', operation: 'login' }
      );
      
      setAuthState((prev) => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
    }
  };

  const logout = () => {
    // Clean up all auth-related storage
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("oauth_state");
    sessionStorage.removeItem("oauth_code_verifier");
    
    setAuthState({
      isAuthenticated: false,
      isLoading: false,
      user: null,
      error: null,
    });
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
