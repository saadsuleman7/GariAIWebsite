const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

const homePage = String.raw`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>GariAI — Your Smart Car Companion</title>
  <meta name="description" content="Scan your fuel pump. Track monthly spend. Scan warning lights. Ask your AI mechanic anything. Free 7-day trial. World's first AI car companion app.">
  <link rel="canonical" href="https://gariai.net/">
  <meta property="og:type" content="website"><meta property="og:url" content="https://gariai.net/"><meta property="og:title" content="GariAI — Your Smart Car Companion"><meta property="og:description" content="Scan your fuel pump. Track monthly spend. Scan warning lights. Ask your AI mechanic anything. Free 7-day trial. World's first AI car companion app.">
  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="GariAI — Your Smart Car Companion"><meta name="twitter:description" content="Scan your fuel pump. Track monthly spend. Scan warning lights. Ask your AI mechanic anything. Free 7-day trial. World's first AI car companion app.">
  <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
  <script type="application/ld+json">{"@context":"https://schema.org","@type":"SoftwareApplication","name":"GariAI","applicationCategory":"UtilitiesApplication","operatingSystem":"iOS, Android","description":"Scan your fuel pump. Track monthly spend. Scan warning lights. Ask your AI mechanic anything.","offers":{"@type":"Offer","price":"1.99","priceCurrency":"USD"}}</script>
  <script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"How does the fuel scan work?","acceptedAnswer":{"@type":"Answer","text":"Open GariAI, tap Petrol Meter, point your camera at the fuel pump display. The AI reads the litres and price automatically and logs the fill-up instantly — no typing needed."}},{"@type":"Question","name":"What is GariAI?","acceptedAnswer":{"@type":"Answer","text":"GariAI is an AI-powered car companion app for Android and iOS. It scans fuel pumps, tracks monthly car costs, identifies warning lights, and lets you ask an AI assistant anything about your car."}},{"@type":"Question","name":"Is there a free version?","acceptedAnswer":{"@type":"Answer","text":"Yes. Free plan includes 5 AI messages/day, 3 scans/month, fuel tracking, mechanic finder — free forever. Every signup also gets a 7-day Premium trial with unlimited AI and scans. No card needed."}},{"@type":"Question","name":"What cars does GariAI support?","acceptedAnswer":{"@type":"Answer","text":"Any car, any brand, worldwide. Petrol, diesel, CNG, LPG, hybrid, and electric vehicles all supported."}},{"@type":"Question","name":"How much does Premium cost?","acceptedAnswer":{"@type":"Answer","text":"Pricing is localised: US $1.99/month, UK £1.49/month, UAE AED 5/month, India ₹199/month, Pakistan Rs.149/month. All plans include a 7-day free trial."}}]}</script>
</head>
<body>
  <header class="nav"><a class="brand" href="/" aria-label="GariAI home"><span class="logo"></span><strong>GariAI</strong></a><nav><a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a><a class="btn small" href="#get-started">Join Waitlist</a></nav></header>
  <div class="soon"><span class="grad">🚀 App in development</span><i>·</i><b>Join the waitlist and be first to download when we launch</b><i>·</i><a href="#get-started">Join now →</a></div>
  <main>
    <section class="hero"><div class="eyebrow live">🚀 Coming Soon — World's first AI car companion</div><h1>Your car has a lot to say.<br><em>Now you can understand it.</em></h1><p>Scan your fuel pump. Track monthly spend. Scan warning lights. Ask your AI anything about your car.</p><form class="waitlist"><input type="email" placeholder="Enter your email" required><button class="btn">Join the Waitlist →</button></form><div class="note"><b>Be first to know</b> when we launch · Free 7-day trial included · No spam</div></section>
    <section class="phones hero-phones"><div class="phone side home"><div class="screen"></div><span>Car Health</span></div><div class="phone analytics"><div class="screen"></div><span>⭐ Fuel Analytics</span></div><div class="phone side chat"><div class="screen"></div><span>Ask Gari</span></div></section>
    <section class="trust"><span>WORKS WITH</span><b>⛽ Petrol</b><b>💨 Diesel</b><b>🌀 CNG / LPG</b><b>⚡ Hybrid</b><b>🔋 Electric</b><b>🌎 Any car · Any country</b></section>
    <section id="features" class="section cream"><div class="wrap"><p class="kicker">EVERYTHING YOUR CAR NEEDS</p><h2>Six things GariAI does that your car can't live without.</h2><div class="features-grid">
      <article class="feature popular"><mark>⭐ Most Popular</mark><i>⛽</i><h3>Petrol Meter + Monthly Analytics</h3><p>Point your camera at the fuel pump display. GariAI reads the litres and price automatically, logs the fill-up, and builds your monthly fuel spend report — no typing, ever.</p><small>📊 Spend trend · Cost per km · Efficiency graph · Expense breakdown</small></article>
      <article class="feature"><i>⚠️</i><h3>Warning Light Scanner</h3><p>See a light you don't recognise? Point your camera and tap Scan. GariAI identifies it in seconds, explains what it means, and tells you exactly what to do.</p><small>Severity rating · DIY vs mechanic · All car brands</small></article>
      <article class="feature"><i>🤖</i><h3>Ask Gari Anything</h3><p>Your AI mechanic knows your car's full history — every scan, fill-up, and odometer reading. Ask anything, get a specific personalised answer.</p><small>Knows your history · Multiple languages · Voice input</small></article>
      <article class="feature"><i>📍</i><h3>Find Nearby Mechanics</h3><p>Broke down or need a quick service? GariAI shows you rated mechanics, tyre shops, and petrol stations nearby — with directions and tap-to-call.</p><small>Any city · Real ratings · Tap to call or navigate</small></article>
      <article class="feature"><i>🗺</i><h3>Trip Cost Calculator</h3><p>Planning a long drive? Enter the destination — GariAI calculates your fuel cost based on your car's actual efficiency and splits it between passengers.</p><small>Based on real km/L · Passenger split · WhatsApp share</small></article>
      <article class="feature"><i>🛡️</i><h3>Car Health Score</h3><p>A live score out of 100 based on mileage, service history, upcoming maintenance, and active warnings. Your car's health on your home screen and as a widget.</p><small>Home screen widget · Service reminders · Token alerts</small></article>
    </div></div></section>
    <section class="showcase"><div class="wrap"> <div class="row"><div><p class="kicker">⛽ PETROL METER</p><h2>Scan the pump. We do the rest.</h2><p>No more typing litres and prices after every fill-up. Open GariAI, point your camera at the pump display, tap. The AI reads everything and logs it in 3 seconds.</p><ul><li>Instant OCR read</li><li>Auto-logged fill-ups</li><li>Works with any pump</li></ul></div><div class="phone scan"><div class="screen"></div></div></div><div class="row alt"><div><p class="kicker">📊 MONTHLY ANALYTICS</p><h2>Know exactly what your car costs you.</h2><p>Every fill-up becomes a data point. After a few weeks GariAI builds a clear picture of your fuel spend, efficiency trends, and total running costs — month by month.</p><ul><li>Spend trend graph</li><li>Cost-per-km</li><li>Category breakdown</li></ul></div><div class="phone analytics"><div class="screen"></div></div></div><div class="row"><div><p class="kicker">🤖 AI ASSISTANT</p><h2>Your AI mechanic, always in your pocket.</h2><p>Gari knows your car's full history. Ask anything and get a specific, personalised answer — not a generic web result. Available in multiple languages.</p><ul><li>Knows your car's history</li><li>Answers in your language</li><li>Voice input supported</li></ul></div><div class="phone chat"><div class="screen"></div></div></div></div></section>
    <section class="section cream"><div class="wrap"><p class="kicker">HOW IT WORKS</p><h2>Up and running in 2 minutes.</h2><div class="steps"><article><b>STEP 01</b><h3>Add your car</h3><p>Enter your make, model, year, and fuel type. Works with any car, any brand, anywhere — petrol, diesel, CNG, hybrid, or electric.</p></article><article><b>STEP 02</b><h3>Scan your first fill-up</h3><p>At your next fuel stop, tap Petrol Meter and point at the pump display. It logs the fill-up in 3 seconds. That's your first data point.</p></article><article><b>STEP 03</b><h3>Know your car</h3><p>After a few fill-ups you'll see your real fuel efficiency and monthly spend. Ask Gari anything, scan warning lights — it's all connected.</p></article></div></div></section>
    <section id="pricing" class="section"><div class="wrap narrow"><p class="kicker">PRICING</p><h2>Simple pricing. Start free, upgrade when ready.</h2><label class="price-row">Prices for: <span id="detecting">Detecting your location…</span><select id="country" hidden><option value="US">🇺🇸 United States (USD)</option><option value="UK">🇬🇧 United Kingdom</option><option value="UAE">🇦🇪 UAE</option><option value="SA">🇸🇦 Saudi Arabia</option><option value="IN">🇮🇳 India</option><option value="PK">🇵🇰 Pakistan</option><option value="AU">🇦🇺 Australia</option><option value="CA">🇨🇦 Canada</option><option value="EU">🇪🇺 Europe</option></select></label><div class="pricing"><article class="plan"><h3>FREE FOREVER</h3><div class="price">$0</div><p>Always free · No card needed</p><ul><li>5 AI messages/day</li><li>3 scans/month</li><li>Petrol Meter</li><li>fuel tracking + odometer log</li><li>find nearby mechanics</li><li>trip cost calculator</li><li class="no">Unlimited AI chat</li><li class="no">monthly analytics</li></ul><a class="btn secondary" href="#get-started">Notify Me at Launch →</a></article><article class="plan pro"><mark>⭐ Most Popular</mark><h3>PREMIUM</h3><div class="price" id="premium-price">$1.99</div><p><span id="monthly">per month</span> · <span id="annual">$19.99/year (2 months free)</span></p><ul><li>unlimited AI chat</li><li>unlimited scans</li><li>full monthly analytics + reports</li><li>up to 5 cars</li><li>unlimited document vault</li><li>home screen widgets</li><li>premium themes</li><li>priority support</li></ul><a class="btn" href="#get-started">Join Waitlist — Get Early Access →</a><small>Free 7-day trial when we launch · No card needed now</small></article></div><div class="launch-note">🚀 <b>App launching soon.</b> Join the waitlist now — you'll get a <b>free 7-day Premium trial</b> when you download. Unlimited AI chat, unlimited scans, full analytics. No card needed at launch.</div></div></section>
    <section id="faq" class="section cream"><div class="wrap faq"><p class="kicker">FAQ</p><h2>Common questions.</h2></div></section>
    <section id="get-started" class="cta"><h2>Be first to drive it.</h2><p>The app is coming soon. Join the waitlist and be first to know — plus get a free 7-day trial when we launch.</p><form class="waitlist dark"><input type="email" placeholder="your@email.com" required><button class="btn">Join the Waitlist →</button></form><small>No spam. Unsubscribe anytime. We'll only email you about launch.</small></section>
  </main>
  <footer></footer><div id="toast"></div><script src="script.js"></script>
</body></html>
`;

