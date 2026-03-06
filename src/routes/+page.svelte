<script>
import { base } from '$app/paths'
import { converters, imageToString, stringToImage } from '$lib/converter.js'
import { fade, fly, slide } from 'svelte/transition';

let selectedEncoding='Base64'
let encodings=Object.keys(converters)

let imageFile=null
let encodedString=''
let decodedImageUrl=null
let detectedEncoding=null

let errorMessage=''
let progress=0
let isProcessing=false

$: charCount=encodedString.length

function handleFile(e){
  try { imageFile=e.target.files[0] } catch(err){ console.error(err) }
}

async function handleImageToString(){
  try{
    if(!imageFile) return
    errorMessage=''; progress=0; isProcessing=true
    encodedString=await imageToString(imageFile, selectedEncoding, p=>progress=p)
  } catch(err){ errorMessage=err.message } finally { isProcessing=false }
}

async function handleStringToImage(){
  try{
    if(!encodedString) return
    errorMessage=''; progress=0; isProcessing=true
    if(decodedImageUrl) URL.revokeObjectURL(decodedImageUrl)
    const result=await stringToImage(encodedString, selectedEncoding, imageFile?.type || 'image/png', p=>progress=p)
    decodedImageUrl=result.url
    detectedEncoding=result.encoding
  } catch(err){ errorMessage=err.message } finally { isProcessing=false }
}

function clearAll(){
  encodedString=''; decodedImageUrl=null; imageFile=null; detectedEncoding=null; progress=0; errorMessage=''
}

async function copyToClipboard(){
  try { await navigator.clipboard.writeText(encodedString); alert("Code copied!"); } catch(err){ console.error(err) }
}
</script>

<svelte:head>
  <title>Base Encoding to Image Converter – Free Client-Side Tool</title>
  <meta name="description" content="Convert images to Base64, Base32, Hex (Base16) or Ascii85 strings and back — all in your browser. Handles large files (up to 100 MB images / 1 billion characters) with no server upload and full privacy." />
  <meta name="keywords" content="base64 converter, image to base64, base64 to image, ascii85 encoder, hex encoder, client-side converter, large file base64, privacy-first tool" />
  <meta property="og:title" content="Base Encoding to Image Converter – Free & Private Browser Tool" />
  <meta property="og:description" content="Convert images to Base64, Base32, Hex or Ascii85 and decode strings back to images — 100% client-side, no data leaves your device. Supports very large files with chunked processing." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{base}/" />
  <meta property="og:image" content="{base}/AxelLab-Logo1.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="robots" content="index, follow" />
</svelte:head>

