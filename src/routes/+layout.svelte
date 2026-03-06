<script lang="ts">
  import "../app.css";
  import { base } from '$app/paths';
  import { fly } from 'svelte/transition';
  import { onMount } from 'svelte';

  const currentYear = new Date().getFullYear();
  let isDropdownOpen = false;
  let currentTheme = 'light';

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function toggleTheme() {
    currentTheme = document.body.dataset.bsTheme === 'dark' ? 'light' : 'dark';
    document.body.dataset.bsTheme = currentTheme;
  }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }
</script>

<header class="fixed-top p-3 w-100" style="z-index: 1050;">
  <nav class="container glass rounded-pill px-4 py-2 d-flex justify-content-between align-items-center shadow-sm" style="max-width: 1200px;">
    
    <div class="d-flex align-items-center gap-2">
      <a href="{base}/" class="d-flex align-items-center gap-2 text-decoration-none logo-group">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" class="nav-logo" style="height: 32px;" />
        <span class="fw-bold fs-5 brand-text">AxelBase</span>
      </a>

      <div class="position-relative ms-3" use:clickOutside on:click_outside={closeDropdown}>
        <button 
          class="bmac-button d-flex align-items-center gap-2 text-dark border-0 px-3 py-1 rounded-pill shadow-sm"
          on:click={toggleDropdown}
          aria-label="Support options"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
          </svg>
          <span class="d-none d-sm-inline fw-semibold">Buy me a Coffee</span>
          <span class="d-sm-none fw-semibold">Coffee</span>
        </button>

        {#if isDropdownOpen}
          <div class="bmac-dropdown mt-2" transition:fly={{ y: -10, duration: 250 }}>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span>One Coffee</span> <span class="amount">$3</span>
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span>Two Coffees</span> <span class="amount">$5</span>
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span>Three Coffees</span> <span class="amount">$10</span>
            </a>

            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown} class="custom-amount">
              Custom Amount
            </a>

            <a
              href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
              on:click={closeDropdown}
              class="custom-amount"
              style="font-size: 0.8rem; border-top: 1px solid rgba(0,0,0,0.05)"
            >
              Buy via Crypto (Bitcoin)
            </a>
          </div>
        {/if}
      </div>
    </div>

    <div class="d-flex align-items-center gap-3">
      <ul class="nav d-none d-lg-flex gap-2">
        <li><a class="nav-link-custom" href="{base}/">Home</a></li>
        <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
        <li><a class="nav-link-custom" href="{base}/#how-to-use">How to use</a></li>
        <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
        <li><a class="btn-pearl btn-sm py-1 px-3 ms-2" href="{base}/blog">Blog</a></li>
      </ul>

      <button class="theme-toggle ms-2" on:click={toggleTheme} aria-label="Toggle Theme">
        {#if currentTheme === 'light'}
          <i class="bi bi-moon-stars-fill"></i>
        {:else}
          <i class="bi bi-sun-fill"></i>
        {/if}
      </button>
    </div>
  </nav>
</header>

<main class="pt-5 mt-5">
  <slot />
</main>

<footer class="footer-bubbly">
  <div class="container">
    <div class="footer-glass glass d-flex flex-column flex-sm-row justify-content-between align-items-center">
      <span class="copyright">
        &copy; {currentYear} <strong class="brand-accent">AxelBase</strong> 
        <span class="d-none d-md-inline">| Base64 to Image Converter</span>
      </span>
      
      <div class="footer-links d-flex gap-4">
        <a href="{base}/privacy" class="footer-link">Privacy</a>
        <a href="{base}/terms" class="footer-link">Terms</a>
      </div>
    </div>
  </div>
</footer>
<style>
  .nav-logo { transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
  .logo-group:hover .nav-logo { transform: rotate(15deg) scale(1.1); }
  .brand-text { color: var(--pearl-copper); }

  .nav-link-custom {
    color: var(--text-main);
    text-decoration: none;
    font-weight: 500;
    padding: 5px 12px;
    border-radius: 20px;
    transition: all 0.3s;
    font-size: 0.95rem;
  }
  .nav-link-custom:hover { color: var(--pearl-copper); background: rgba(118, 60, 40, 0.05); }

  /* --- Buy Me A Coffee (Sample Style + Existing Colors) --- */
  .bmac-button {
    background: #ffdd00;
    font-size: 0.85rem;
    transition: all 0.3s ease;
  }
  .bmac-button:hover {
    background: #f9d200;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(255, 221, 0, 0.3);
  }

  .bmac-dropdown {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    width: 220px;
    background: var(--glass-bg);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-radius: 16px;
    box-shadow: var(--glass-shadow);
    overflow: hidden;
    border: 1px solid var(--glass-border);
    z-index: 1000;
  }

  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 18px;
    color: var(--text-main);
    text-decoration: none;
    font-size: 0.9rem;
    transition: all 0.2s ease;
  }

  .bmac-dropdown a:hover {
    background: rgba(255, 221, 0, 0.15);
    color: #856404;
    padding-left: 24px;
  }

  .bmac-dropdown .amount {
    font-weight: 700;
    color: #856404;
    font-size: 1rem;
  }

  .bmac-dropdown .custom-amount {
    font-weight: 600;
    justify-content: center !important;
    border-top: 1px solid var(--glass-border);
  }

  /* --- Theme Toggle --- */
  .theme-toggle {
    background: var(--pearl-copper);
    color: white;
    border: none;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: 0.3s;
  }
  .theme-toggle:hover { transform: rotate(20deg); opacity: 0.9; }

  .footer-bubbly {
  position: relative;
  bottom: 20px; /* Floats it off the bottom */
  left: 0;
  right: 0;
  z-index: 1000;
  pointer-events: none; /* Allows clicking elements behind the footer area */
}

.footer-glass {
  pointer-events: auto; /* Re-enables clicking for the footer itself */
  padding: 0.75rem 2rem;
  border-radius: 50px; /* Makes it bubbly/pill-shaped */
  font-size: 0.85rem;
  margin: 0 auto;
  max-width: 100%; /* Keeps it tight around the content */
}

.brand-accent {
  color: var(--pearl-copper);
}

.footer-link {
  text-decoration: none;
  color: var(--text-main);
  opacity: 0.7;
  font-weight: 500;
  transition: all 0.2s ease;
}

.footer-link:hover {
  opacity: 1;
  color: var(--pearl-copper);
  transform: translateY(-1px);
}

.copyright {
  opacity: 0.8;
}

/* Mobile Adjustments */
@media (max-width: 576px) {
  .footer-glass {
    border-radius: 20px;
    max-width: 90%;
    gap: 10px;
    padding: 1rem;
    text-align: center;
  }
}
</style>