const privacyPage = String.raw`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Privacy Policy — GariAI</title>
  <meta name="description" content="GariAI Privacy Policy: how GariAI collects, uses, stores, and protects your app data.">
  <link rel="canonical" href="https://gariai.net/privacy">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header class="nav">
    <a class="brand" href="/"><span class="logo"></span><strong>GariAI</strong></a>
    <nav>
      <a href="/#features">Features</a>
      <a href="/#pricing">Pricing</a>
      <a href="/#faq">FAQ</a>
      <a class="btn small" href="/#get-started">Join Waitlist</a>
    </nav>
  </header>
  <div class="soon"><span class="grad">🚀 App in development</span><i>·</i><b>Join the waitlist and be first to download when we launch</b><i>·</i><a href="/#get-started">Join now →</a></div>

  <main class="legal">
    <div class="wrap">
      <p class="kicker">LEGAL</p>
      <h1>Privacy Policy</h1>
      <div class="tabs">
        <a class="active" href="/privacy">Privacy Policy</a>
        <a href="/terms">Terms of Service</a>
      </div>

      <p>Last updated: June 2026 · Effective date: June 2026</p>
      <p class="callout"><b>Short version:</b> We collect what you give us to run the app. We never sell your data. We never use it for ads. You can delete everything any time.</p>

      <h2>1. Who We Are</h2>
      <p>GariAI ("we", "our", "us") is a car companion app that helps you track fuel, expenses, and maintenance, and get AI-powered car advice. Contact: <a href="mailto:privacy@gariai.net">privacy@gariai.net</a></p>

      <h2>2. What Data We Collect</h2>
      <h3>Data you give us directly</h3>
      <ul>
        <li><b>Account info:</b> name, phone number, email address</li>
        <li><b>Car details:</b> make, model, year, colour, number plate, odometer, fuel type</li>
        <li><b>Fuel &amp; expense logs:</b> litres filled, price paid, trip costs</li>
        <li><b>Documents:</b> photos of registration, insurance (stored encrypted)</li>
        <li><b>Chat messages:</b> your conversations with Gari (our AI)</li>
        <li><b>Odometer photos:</b> deleted immediately after the number is extracted</li>
      </ul>

      <h3>Data collected automatically</h3>
      <ul>
        <li><b>Location:</b> only when you use Find Mechanics or Emergency Sharing — never tracked continuously</li>
        <li><b>Device info:</b> OS version, device model (for crash reporting only)</li>
        <li><b>Usage analytics:</b> which screens you visit — no personal content logged</li>
      </ul>

      <h2>3. How We Use Your Data</h2>
      <table>
        <thead><tr><th>Purpose</th><th>Data used</th></tr></thead>
        <tbody>
          <tr><td>Running your account</td><td>Name, email, phone</td></tr>
          <tr><td>Showing your car stats and history</td><td>Odometer, fuel logs, trips</td></tr>
          <tr><td>AI chat responses (Hey Gari)</td><td>Car details + your message only</td></tr>
          <tr><td>Finding nearby mechanics</td><td>Your GPS location (one-time per search)</td></tr>
          <tr><td>Emergency location sharing</td><td>GPS — only when you tap the button</td></tr>
          <tr><td>Improving the app</td><td>Anonymous usage analytics</td></tr>
        </tbody>
      </table>
      <p>We <b>never sell</b> your data. We <b>never use</b> your data for advertising.</p>

      <h2>4. AI Chat &amp; Your Data</h2>
      <p>When you chat with Gari:</p>
      <ul>
        <li>Your message and car details are sent to Anthropic to generate a response</li>
        <li>Anthropic does not store or train on your messages — see <a href="https://www.anthropic.com/privacy" rel="noopener noreferrer">anthropic.com/privacy</a></li>
        <li>We store your chat history in the app so you can refer back — delete it anytime in Settings</li>
      </ul>

      <h2>5. Who We Share Data With</h2>
      <table>
        <thead><tr><th>Third party</th><th>What they receive</th><th>Why</th></tr></thead>
        <tbody>
          <tr><td><b>Supabase</b></td><td>Your stored data</td><td>Database &amp; authentication</td></tr>
          <tr><td><b>Anthropic</b></td><td>Chat message + car context</td><td>AI responses</td></tr>
          <tr><td><b>Google Maps</b></td><td>Your location (on search)</td><td>Finding nearby mechanics</td></tr>
          <tr><td><b>Stripe</b></td><td>Payment info</td><td>Premium billing</td></tr>
          <tr><td><b>Sentry</b></td><td>Crash logs (no personal data)</td><td>Bug fixing</td></tr>
        </tbody>
      </table>
      <p>We do not share data with any other third parties.</p>

      <h2>6. Data Storage &amp; Security</h2>
      <ul>
        <li>All data stored on Supabase servers (hosted on AWS)</li>
        <li>Data encrypted in transit (HTTPS/TLS) and at rest</li>
        <li>Each user can only access their own data (Row Level Security)</li>
        <li>Documents stored encrypted in Supabase Storage</li>
      </ul>

      <h2>7. Your Rights</h2>
      <p>You can at any time:</p>
      <ul>
        <li><b>View</b> all your data — visible inside the app</li>
        <li><b>Edit</b> your profile, car details, and history</li>
        <li><b>Delete</b> individual entries — fuel logs, trips, chats, documents</li>
        <li><b>Delete your account</b> — Settings → Account → Delete Account. All data permanently deleted within 30 days.</li>
        <li><b>Export your data</b> — email <a href="mailto:privacy@gariai.net">privacy@gariai.net</a> and we'll send a copy within 7 days</li>
      </ul>
      <p>If you are in the EU/UK, you also have GDPR/UK GDPR rights including the right to object and the right to data portability.</p>

      <h2>8. Children</h2>
      <p>GariAI is not intended for users under 13. We do not knowingly collect data from children. Contact <a href="mailto:privacy@gariai.net">privacy@gariai.net</a> if you believe a child has created an account.</p>

      <h2>9. Changes to This Policy</h2>
      <p>We'll notify you via app notification for significant changes. The "Last updated" date at the top always reflects the most recent version.</p>

      <h2>10. Contact</h2>
      <p>Questions? Email us: <a href="mailto:privacy@gariai.net">privacy@gariai.net</a></p>
    </div>
  </main>
  <footer></footer>
  <div id="toast"></div>
  <script src="script.js"></script>
</body>
</html>
`;

