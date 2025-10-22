import { useState, useEffect, useCallback } from 'react';
import { GOOGLE_CLIENT_ID } from '../config';

// Define global google type to avoid TypeScript errors
declare global {
  interface Window {
    google: any;
  }
}

let tokenClient: any = null;

export const useGoogleAuth = () => {
  const [isInitialized, setInitialized] = useState(false);
  const [isSignedIn, setSignedIn] = useState(false);
  const [user, setUser] = useState<any | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const initializeClients = useCallback(() => {
    // Initialize the OAuth 2.0 token client from Google Identity Services.
    tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: 'https://www.googleapis.com/auth/gmail.send https://www.googleapis.com/auth/userinfo.profile',
      callback: '', // This will be handled by the promise-based flow in getAccessToken
    });
    setInitialized(true);
  }, []);

  useEffect(() => {
    // Poll to see if the Google Identity Services script has loaded.
    const checkGsiReady = () => {
      if (window.google?.accounts?.oauth2) {
        initializeClients();
      } else {
        setTimeout(checkGsiReady, 100);
      }
    };
    checkGsiReady();
  }, [initializeClients]);

  const getAccessToken = useCallback((): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (!tokenClient) {
        return reject(new Error('Google Auth client not initialized.'));
      }
      
      // Request an access token.
      tokenClient.requestAccessToken({
        prompt: user ? '' : 'consent', // Only prompt for consent if user is not already signed in.
        callback: (response: any) => {
          if (response.error) {
            return reject(new Error(response.error_description || 'Error getting access token.'));
          }

          setAccessToken(response.access_token);
          
          // Fetch user info with the new token.
          fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: { 'Authorization': `Bearer ${response.access_token}` }
          })
          .then(res => res.json())
          .then(data => {
            setUser(data);
            setSignedIn(true);
            resolve(response.access_token);
          })
          .catch(err => reject(err));
        },
      });
    });
  }, [user]);

  const signOut = useCallback(() => {
    if (accessToken) {
      window.google.accounts.oauth2.revoke(accessToken, () => {
        setAccessToken(null);
        setSignedIn(false);
        setUser(null);
      });
    }
  }, [accessToken]);

  return { isInitialized, isSignedIn, user, getAccessToken, signOut };
};