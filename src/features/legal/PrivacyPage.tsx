import { useSeo } from '../../shared/seo';

export function PrivacyPage() {
  useSeo({
    title: 'Privacy Policy',
    description: 'How Diguifi Studios handles accounts, purchases, website usage and Limas War game backups.',
    path: '/privacy/',
    keywords: ['diguifi privacy policy', 'diguifi studios privacy']
  });

  return (
    <div className="page-stack privacy-page">
      <section className="section-heading">
        <h1>Privacy Policy</h1>
        <p className="privacy-updated">Last updated: December 2026</p>
      </section>

      <div className="privacy-body">
        <section className="privacy-section">
          <h2>Overview</h2>
          <p>
            Diguifi Studios is committed to protecting your privacy. This policy explains what
            information we collect, how we use it, and what rights you have regarding your data.
            We do not run advertising trackers or sell your data to third parties.
          </p>
        </section>

        <section className="privacy-section">
          <h2>Information We Collect</h2>
          <p>
            When you sign in to the Diguifi Studios website with Google, we receive your <strong>name</strong>,{' '}
            <strong>email address</strong>, and <strong>profile picture</strong> from Google OAuth.
            We also store activity related to your use of the platform, such as purchases and
            order history.
          </p>
          <p>
            We do <strong>not</strong> collect payment information. All payment processing is
            handled securely by Stripe, and we never see or store your card details.
          </p>
        </section>

        <section className="privacy-section">
          <h2>How We Use Your Information</h2>
          <p>We use your studio website data for these purposes.</p>
          <ul>
            <li>Authenticate your identity and maintain your session</li>
            <li>Display your name and profile within the platform</li>
            <li>Associate purchases and orders with your account</li>
            <li>Send account-related notifications (e.g. purchase confirmations)</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h2>Authentication</h2>
          <p>
            The studio website uses Google OAuth for authentication. We do not store passwords. A secure session
            token is issued upon login, stored locally in your browser, and used to keep you
            signed in across visits.
          </p>
        </section>

        <section className="privacy-section">
          <h2>Cookies & Storage</h2>
          <p>
            The studio website stores a session token in your browser's local storage to maintain your login
            state. No advertising or tracking cookies are used.
          </p>
        </section>

        <section className="privacy-section">
          <h2>Limas War and Google Drive</h2>
          <p>
            You can play <a href="https://limaswar.diguifi.com/">Limas War</a> as a guest.
            The game server stores your progress. Your browser saves the credentials that
            let you return to your player. Anyone with those credentials can access that seat.
          </p>
          <p>
            If you sign in to the game with Google, we use your Google account identifier
            to keep local accounts separate. The game keeps the Google access token in
            memory and requests access only to its private app data folder in Google Drive.
            It cannot read your personal Drive files.
          </p>
          <p>
            To let you resume on another device, the game reads, saves and removes backups
            containing a session ID, player ID and reconnect secret. Your browser sends the
            credentials to the game server to resume play. We use Google data only to
            provide account separation and recovery. Guest seats are copied to Drive only
            when you select them. The guest copy remains on the original device.
          </p>
          <p>
            Signing out leaves local data and Drive backups in place. Choose ?Forget account
            on this device? to clear local account data. Unsynced access may be lost.
            When you quit a session while signed in, the game removes the matching backup
            after the server confirms your exit. If removal fails, reconnect and refresh
            backups to retry. You can revoke access in your{' '}
            <a href="https://myaccount.google.com/connections">Google Account</a>.
            Revoking access does not clear local data or delete existing backups.
          </p>
        </section>

        <section className="privacy-section">
          <h2>Data Sharing</h2>
          <p>
            We do not sell, trade, or share your personal information with third parties, except
            as required to operate the service (e.g. Stripe for payment processing). Stripe's
            privacy policy applies to data processed through their systems.
          </p>
        </section>

        <section className="privacy-section">
          <h2>Google Analytics</h2>
          <p>
            We use Google Analytics to understand how visitors use this website, such as which
            pages are viewed, how long visits last, and which features are used most often. This
            information helps us improve the site and its performance. Google Analytics may
            collect information such as your IP address, browser type, device information, and
            general usage data in accordance with Google's own privacy practices.
          </p>
          <p>
            If you prefer not to be tracked by Google Analytics, you can install Google's
            official opt-out browser add-on:
            {' '}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noreferrer"
            >
              https://tools.google.com/dlpage/gaoptout
            </a>
            . After installing the add-on in your browser, follow Google's instructions to
            enable it. Once active, it prevents Google Analytics from collecting data from your
            visits to supported websites.
          </p>
        </section>

        <section className="privacy-section">
          <h2>Your Rights</h2>
          <p>
            You may request deletion of your account and all associated data at any time by
            contacting us at the address below. We will process your request promptly.
          </p>
        </section>

        <section className="privacy-section">
          <h2>Changes to This Policy</h2>
          <p>
            We may update this policy from time to time. Any changes will be reflected on this
            page with an updated date. Continued use of the platform after changes constitutes
            acceptance of the new policy.
          </p>
        </section>

        <section className="privacy-section">
          <h2>Disclaimer</h2>
          <p>
            All software available for download or purchase on this platform is provided strictly
            for <strong>educational or entertainment purposes</strong>. Diguifi Studios assumes no
            responsibility for any consequences arising from the misuse, modification, or
            redistribution of any software, tool, or digital product offered here. By acquiring
            any product, you agree to use it solely within the bounds of its intended purpose and
            applicable laws.
          </p>
        </section>

        <section className="privacy-section">
          <h2>Contact</h2>
          <p>
            If you have questions or requests regarding your privacy, reach out on Discord:{' '}
            <strong>@diguifi</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
