<script>
  import { base } from '$app/paths';
  import { fly, fade } from 'svelte/transition';

  const posts = [
    { 
      href: '/blog/posts/post1', 
      title: 'Why Convert Images to Base64?', 
      icon: 'bi-lightning-charge',
      description: 'Understand common use cases: embedding images in HTML/CSS, data URIs, and debugging binary data as readable text.' 
    },
    { 
      href: '/blog/posts/post2', 
      title: 'Large Images & Long Strings', 
      icon: 'bi-textarea-t',
      description: 'A clear explanation of size inflation: why Base64 grows ~33% and how Ascii85 achieves better efficiency.' 
    },
    { 
      href: '/blog/posts/post3', 
      title: 'Choosing the Right Encoding', 
      icon: 'bi-diagram-3',
      description: 'Comparison guide: when to use Base64, case-insensitive Base32, readable Hex, or compact Ascii85.' 
    },
    { 
      href: '/blog/posts/post4', 
      title: 'Browser Memory Limits', 
      icon: 'bi-exclamation-triangle',
      description: 'What happens at 500M characters—practical limits in modern browsers and how to avoid tab crashes.' 
    },
    { 
      href: '/blog/posts/post5', 
      title: 'Encoding Step by Step', 
      icon: 'bi-arrow-repeat',
      description: 'Visual breakdown of the conversion flow: File → ArrayBuffer → Chunked Encoding → String Output.' 
    },
    { 
      href: '/blog/posts/post6', 
      title: 'Common Errors & Fixes', 
      icon: 'bi-bug',
      description: 'Troubleshooting invalid characters, padding issues, truncated strings, and MIME type mismatches.' 
    },
    { 
      href: '/blog/posts/post7', 
      title: 'Performance Tips for 100MB+', 
      icon: 'bi-speedometer2',
      description: 'Best practices for massive files: browser settings, RAM requirements, and device-specific constraints.' 
    }
  ];
</script>

<svelte:head>
  <title>Blog | AxelBase Insights</title>
  <meta name="description" content="Guides and best practices for image-to-text conversions processed entirely in your browser." />
</svelte:head>

<div class="container blog-index">
  <header class="blog-header" in:fade={{ duration: 800 }}>
    <h1 class="display-4 fw-bold text-gradient">
      <i class="bi bi-journal-richtext me-2"></i>Base Encoding Insights
    </h1>
    <p class="subtitle mt-3">
      Practical articles and deep dives into handling image-to-text and text-to-image conversions. 
      Learn to work effectively with large files using our client-side utility.
    </p>
  </header>

  <div class="posts-grid">
    {#each posts as post, i}
      <div in:fly={{ y: 30, duration: 600, delay: i * 100 }}>
        <a href="{base}{post.href}" class="glass glass-card post-card h-100">
          <div class="card-content">
            <div class="icon-box mb-3">
              <i class="bi {post.icon}"></i>
            </div>
            <h2 class="post-title">{post.title}</h2>
            <p class="post-description">{post.description}</p>
            <span class="read-more">
              Read Article <i class="bi bi-arrow-right ms-1"></i>
            </span>
          </div>
        </a>
      </div>
    {/each}
  </div>
</div>

<style>
  .blog-index {
    padding-top: 4rem;
    padding-bottom: 6rem;
  }

  .blog-header {
    text-align: center;
    margin-bottom: 5rem;
  }

  .text-gradient {
    color: var(--pearl-copper);
    /* If you want actual gradient: */
    background: linear-gradient(135deg, var(--pearl-copper), var(--pearl-copper-light));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .subtitle {
    font-size: 1.15rem;
    color: var(--text-muted);
    max-width: 800px;
    margin: 0 auto;
    line-height: 1.8;
  }

  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 2rem;
  }

  .post-card {
    display: block;
    text-decoration: none;
    color: inherit;
    position: relative;
    overflow: hidden;
  }

  .card-content {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .icon-box {
    width: 50px;
    height: 50px;
    background: rgba(118, 60, 40, 0.1);
    color: var(--pearl-copper);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    transition: all 0.3s ease;
  }

  .post-card:hover .icon-box {
    background: var(--pearl-copper);
    color: white;
    transform: scale(1.1) rotate(-5deg);
  }

  .post-title {
    font-size: 1.4rem;
    font-weight: 700;
    margin-bottom: 1rem;
    color: var(--text-main);
    transition: color 0.3s ease;
  }

  .post-card:hover .post-title {
    color: var(--pearl-copper);
  }

  .post-description {
    color: var(--text-muted);
    font-size: 0.95rem;
    line-height: 1.6;
    margin-bottom: 1.5rem;
    flex-grow: 1;
  }

  .read-more {
    font-weight: 600;
    color: var(--pearl-copper);
    display: flex;
    align-items: center;
    transition: gap 0.2s ease;
  }

  .post-card:hover .read-more {
    gap: 8px; /* Visual "push" effect */
  }

  /* Responsive tweaks */
  @media (max-width: 768px) {
    .blog-header h1 { font-size: 2.2rem; }
    .posts-grid { gap: 1.5rem; }
  }
</style>