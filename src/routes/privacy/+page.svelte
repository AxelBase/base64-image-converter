<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | Base Encoding to Image Converter</title>
  <meta name="description" content="Our strict no-data-collection privacy policy for this fully client-side image-to-text converter." />
  <meta property="og:title" content="Privacy Policy | Base Encoding to Image Converter" />
  <meta property="og:description" content="Our strict no-data-collection privacy policy for this fully client-side image-to-text converter." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>

    <p class="post-meta">Effective Date: March 10, 2026</p>

    <h2>1. Introduction</h2>
    <p>Welcome to the <strong>Base Encoding to Image Converter</strong>, a 100% client-side web utility that converts images to Base64, Base32, Hex or Ascii85 strings and back — all inside your browser. We are deeply committed to privacy. Because the tool performs every operation locally using only JavaScript and browser APIs, <strong>we collect, store, transmit or log absolutely no personal data or content</strong>. This Privacy Policy explains our zero-data-collection approach in clear detail.</p>

    <h2>2. Information We Do Not Collect</h2>
    <p>We do not collect any of the following:</p>
    <ul>
      <li><strong>Personal information</strong> — names, email addresses, phone numbers, IP addresses or any identifiers</li>
      <li><strong>Uploaded images</strong> — files you select stay exclusively on your device</li>
      <li><strong>Generated strings</strong> — the very long encoded texts you see never leave your browser</li>
      <li><strong>Decoded images</strong> — Blobs created for download are generated and saved locally</li>
      <li><strong>Usage analytics</strong> — no page views, session duration, click tracking or heatmaps</li>
      <li><strong>Device or browser fingerprint</strong> — no canvas fingerprinting, WebGL data or similar techniques</li>
    </ul>
    <p>Everything happens <strong>entirely client-side</strong>. There are no servers involved in processing, no API calls, and no telemetry.</p>

    <h2>3. How the Tool Operates</h2>
    <p>When you use the converter:</p>
    <ul>
      <li>You select an image file or paste an encoded string</li>
      <li>The browser’s <strong>FileReader</strong> and <strong>Blob</strong> APIs read and process data locally</li>
      <li>Encoding/decoding runs in JavaScript — chunked to avoid memory overload</li>
      <li>Results appear in the textarea or as a downloadable link — all in-memory</li>
      <li>Any temporary data (e.g. ArrayBuffers) is automatically garbage-collected when you close the tab</li>
    </ul>
    <p>No information ever travels over the network after the initial page load.</p>

    <h2>4. Third-Party Content & CDNs</h2>
    <p>We use public CDNs only for Bootstrap CSS/JS and bootstrap-icons font. These requests are anonymous and do not include personal identifiers. The CDNs do not receive your uploaded images or generated strings.</p>

    <h2>5. Cookies & Tracking Technologies</h2>
    <p>We use <strong>no cookies</strong>, localStorage, sessionStorage (beyond normal browser caching of static assets), tracking pixels, or any form of persistent identifier. The site is completely <strong>stateless</strong>.</p>

    <h2>6. Security Considerations</h2>
    <p>Because we do not handle your data, the main security responsibilities rest with you:</p>
    <ul>
      <li>Use a modern, updated browser</li>
      <li>Avoid pasting extremely sensitive encoded strings into untrusted environments</li>
      <li>Be cautious when sharing long Base64/Ascii85 strings publicly</li>
    </ul>

    <h2>7. Children’s Privacy</h2>
    <p>The tool is not directed at children under 13. We do not knowingly process data from children.</p>

    <h2>8. International Data & Compliance</h2>
    <p>Since <strong>no data is collected or transferred</strong>, the tool inherently complies with <strong>GDPR</strong>, <strong>CCPA/CPRA</strong>, <strong>PIPEDA</strong>, <strong>POPIA</strong> and similar regulations that protect data minimization and user sovereignty.</p>

    <h2>9. Changes to This Policy</h2>
    <p>We may revise this Privacy Policy. Any updates will appear here with a new effective date. Continued use after changes constitutes acceptance.</p>

    <h2>10. Contact</h2>
    <p>Questions about privacy? Reach out via the project’s public GitHub repository issues (link in footer).</p>

    <p class="italic-note">Thank you for trusting a <strong>zero-data-collection</strong> tool. Your images and strings never leave your device.</p>
  </article>
</div>

<style>
:root {
  --pearl-copper: #763C28;
  --pearl-copper-light: #96523d;
  --primary-bg: #fdf8f6;
  --glass-bg: rgba(255, 255, 255, 0.7);
  --glass-border: rgba(118, 60, 40, 0.1);
  --glass-shadow: 0 8px 32px 0 rgba(118, 60, 40, 0.1);
  --text-main: #2c1a14;
  --text-muted: #5d4a44;
  --blob-1: #fcece8;
  --blob-2: #f7e2db;
}

.post-layout {
  max-width: 850px;
  margin: 0 auto;
  padding: 2rem 1rem 4rem;
}

.breadcrumbs {
  display: inline-flex;
  align-items: center;
  gap: 0; /* Gap handled by padding and separators */
  margin-bottom: 2.5rem;
  padding: 0.5rem 1.25rem;
  background: var(--glass-bg);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid var(--glass-border);
  border-radius: 50px;
  font-size: 0.85rem;
  box-shadow: var(--glass-shadow);
  color: var(--text-muted);
}

.breadcrumbs a {
  color: var(--pearl-copper);
  text-decoration: none;
  font-weight: 600;
  transition: all 0.2s ease;
  padding: 0.2rem 0.5rem;
  border-radius: 8px;
}

.breadcrumbs a:hover {
  color: var(--pearl-copper-light);
  background: rgba(118, 60, 40, 0.08);
}

/* Custom Separator Style */
.breadcrumbs p {
  margin: 0;
  display: flex;
  align-items: center;
  opacity: 0.5;
  font-weight: 300;
}

/* Adds a subtle dot or chevron between items */
.breadcrumbs p::after {
  content: "•";
  margin: 0 8px;
  color: var(--pearl-copper);
  font-size: 1.2rem;
}

/* Remove separator from the last item (current page text) */
.breadcrumbs span:last-child, 
.breadcrumbs p:last-child::after {
  content: "";
  margin: 0;
}

.breadcrumbs span {
  font-weight: 500;
  opacity: 0.8;
  padding-left: 4px;
}
.prose {
  line-height: 1.8;
  color: var(--text-main);
}

.prose .post-meta {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin-bottom: 2.5rem;
  border-bottom: 1px solid var(--glass-border);
  padding-bottom: 1rem;
}

.prose h1 {
  font-size: 2.75rem;
  font-weight: 700;
  color: var(--pearl-copper);
  margin-bottom: 0.75rem;
}

.prose h2 {
  font-size: 1.75rem;
  font-weight: 600;
  color: var(--pearl-copper);
  margin-top: 3rem;
  margin-bottom: 1.25rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--glass-border);
}

.prose p {
  margin-bottom: 1.5rem;
  opacity: 0.95;
}

.prose .italic-note {
  font-style: italic;
  color: var(--text-muted);
  text-align: center;
  margin-top: 4rem;
  padding: 2rem;
  border-top: 1px dashed var(--glass-border);
}
</style>