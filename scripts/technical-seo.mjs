import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const defaultShareImage = {
  path: '/og/portfolio.png',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: 'Hoàng Thanh Khánh — Lập trình viên Fullstack, với chân dung trên nền kem và xanh của Khanhht Portfolio.',
};
const siteName = 'Khanhht Portfolio';
// Public identity already shown in Navbar, Hero and Contact.
const portfolioProfile = {
  alternateName: 'Khanhht',
  image: '/image/optimized/hero-840.webp',
  sameAs: ['https://github.com/Khanhht801'],
  // Both values are stated in the visible Hero/Capabilities copy.
  jobTitle: 'Fullstack Developer',
  knowsAbout: ['React', 'Next.js', 'PHP', 'Python', 'MySQL'],
};

// Portfolio home page + standalone project detail pages.
const projectSlugs = [
  'futurelearn',
  'learnspace',
  'quan-ly-sinh-vien',
  'noi-dung-tuyen-sinh',
  'portfolio-khanhht',
];
const pages = [
  { entry: 'index.html', path: '/', image: defaultShareImage, profile: portfolioProfile },
  ...projectSlugs.map((slug) => ({
    entry: `projects/${slug}/index.html`,
    path: `/projects/${slug}/`,
    image: defaultShareImage,
  })),
];

