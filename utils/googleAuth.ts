// Google Identity Services OAuth2 with PKCE implementation
export class GoogleIdentityAuth {
  private clientId: string;
  private redirectUri: string;
  private scopes: string[];

  constructor(config: {
    clientId: string;
    redirectUri: string;
    scopes: string[];
  }) {
    this.clientId = config.clientId;
    this.redirectUri = config.redirectUri;
    this.scopes = config.scopes;
  }

  // Generate a cryptographically secure random string
  private generateRandomString(length: number): string {
    const array = new Uint8Array(length);
    crypto.getRandomValues(array);
    return Array.from(array, byte => String.fromCharCode(byte))
      .join('')
      .replace(/[^\w-]/g, '')
      .substring(0, length);
  }

  // Generate PKCE code verifier and challenge
  private async generatePKCE(): Promise<{ codeVerifier: string; codeChallenge: string }> {
    const codeVerifier = this.generateRandomString(128);
    const encoder = new TextEncoder();
    const data = encoder.encode(codeVerifier);
    const digest = await crypto.subtle.digest('SHA-256', data);
    const codeChallenge = btoa(String.fromCharCode(...new Uint8Array(digest)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');
    
    return { codeVerifier, codeChallenge };
  }

  // Start the OAuth flow using Google Identity Services
  async startAuthFlow(): Promise<{ access_token: string; userInfo: any }> {
    return new Promise((resolve, reject) => {
      // Load Google Identity Services if not already loaded
      if (typeof window.google === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://accounts.google.com/gsi/client';
        script.onload = () => this.initializeAuth(resolve, reject);
        script.onerror = () => reject(new Error('Failed to load Google Identity Services'));
        document.head.appendChild(script);
      } else {
        this.initializeAuth(resolve, reject);
      }
    });
  }

  private initializeAuth(
    resolve: (value: { access_token: string; userInfo: any }) => void,
    reject: (reason: any) => void
  ) {
    try {
      // Initialize the OAuth2 client
      const client = window.google.accounts.oauth2.initTokenClient({
        client_id: this.clientId,
        scope: this.scopes.join(' '),
        callback: async (response: any) => {
          try {
            if (response.error) {
              reject(new Error(`OAuth error: ${response.error}`));
              return;
            }

            // Get user info using the access token
            const userInfo = await this.getUserInfo(response.access_token);
            resolve({
              access_token: response.access_token,
              userInfo: userInfo
            });
          } catch (error) {
            reject(error);
          }
        },
      });

      // Request access token
      client.requestAccessToken();
    } catch (error) {
      reject(error);
    }
  }

  // Get user information using the access token
  private async getUserInfo(accessToken: string): Promise<any> {
    const response = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch user info');
    }

    return response.json();
  }

  // Validate an existing token
  async validateToken(accessToken: string): Promise<any | null> {
    try {
      const response = await fetch(`https://www.googleapis.com/oauth2/v1/tokeninfo?access_token=${accessToken}`);
      
      if (!response.ok) {
        return null;
      }

      const tokenInfo = await response.json();
      
      // Check if token is valid and not expired
      if (tokenInfo.error || tokenInfo.expires_in <= 0) {
        return null;
      }

      // Get user info if token is valid
      return await this.getUserInfo(accessToken);
    } catch (error) {
      console.error('Token validation error:', error);
      return null;
    }
  }
}

// Extend Window interface for Google Identity Services
declare global {
  interface Window {
    google: {
      accounts: {
        oauth2: {
          initTokenClient: (config: any) => any;
        };
      };
    };
  }
}