const termsPage = String.raw`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Terms of Service — GariAI</title>
  <meta name="description" content="GariAI Terms of Service for using the car companion app, AI advice, subscriptions, and account features.">
  <link rel="canonical" href="https://gariai.net/terms">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header class="nav">
    <a class="brand" href="/"><span class="logo"></span><strong>GariAI</strong></a>
    <nav>
      <a href="/#features">Features</a>
      <a href="/#pricing">Pricing</a>
      <a href="/#faq">FAQ</a>
      <a class="btn small" href="/#get-started">Join Waitlist</a>
    </nav>
  </header>
  <div class="soon"><span class="grad">🚀 App in development</span><i>·</i><b>Join the waitlist and be first to download when we launch</b><i>·</i><a href="/#get-started">Join now →</a></div>

  <main class="legal">
    <div class="wrap">
      <p class="kicker">LEGAL</p>
      <h1>Terms of Service</h1>
      <div class="tabs">
        <a href="/privacy">Privacy Policy</a>
        <a class="active" href="/terms">Terms of Service</a>
      </div>

      <p>Last updated: June 2026</p>
      <p class="callout"><b>Short version:</b> Use GariAI to help with your car. Don't misuse it. AI advice doesn't replace a real mechanic for serious issues. Premium auto-renews — cancel any time from Settings.</p>

      <h2>1. Acceptance</h2>
      <p>By downloading or using GariAI, you agree to these Terms. If you don't agree, please don't use the app.</p>

      <h2>2. What GariAI Is</h2>
      <p>GariAI is a car companion app that helps you track odometer readings, fuel expenses, maintenance, trips, and get AI-powered car advice. It is a tool to assist you — not a replacement for professional mechanical advice.</p>

      <h2>3. Your Account</h2>
      <ul>
        <li>You must be 13 or older to use GariAI</li>
        <li>You are responsible for keeping your account secure</li>
        <li>One person per account — don't share your credentials</li>
        <li>You can add multiple cars to one account</li>
      </ul>

      <h2>4. Free vs Premium</h2>
      <p><b>Free tier includes:</b> 5 AI messages/day, 3 scans/month, petrol tracking, odometer logging, mechanic finder, trip calculator — free forever.</p>
      <p><b>Premium includes:</b> unlimited AI chat, unlimited scans, full analytics, up to 5 cars, document vault, premium themes, and priority support.</p>
      <p>Premium is billed monthly or annually via Stripe. Subscriptions auto-renew unless cancelled at least 24 hours before the renewal date. Cancel any time in Settings.</p>
      <p><b>Free trial:</b> New users get a 7-day free Premium trial on signup. No card required. After the trial you move to the Free tier automatically unless you subscribe.</p>
      <p><b>Referral rewards:</b> Free Premium months earned through Refer &amp; Earn have no cash value, cannot be transferred, and may be revoked if we find abuse (e.g. self-referral, fake accounts).</p>

      <h2>5. AI Advice Disclaimer</h2>
      <p class="callout"><b>Important:</b> Gari (our AI assistant) provides general car advice. It is not a certified mechanic.</p>
      <ul>
        <li>Always consult a qualified mechanic for safety-critical issues</li>
        <li>Do not ignore serious warning lights based solely on Gari's advice</li>
        <li>We are not liable for mechanical decisions made based on AI responses</li>
        <li>If Gari says "STOP NOW" or indicates serious danger — please stop and seek professional help immediately</li>
      </ul>

      <h2>6. Location &amp; Emergency</h2>
      <p>The emergency location sharing feature sends your GPS location via WhatsApp to a contact you choose. We do not store your location history. You are responsible for ensuring the contact receives and acts on the message.</p>

      <h2>7. Your Content</h2>
      <ul>
        <li>You own all photos, documents, and data you upload</li>
        <li>By uploading, you give us a licence to store and process it to provide the service</li>
        <li>Don't upload anything illegal, harmful, or that you don't have the right to share</li>
        <li>We may remove content that violates these terms</li>
      </ul>

      <h2>8. Prohibited Use</h2>
      <p>You may not:</p>
      <ul>
        <li>Reverse engineer, copy, or resell the app</li>
        <li>Use the app to harm others or for illegal purposes</li>
        <li>Attempt to access other users' data</li>
        <li>Abuse the AI chat — spam, harmful content, attempts to manipulate the AI</li>
        <li>Use automated tools to scrape the app</li>
      </ul>

      <h2>9. Payments &amp; Refunds</h2>
      <ul>
        <li>Payments processed via Stripe (card, Apple Pay, Google Pay)</li>
        <li>In-app purchases on iOS go through Apple; on Android through Google Play</li>
        <li>Refunds follow the platform's refund policy (Apple / Google)</li>
        <li>For direct payment issues, contact <a href="mailto:support@gariai.net">support@gariai.net</a> within 7 days</li>
      </ul>

      <h2>10. Service Availability</h2>
      <p>We aim for 99.9% uptime but cannot guarantee it. We may perform maintenance, which we'll announce in advance when possible. We are not liable for losses due to downtime.</p>

      <h2>11. Termination</h2>
      <p>We may suspend or terminate accounts that violate these terms. You can delete your account any time from Settings → Account → Delete Account.</p>

      <h2>12. Limitation of Liability</h2>
      <p>To the maximum extent permitted by law, GariAI is not liable for any indirect, incidental, or consequential damages arising from your use of the app. Our liability is limited to the amount you paid us in the last 12 months.</p>

      <h2>13. Governing Law</h2>
      <p>These terms are governed by applicable law. Disputes will be resolved through good-faith negotiation first. If unresolved, disputes will be subject to the jurisdiction agreed upon in writing between the parties.</p>

      <h2>14. Contact</h2>
      <p>Questions: <a href="mailto:support@gariai.net">support@gariai.net</a></p>
    </div>
  </main>
  <footer></footer>
  <div id="toast"></div>
  <script src="script.js"></script>
</body>
</html>
`;