<div class="container py-4">
  <header class="text-center mb-5" in:fade={{ duration: 1000 }}>
    <h1 class="display-4 fw-bold mt-2" style="color: var(--pearl-copper);">Base ↔ Image</h1>
    <p class="lead opacity-75">Bubbly, secure, and fast image encoding.</p>
  </header>

  <div class="row g-4" in:fly={{ y: 30, duration: 800, delay: 200 }}>
    <div class="col-lg-6">
      <div class="glass glass-card h-100">
        <h3 class="h5 fw-bold mb-4"><i class="bi bi-box-arrow-in-right me-2 text-primary"></i>Image to String</h3>
        
        <!-- svelte-ignore a11y_label_has_associated_control -->
        <label class="small opacity-75 mb-1">Encoding Format</label>
        <select bind:value={selectedEncoding} class="form-select mb-3">
          {#each encodings as enc}
            <option>{enc}</option>
          {/each}
        </select>

        <input type="file" accept="image/*" on:change={handleFile} class="form-control mb-3"/>
        
        <button class="btn-pearl w-100 py-3" on:click={handleImageToString} disabled={isProcessing}>
          Convert to {selectedEncoding}
        </button>
      </div>
    </div>

    <div class="col-lg-6">
      <div class="glass glass-card h-100">
        <h3 class="h5 fw-bold mb-4"><i class="bi bi-box-arrow-left me-2 text-primary"></i>String to Image</h3>
        
        <button class="btn btn-outline-secondary rounded-pill w-100 mb-3" on:click={handleStringToImage} disabled={isProcessing}>
          Auto-Detect & Preview
        </button>

        {#if detectedEncoding}
          <div class="alert alert-info py-2 rounded-4 text-center mb-3" transition:slide>
            Detected: <strong>{detectedEncoding}</strong>
          </div>
        {/if}

        {#if decodedImageUrl}
          <div class="text-center mt-2" transition:fade>
            <img src={decodedImageUrl} class="img-fluid rounded-4 shadow-sm mb-3" style="max-height: 180px;" alt="preview"/>
            <br/>
            <a href={decodedImageUrl} download="axelbase_decoded" class="btn btn-success btn-sm rounded-pill px-4">
              Download Image
            </a>
          </div>
        {/if}
      </div>
    </div>
  </div>

  <div class="mt-5" in:fly={{ y: 30, duration: 800, delay: 400 }}>
    <div class="glass glass-card">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h3 class="h5 fw-bold mb-0">Encoded Result</h3>
        <div class="small fw-bold px-3 py-1 rounded-pill" style="background: var(--pearl-copper); color: white;">
          {charCount} chars
        </div>
      </div>
      
      <textarea bind:value={encodedString} rows="10" class="form-control font-monospace mb-3" placeholder="Paste encoding here..."></textarea>
      
      <div class="d-flex gap-2">
        <button class="btn-pearl flex-grow-1" on:click={copyToClipboard}>Copy to Clipboard</button>
        <button class="btn btn-light rounded-pill px-4" on:click={clearAll}>Clear</button>
      </div>

      {#if isProcessing}
        <div class="progress mt-4 rounded-pill" style="height: 10px;">
          <div class="progress-bar progress-bar-striped progress-bar-animated bg-primary" style="width:{progress}%"></div>
        </div>
      {/if}
    </div>
  </div>

<section id="about" class="mt-5 pt-5 text-center">
  <h2 style="color: var(--pearl-copper)" class="fw-bold">About This Utility</h2>
  <div class="mx-auto" style="max-width: 800px; text-align: left;">
    <p>This is a completely client-side web utility designed to convert images into text-encoded strings (and reverse the process) using four popular binary-to-text schemes: <strong>Base64</strong>, <strong>Base32</strong>, <strong>Base16 (Hex)</strong>, and <strong>Ascii85 (Base85)</strong>.</p>

    <p>Unlike online converters that upload your files to remote servers — potentially exposing sensitive images, proprietary designs, medical scans, or personal photos — everything here happens <strong>exclusively inside your browser</strong>. No data is ever sent over the network after the initial page load. Your images, generated strings, and decoded files never leave your device.</p>

    <p>The tool was built specifically to handle <strong>very large images</strong> (50–100 MB) that produce encoded strings exceeding 100 million characters — and even push toward the practical browser limit of around 1 billion characters. To achieve this without crashing tabs, all reading, encoding, decoding, and string handling use <strong>chunked processing</strong> (typically 1 MB pieces at a time), asynchronous operations, and careful memory management. A real-time progress indicator keeps you informed during longer conversions.</p>

    <p>Why four encodings? Each serves different needs:</p>
    <ul>
      <li><strong>Base64</strong> — universal compatibility (data URIs, JSON APIs, email attachments, CSS embeds)</li>
      <li><strong>Base32</strong> — case-insensitive, human-friendly alphabet ideal for manual entry or voice transmission</li>
      <li><strong>Hex (Base16)</strong> — maximum readability for debugging and byte-level inspection (doubles size but clearest format)</li>
      <li><strong>Ascii85</strong> — smallest text output among the group (~25% overhead), great for PostScript/PDF contexts</li>
    </ul>

    <p>Common real-world uses include embedding assets in HTML/CSS without extra requests, sharing images via text-only channels (chat, email, forums), debugging binary corruption, preparing data for air-gapped environments, and creating self-contained configuration files that include binary payloads.</p>

    <p>Built with modern browser APIs (FileReader, Blob, TextEncoder/Decoder, etc.) and deployed as a static site, the tool requires no account, no cookies for tracking, and no localStorage persistence beyond normal browser caching of assets. It remains fully functional offline after the first visit (assuming service-worker or cache behavior is enabled in future updates).</p>

    <p>We believe privacy and control should be default. By keeping everything local, this converter lets you work with confidence — even on sensitive or large-scale files — without third-party risks.</p>

  </div>
</section>

<section id="how-to-use" class="mt-5 pt-5 text-center">
  <h2 style="color: var(--pearl-copper)" class="fw-bold">How to Use</h2>
  <div class="mx-auto" style="max-width: 800px; text-align: left;">
    <p>Using the converter is straightforward and requires no registration or installation. Follow these steps to encode images or decode strings quickly and safely.</p>

    <h3>1. Image → Encoded String</h3>
    <ol>
      <li>Select your desired encoding from the dropdown: Base64 (default), Base32, Base16/Hex, or Ascii85.</li>
      <li>Click the file input field or drag an image (PNG, JPEG, GIF, etc.) into it. Maximum recommended size is 100 MB to stay within most browser memory limits.</li>
      <li>Click <strong>“Convert Image to [Encoding]”</strong>. A progress bar appears while the file is read and processed in chunks.</li>
      <li>When finished, the full encoded string appears in the large textarea. Use the <strong>Copy to Clipboard</strong> button for easy transfer.</li>
    </ol>

    <h3>2. Encoded String → Downloadable Image</h3>
    <ol>
      <li>Choose the same encoding used to create the string (mismatch causes invalid output).</li>
      <li>Paste or type the encoded text into the textarea. The tool supports strings up to ~1 billion characters (practical limit varies by device RAM).</li>
      <li>Click <strong>“Convert [Encoding] to Image”</strong>. Progress shows during decoding.</li>
      <li>Once complete, a preview appears and a <strong>Download Image</strong> button lets you save the file (defaults to .png extension — rename if original was JPEG/GIF).</li>
    </ol>

    <h3>Tips for Best Results</h3>
    <ul>
      <li>Use a desktop browser (Chrome/Edge/Firefox) with ≥8 GB RAM for files >50 MB.</li>
      <li>Close other tabs to free memory before large conversions.</li>
      <li>If decoding fails, verify: correct encoding selected, no extra spaces/line-breaks added, padding (= signs) intact.</li>
      <li>For very long strings, paste in sections if clipboard/browser limits truncate content.</li>
      <li>Results are temporary — refresh clears everything (no persistent storage).</li>
    </ul>

    <p>The interface is intentionally minimal: one dropdown, two main actions, copy/download buttons, and error alerts for common issues (invalid characters, oversized input, wrong file type). All feedback is immediate and local.</p>

  </div>
</section>

<section id="faq" class="mt-5 pt-5 mb-5 text-center">
  <h2 style="color: var(--pearl-copper)" class="fw-bold">Frequently Asked Questions</h2>
  <div class="mx-auto" style="max-width: 800px; text-align: left;">
    <details class="mb-3">
      <summary><strong>What image formats are supported?</strong></summary>
      <p>Any format the browser can read via the File API: PNG, JPEG, GIF, WebP, BMP, and some others. The tool does not transcode formats — it encodes the raw bytes and decodes back to the same binary data. Save with the correct extension after decoding (e.g., rename to .jpg if original was JPEG).</p>
    </details>

    <details class="mb-3">
      <summary><strong>Why does a 50 MB image produce such a huge string?</strong></summary>
      <p>Text encodings add overhead: Base64 ≈ +37%, Base32 ≈ +60%, Hex exactly +100%, Ascii85 ≈ +25%. A 50 MB file can easily become 65–100+ MB of text. This is normal math — the converter warns about memory usage for very large results.</p>
    </details>

    <details class="mb-3">
      <summary><strong>Is my data really private and secure?</strong></summary>
      <p>Yes — 100% client-side. No uploads, no servers, no logging, no analytics. Images and strings never leave your device. We use no cookies or trackers. Read the full <a href="{base}/privacy">Privacy Policy</a> for details.</p>
    </details>

    <details class="mb-3">
      <summary><strong>What happens if the tab crashes or freezes?</strong></summary>
      <p>Large conversions (especially 200–300 million characters) can exhaust browser memory on lower-end devices. Close other tabs, use a desktop with ≥8 GB RAM, and try again. Chunked processing helps, but hardware is the ultimate limit.</p>
    </details>

    <details class="mb-3">
      <summary><strong>Why choose Ascii85 or Base32 over Base64?</strong></summary>
      <p>Base64 is most compatible. Ascii85 gives smaller output when size matters. Base32 is better for human-readable/transcribable strings (no confusing 0/O, 1/I). Hex excels at debugging because each byte is exactly two clear characters.</p>
    </details>

    <details class="mb-3">
      <summary><strong>Can I use this offline?</strong></summary>
      <p>After the first load, most modern browsers cache the static assets. You can disconnect and still use it (progress may vary depending on cache behavior).</p>
    </details>

    <details class="mb-3">
      <summary><strong>What if the decoded image looks wrong or won’t open?</strong></summary>
      <p>Usually caused by: mismatched encoding selection, corrupted/truncated string, or wrong file extension. Verify encoding, ensure full string was copied, and try renaming the extension (e.g., .png → .jpg).</p>
    </details>

  </div>
</section>
</div>

<style>
  :global(.scroll-margin-offset) { scroll-margin-top: 100px; }
  section { scroll-margin-top: 120px; }
</style>