function readDomain(root) {
  let domain;
  try {
    domain = readFileSync(resolve(root, 'CNAME'), 'utf8').trim();
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
  if (!domain) return null;
  const url = new URL(`https://${domain}/`);
  if (url.hostname !== domain || url.port || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('CNAME must contain only the confirmed production hostname.');
  }
  return domain;
}

function pageHtml(html, canonical, image = defaultShareImage, profile) {
  const title = html.match(/<title\b[^>]*>([^<]*)<\/title>/i)?.[1].trim();
  const descriptionTag = html.match(/<meta\b(?=[^>]*\bname=["']description["'])[^>]*>/i)?.[0];
  const description = descriptionTag?.match(/\bcontent=(["'])(.*?)\1/i)?.[2];
  if (!title || !description) throw new Error('Sharing metadata requires a page title and meta description.');
  // Replace the existing tags rather than adding a second indexing policy.
  const clean = html
    .replace(/<script\b(?=[^>]*\bid=["']portfolio-profile-schema["'])[^>]*>[\s\S]*?<\/script\s*>/gi, '')
    .replace(/<meta\b(?=[^>]*\bname=["']robots["'])[^>]*>/gi, '')
    .replace(/<meta\b(?=[^>]*\b(?:name|property)=["'](?:og|twitter):[^"']+["'])[^>]*>/gi, '')
    .replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/gi, '');
  const tags = [`<meta name="robots" content="${canonical ? 'index, follow' : 'noindex, follow'}" />`];
  if (canonical) tags.push(`<link rel="canonical" href="${canonical}" />`);
  const imageUrl = canonical ? new URL(image.path, canonical).href : image.path;
  const metadata = {
    'og:type': 'website',
    'og:title': title,
    'og:description': description,
    ...(canonical ? { 'og:url': canonical } : {}),
    'og:image': imageUrl,
    'og:image:type': image.type,
    'og:image:width': image.width,
    'og:image:height': image.height,
    'og:image:alt': image.alt,
    'og:locale': 'vi_VN',
    'og:site_name': siteName,
    'twitter:card': 'summary_large_image',
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': imageUrl,
    'twitter:image:alt': image.alt,
  };
  for (const [key, value] of Object.entries(metadata)) {
    // Title/description come from already HTML-encoded source attributes/text.
    const content = String(value).replace(/"/g, '&quot;');
    tags.push(`<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${content}" />`);
  }
  if (canonical && profile) {
    const authorTag = html.match(/<meta\b(?=[^>]*\bname=["']author["'])[^>]*>/i)?.[0];
    const name = authorTag?.match(/\bcontent=(["'])(.*?)\1/i)?.[2];
    if (!name) throw new Error('ProfilePage requires the verified author name.');
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      '@id': `${canonical}#profile-page`,
      url: canonical,
      name: title,
      description,
      inLanguage: 'vi-VN',
      mainEntity: {
        '@type': 'Person',
        '@id': `${canonical}#person`,
        name,
        alternateName: profile.alternateName,
        url: canonical,
        image: new URL(profile.image, canonical).href,
        jobTitle: profile.jobTitle,
        knowsAbout: profile.knowsAbout,
        sameAs: profile.sameAs,
      },
    };
    // Escape '<' so source text cannot terminate the JSON-LD script element.
    const json = JSON.stringify(schema).replace(/</g, '\\u003c');
    tags.push(`<script id="portfolio-profile-schema" type="application/ld+json">${json}</script>`);
  }
  return clean.replace('</head>', `${tags.join('\n    ')}\n  </head>`);
}

// GitHub Pages serves /404.html with HTTP 404 for unknown URLs. Self-contained
// (inline CSS, absolute links) so it renders correctly at any depth, and noindex.
const notFoundPage = `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, follow" />
    <title>Không tìm thấy trang | Hoàng Thanh Khánh</title>
    <style>
      body{margin:0;min-height:100vh;display:grid;place-items:center;background:#FFFBF5;color:#292524;font-family:system-ui,sans-serif;text-align:center}
      h1{font-size:2rem;margin:0 0 .5rem}p{margin:0 0 1.5rem;color:#44403C}
      a{display:inline-block;padding:.75rem 1.5rem;border-radius:.75rem;background:#007BFF;color:#fff;text-decoration:none;font-weight:600}
    </style>
  </head>
  <body>
    <main>
      <h1>404 — Không tìm thấy trang</h1>
      <p>Trang bạn tìm không tồn tại hoặc đã được di chuyển.</p>
      <a href="/">Về trang chủ</a>
    </main>
  </body>
</html>
`;

function crawlFiles(urls, origin) {
  return {
    'robots.txt': `User-agent: *\nAllow: /\n${origin ? `\nSitemap: ${origin}sitemap.xml\n` : ''}`,
    ...(origin ? { 'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n` } : {}),
  };
}

export function technicalSeo({ command, mode }) {
  let root;
  let outDir;
  let domain;
  let origin;
  let indexable;
  return {
    name: 'portfolio-technical-seo',
    configResolved(config) {
      root = config.root;
      outDir = resolve(root, config.build.outDir);
      domain = readDomain(root);
      // Preserve indexing for the confirmed production site only.
      indexable = command === 'build' && mode === 'production' && Boolean(domain);
      origin = indexable ? `https://${domain}/` : null;
      if (!domain) config.logger.warn('No confirmed CNAME: canonical and indexing remain disabled.');
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, context) {
        const page = pages.find(item => resolve(root, item.entry) === resolve(context.filename));
        if (!page) throw new Error(`Configure canonical/indexability for HTML entry: ${context.filename}`);
        return pageHtml(html, origin ? new URL(page.path, origin).href : null, page.image, page.profile);
      },
    },
    generateBundle() {
      const urls = origin ? pages.map(page => new URL(page.path, origin).href) : [];
      for (const [fileName, source] of Object.entries(crawlFiles(urls, origin))) {
        this.emitFile({ type: 'asset', fileName, source });
      }
      this.emitFile({ type: 'asset', fileName: '404.html', source: notFoundPage });
      // Preview artifacts must not bind the production custom domain.
      if (indexable) this.emitFile({ type: 'asset', fileName: 'CNAME', source: `${domain}\n` });
    },
    configureServer(server) {
      serveCrawlFiles(server, crawlFiles([], null));
    },
    configurePreviewServer(server) {
      serveCrawlFiles(server, crawlFiles([], null));
      // Vite preview can serve a production build: keep its response noindex.
      server.middlewares.use((req, res, next) => {
        const reqPath = req.url?.split('?')[0];
        const matched = pages.find(
          (item) =>
            reqPath === item.path ||
            reqPath === `/${item.entry}` ||
            (item.path !== '/' && reqPath === item.path.slice(0, -1)),
        );
        if (!matched) return next();
        try {
          const html = readFileSync(resolve(outDir, matched.entry), 'utf8');
          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(req.method === 'HEAD' ? undefined : pageHtml(html, null, matched.image));
        } catch (error) { next(error); }
      });
    },
  };
}

function serveCrawlFiles(server, files) {
  server.middlewares.use((req, res, next) => {
    res.setHeader('X-Robots-Tag', 'noindex, follow');
    const name = req.url?.split('?')[0].slice(1);
    if (name === 'sitemap.xml' && !Object.hasOwn(files, name)) {
      res.statusCode = 404;
      res.end();
      return;
    }
    if (!Object.hasOwn(files, name)) return next();
    res.statusCode = 200;
    res.setHeader('Content-Type', name.endsWith('.xml') ? 'application/xml; charset=utf-8' : 'text/plain; charset=utf-8');
    res.end(req.method === 'HEAD' ? undefined : files[name]);
  });
}
