import { Link } from 'react-router-dom';
import { useSeo } from '../../shared/seo';

export function TermsPage() {
  useSeo({
    title: 'Terms of Service',
    description: 'Terms for using the Diguifi Studios website, store, games and tools.',
    path: '/terms/'
  });

  return (
    <div className="page-stack privacy-page">
      <section className="section-heading">
        <h1>Terms of Service</h1>
        <p className="privacy-updated">Last updated December 2026</p>
      </section>
      <div className="privacy-body">
        <section className="privacy-section">
          <h2>Using our services</h2>
          <p>
            These terms cover the Diguifi Studios website, store, games and tools, including
            Limas War. By using these services, you agree to these terms. If a product
            includes a separate license, that license governs your use of the product.
          </p>
        </section>
        <section className="privacy-section">
          <h2>Accounts and game access</h2>
          <p>
            Use an account you control. Keep your sign-in details and game access credentials
            private. Contact us if someone else gains access to your account.
          </p>
          <p>
            You can play <a href="https://limaswar.diguifi.com/">Limas War</a> as a guest.
            Clearing browser data can permanently remove access to a guest seat.
            Google Drive backup is optional. Only back up seats that belong to you.
            Copying a guest seat leaves the original accessible on that device.
          </p>
          <p>
            Our <Link to="/privacy/">Privacy Policy</Link> explains how we use Google
            account information, store game access and handle deletion requests.
          </p>
        </section>
        <section className="privacy-section">
          <h2>Fair use and conduct</h2>
          <p>
            Respect other players and follow the rules of each game and platform.
            Do not harass people, impersonate others, cheat, access another person’s
            data without permission or disrupt the services. We may restrict access
            to address abuse or protect players. Contact us if you think we made a mistake.
          </p>
        </section>
        <section className="privacy-section">
          <h2>Purchases</h2>
          <p>
            Review the product description, price and access requirements before paying.
            Stripe processes payments. If you have a delivery problem or want to request
            a refund, contact us with your order reference. Never send your payment card
            details. These terms do not limit your rights under applicable consumer law.
          </p>
        </section>
        <section className="privacy-section">
          <h2>Ownership and availability</h2>
          <p>
            Diguifi Studios and its licensors retain their rights to the games, software
            and artwork. You may use them as permitted by their licenses and applicable
            law. Ask for permission before redistributing them if no license allows it.
          </p>
          <p>
            Maintenance, updates or outages may interrupt play or affect saved progress.
            A Limas War backup restores access to an existing seat. It cannot reopen a
            closed game or restore a seat you have quit.
          </p>
        </section>
        <section className="privacy-section">
          <h2>Changes and contact</h2>
          <p>
            We publish updated terms on this page with a revised date. For questions,
            support or requests about these terms, contact Diguifi Studios on Discord
            at <strong>@diguifi</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
