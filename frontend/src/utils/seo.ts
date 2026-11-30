export interface RouteSeoMeta {
  title?: string;
  description?: string;
  robots?: string;
  canonicalPath?: string;
}

const SITE_URL = 'https://dorgardoon.ir';
const DEFAULT_TITLE = 'دور‌گردون | سامانه هوشمند رزرو نوبت آنلاین و مدیریت زمان کسب‌وکارها';
const DEFAULT_DESCRIPTION =
  'دور‌گردون؛ پلتفرم رزرو نوبت آنلاین با تقویم شمسی و جلوگیری خودکار از تداخل نوبت‌ها. صفحه اختصاصی کسب‌وکار خود را بسازید و بدون تماس تلفنی نوبت بگیرید.';
const DEFAULT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(url: string): void {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function applyRouteSeo(seo: RouteSeoMeta, currentPath: string): void {
  const title = seo.title ?? DEFAULT_TITLE;
  const description = seo.description ?? DEFAULT_DESCRIPTION;
  const robots = seo.robots ?? DEFAULT_ROBOTS;
  const normalizedPath = seo.canonicalPath ?? (currentPath.startsWith('/') ? currentPath : `/${currentPath}`);
  const canonicalUrl = `${SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;

  document.title = title;
  setMetaTag('name', 'description', description);
  setMetaTag('name', 'robots', robots);
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);
  setCanonicalLink(canonicalUrl);
}
