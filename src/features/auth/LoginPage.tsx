import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { LoginButton } from './LoginButton';
import { useAuth } from './auth-context';

const errorMessages: Record<string, string> = {
  auth_failed: 'Unable to sign in with Google right now.',
  missing_credential: 'Google did not return the credential required to continue.',
  missing_client_id: 'Google sign-in is not configured in this environment yet.'
};

export function LoginPage() {
  const [searchParams] = useSearchParams();
  const { authState, user } = useAuth();
  const nextPath = searchParams.get('next') || '/store';
  const error = searchParams.get('error');
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  if (authState !== 'refreshing' && authState !== 'authenticating' && user) {
    return <Navigate to={nextPath} replace />;
  }

  return (
    <section className="login-page">
      <div className="login-shell">
        <div className="login-copy">
          <h1 className="login-title">Log in or create your account in one step.</h1>
          <p className="login-lead">
            We use your Google name, email and profile picture for your Diguifi Studios profile.
          </p>

          <div className="login-highlights">
            <div className="login-highlight-card">
              <p>
                Sign in to keep your session active, access authenticated purchases and connect
                your account to future studio features.
              </p>
            </div>
          </div>
        </div>

        <div className="login-panel">
          <div className="login-card">
            <h2>Continue with Google</h2>
            <p>Use the same Google account to create or access your Diguifi Studios profile.</p>

            {googleClientId ? (
              <div className="login-button-wrap">
                <LoginButton nextPath={nextPath} text="Continue with Google" />
              </div>
            ) : (
              <p className="status-banner">
                {errorMessages.missing_client_id}
              </p>
            )}

            {error ? <p className="status-banner">{errorMessages[error] ?? 'Authentication failed.'}</p> : null}

            <p className="login-privacy-note">
              Signing in here does not enable Limas War backups. You can choose that separately
              in the game. <Link to="/privacy/">Privacy Policy</Link> · <Link to="/terms/">Terms of Service</Link>
            </p>

            <div className="login-links">
              <Link to="/">Back to portfolio</Link>
              <Link to="/store">Open store</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