const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function send(res, status, body, type = 'text/html; charset=utf-8') {
  res.writeHead(status, {
    'Content-Type': type,
    'Cache-Control': status === 200 ? 'public, max-age=300' : 'no-store',
  });
  res.end(body);
}

function sendFile(res, filePath) {
  const absolutePath = path.join(ROOT, filePath);
  fs.readFile(absolutePath, (error, data) => {
    if (error) {
      send(res, 404, 'Not found', 'text/plain; charset=utf-8');
      return;
    }

    send(res, 200, data, contentTypes[path.extname(filePath)] || 'application/octet-stream');
  });
}

function redirect(res, location) {
  res.writeHead(301, { Location: location });
  res.end();
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname.replace(/\/+$/, '') || '/';

  if (pathname === '/') {
    send(res, 200, homePage);
    return;
  }

  if (pathname === '/privacy') {
    send(res, 200, privacyPage);
    return;
  }

  if (pathname === '/terms') {
    send(res, 200, termsPage);
    return;
  }

  if (pathname === '/privacy.html') {
    redirect(res, '/privacy');
    return;
  }

  if (pathname === '/terms.html') {
    redirect(res, '/terms');
    return;
  }

  if (['/styles.css', '/script.js', '/robots.txt', '/sitemap.xml'].includes(pathname)) {
    sendFile(res, pathname.slice(1));
    return;
  }

  send(res, 404, 'Not found', 'text/plain; charset=utf-8');
});

server.listen(PORT, () => {
  console.log(`GariAI Node site running at http://localhost:${PORT}`);
});
