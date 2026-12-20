# Portfolyo Şablonu Araştırması: talhatasova.com

**Kontrol tarihi:** 2026-12-20
**Hedef:** Data Analyst, Cloud Architect ve Software Developer başvurularında kullanılacak, recruiter'ın birkaç saniyede "looking good" diyeceği, fork'lanıp uyarlanabilecek bir portfolyo + CV sitesi.
**Yöntem:** Star, son push tarihi, lisans ve açık issue sayıları GitHub API'den (`gh repo view`, `gh api repos/<repo>/license`) 2026-12-20'de çekildi. Özellikler her reponun kendi README'sinden okundu. Pazar yerleri, ödül siteleri ve lisans bilgileri ilgili sitenin kendi sayfasından alındı. Listicle'lar yalnızca aday bulmak için kullanıldı.

> **Not:** Star ve tarih bilgileri tablodaki repo linkinden doğrulanabilir; kaynak listesi en sonda. "Stale" = son push 2024-12-20'den eski (2 yıldan fazla).

---

## 1. Özet ve en iyi seçimler

| # | Seçim | Kategori | Neden | Demo |
|---|---|---|---|---|
| 1 | **Magic UI Portfolio** (`magicuidesign/portfolio`) | Fork'lanabilir kod, MIT | Modern ve sakin bir görünümü var, hafif animasyonlar içeriyor. Tek bir `resume.tsx` dosyasından work, education, projects ve blog yönetiliyor. Next.js + shadcn/ui olduğu için Software Developer imajını da destekliyor. | https://portfolio-magicui.vercel.app |
| 2 | **DevPortfolio** (`RyanFitzgerald/devportfolio`) | Fork'lanabilir kod, MIT | Astro + Tailwind v4 kullanıyor. Hero, about, skills, experience, projects ve education bölümlerini tek bir `config.ts` dosyasından yönetiyor. CV'ye en yakın, recruiter'ın en hızlı tarayabileceği düzen bu. 5k star'ı var ve aktif. | https://ryanfitzgerald.github.io/devportfolio |
| 3 | **Tailwind Plus "Spotlight"** | Satın alınan şablon ($99, tek sefer) | Tailwind CSS ekibinin kendi tasarımı ve listedeki en "cilalı" seçenek. Work timeline, "Download CV" butonu, MDX makaleler ve Projects sayfası içeriyor. Kodu sende kalıyor, self-host edebilirsin. | https://spotlight.tailwindui.com |
| 4 | **Astro Sphere** (`markhorn-dev/astro-sphere`) | Fork'lanabilir kod, MIT | Projeler ve blog için ayrı sayfaları, arama, dark mode ve 100 Lighthouse skoru var. Data/cloud projelerini case-study olarak yazmak için en uygun yapı. | https://astro-sphere-demo.vercel.app |

**Ek öneri (hangi şablonu seçersen seç):** Cloud Architect konumlanması için siteyi **Cloud Resume Challenge** formatında yayınlayabilirsin: AWS/Azure/GCP üzerinde statik hosting, HTTPS, DNS, ziyaretçi sayacı (API + DB), IaC ve CI/CD ([cloudresumechallenge.dev](https://cloudresumechallenge.dev/docs/the-challenge/)). Böylece sitenin kendisi bir cloud projesine dönüşür. Bunun bir şablon olmadığını, şablonun üzerine eklenen bir altyapı katmanı olduğunu unutma.

---

## 2. Tüm adayların karşılaştırması

### 2a. Fork'lanabilir açık kaynak kod (GitHub)

| Repo | Demo | Stars | Son push | Lisans | Stack | İçerik nereden düzenleniyor | Durum / Risk |
|---|---|---|---|---|---|---|---|
| [magicuidesign/portfolio](https://github.com/magicuidesign/portfolio) | [demo](https://portfolio-magicui.vercel.app) | 1,579 | 2026-01-13 | MIT | Next.js 16, React 19, Tailwind, shadcn/ui, Motion, next-themes | Tek dosya `src/data/resume.tsx` | Aktif, 20 açık issue |
| [RyanFitzgerald/devportfolio](https://github.com/RyanFitzgerald/devportfolio) | [demo](https://ryanfitzgerald.github.io/devportfolio) | 5,010 | 2026-05-14 | MIT | Astro, Tailwind v4, TypeScript | Tek dosya `src/config.ts` | Aktif, 21 açık issue |
| [markhorn-dev/astro-sphere](https://github.com/markhorn-dev/astro-sphere) | [demo](https://astro-sphere-demo.vercel.app) | 698 | 2025-06-16 | MIT | Astro, Tailwind, az miktarda SolidJS | Markdown/MDX içerik + config | ~1.5 yıldır push yok, 0 açık issue |
| [markhorn-dev/astro-nano](https://github.com/markhorn-dev/astro-nano) | [demo](https://astro-nano-demo.vercel.app) | 960 | 2025-06-16 | MIT | Astro, Tailwind | Markdown/MDX + config | Çok minimal, ~1.5 yıldır push yok |
| [webrating/starfolio](https://github.com/webrating/starfolio) | [demo](https://astro-portfolio-template.stackrater.io) | 65 | 2026-06-18 | MIT | Astro v6 (Magic UI portfolyosunun Astro portu) | TypeScript resume data, "3 dosya" | Küçük topluluk |
| [nbakh16/career-portfolio-template](https://github.com/nbakh16/career-portfolio-template) | [demo](https://careerportofio.netlify.app) | 43 | 2026-09-05 | MIT | Astro v6, Tailwind 4 | JSON (`src/data/`) | Küçük topluluk; JSON-LD ve `llms.txt` desteği var |
| [immois/astro-zen](https://github.com/immois/astro-zen) | [demo](https://astro-zen.vercel.app) | 88 | 2026-09-25 | MIT | Astro, Tailwind | Tek config dosyası | Küçük topluluk |
| [cobiwave/simplefolio](https://github.com/cobiwave/simplefolio) | [demo](https://the-simplefolio.netlify.app/) | 14,242 | 2026-12-18 | MIT | HTML + Tailwind v4 + GSAP (Vite/pnpm) | `index.html` doğrudan | Aktif; tek sayfa, çok basit |
| [gurusabarish/hugo-profile](https://github.com/gurusabarish/hugo-profile) | [demo](https://hugo-profile.netlify.app) | 1,094 | 2026-10-11 | MIT | Hugo | `hugo.yaml` | Aktif, 48 açık issue |
| [timlrx/tailwind-nextjs-starter-blog](https://github.com/timlrx/tailwind-nextjs-starter-blog) | [demo](https://tailwind-nextjs-starter-blog.vercel.app/) | 10,545 | 2026-02-08 | MIT | Next.js, Tailwind, MDX | MDX + `siteMetadata` | Blog odaklı, portfolyo bölümü sınırlı |
| [vercel/examples – Portfolio Starter Kit](https://github.com/vercel/examples/tree/main/solutions/blog) | [demo](https://portfolio-blog-starter.vercel.app) | (monorepo) | — | MIT | Next.js, MDX, Tailwind v4 | MDX | Çok yalın, iskelet gibi |
| [ashutosh1919/masterPortfolio](https://github.com/ashutosh1919/masterPortfolio) | [demo](https://ashutoshhathidara.com) | 4,226 | 2026-01-20 | MIT | React (CRA tarzı) | `src/portfolio.js` | Certifications bölümü hazır; görünümü eskimiş |
| [saadpasta/developerFolio](https://github.com/saadpasta/developerFolio) | [demo](https://developerfolio.js.org/) | 6,681 | 2024-12-16 | **GPL-3.0** | React | `src/portfolio.js` | ⚠️ Stale, repo açıklaması "not actively maintained" diyor, 162 açık issue. GPL olduğu için türev kodun da GPL kalması gerekir. |
| [bchiang7/v4](https://github.com/bchiang7/v4) | [demo](https://v4.brittanychiang.com/) | 8,299 | 2024-07-28 | MIT + README'de atıf şartı | Gatsby | Markdown + hardcoded | ⚠️ Stale (Gatsby). README "yes, with attribution" diyor. Tasarım çok kopyalandığı için recruiter'lar tanıyabilir. |
| [soumyajit4419/Portfolio](https://github.com/soumyajit4419/Portfolio) | [demo](https://soumyajit.vercel.app/) | 6,539 | 2025-10-17 | **LICENSE dosyası yok** | React, React-Bootstrap | Hardcoded JSX (`src/components/`) | ⚠️ Lisans yoksa yasal olarak tüm hakları saklıdır. README credit istiyor. 146 açık issue. |
| [craftzdog/craftzdog-homepage](https://github.com/craftzdog/craftzdog-homepage) | [demo](https://www.craftz.dog/) | 2,465 | 2026-12-09 | MIT + özel şart | Waku, React Three Fiber, MDX | MDX | ⚠️ Atıf linki zorunlu, 3D diorama ve voxel köpek "all rights reserved". Sanatsal bir site, CV için uygun değil. |
| [once-ui-system/magic-portfolio](https://github.com/once-ui-system/magic-portfolio) | [site](https://magic-portfolio.com) | 1,436 | 2026-12-15 | **CC BY-NC 4.0** | Next.js, Once UI | `once-ui.config.ts` + MDX | ⚠️ NonCommercial lisans ve atıf zorunlu. İş başvurusu sitesi gri alanda kalıyor. Demo, kontrol sırasında curl ile yanıt vermedi. |
| [MaximeHeckel/blog.maximeheckel.com](https://github.com/MaximeHeckel/blog.maximeheckel.com) | [site](https://blog.maximeheckel.com) | 752 | 2026-12-08 | Kod MIT, içerik CC BY-NC | Next.js, Stitches, MDX | MDX | Şablon değil, kişisel blog. Sadece ilham için. |
| [brunosimon/folio-2025](https://github.com/brunosimon/folio-2025) | [site](https://bruno-simon.com) | 2,144 | 2026-11-04 | MIT | Three.js (3D oyun) | Kod | Çok etkileyici ama CV için aşırı. Kişisel 3D içeriği kopyalamak etik değil. |
| [leerob/next-mdx-blog](https://github.com/leerob/next-mdx-blog) | [demo](https://next-blog-mdx.vercel.app) | 7,571 | 2026-12-20 | **LICENSE dosyası yok** (API 404) | Next.js, MDX | MDX | ⚠️ Lisans belirsiz; blog şablonu. |
| [CaiJimmy/hugo-theme-stack](https://github.com/CaiJimmy/hugo-theme-stack) | [demo](https://stack.cai.im) | 6,486 | 2026-12-08 | GPL-3.0 | Hugo | Markdown + config | Blog teması, portfolyo değil. |
| [adrianhajdin/portfolio_website](https://github.com/adrianhajdin/portfolio_website) | — | 3,489 | 2024-07-18 | LICENSE dosyası yok | React | Hardcoded | ⚠️ Stale ve lisanssız. Elendi. |

### 2b. Satın alınan / platformda kullanılan şablonlar

| Şablon | Fiyat | Kod sende mi? | Custom domain | Lisans özeti | Demo |
|---|---|---|---|---|---|
| **Tailwind Plus – Spotlight** | $99 tek sefer veya Tailwind Plus paketiyle | Evet, Next.js + Tailwind kaynak kodu | Kendi hosting'inde serbest | Sınırsız kişisel ve ticari proje. Kaynağı yeniden dağıtamaz, birden fazla müşteriye satılan şablona çeviremezsin. | https://spotlight.tailwindui.com |
| **Aceternity UI – Sidefolio / Minimalist Portfolio** | Ücretsiz | Evet, Next.js + Tailwind + Motion | Serbest | Kişisel site end product olarak serbest; kaynağı yeniden dağıtamaz/satamazsın; atıf şartı belirtilmemiş | ui.aceternity.com/templates (template-preview sayfaları) |
| **Aceternity UI – DevPro / Minimal Portfolio** | $49 / $59, All-Access $169'dan başlıyor | Evet | Serbest | Aynı lisans | ui.aceternity.com/templates/devpro-portfolio-template |
| **HTML5 UP** şablonları | Ücretsiz (atıfsız kullanım için Pixelarity $19) | Evet, saf HTML/CSS | Serbest | CC BY 3.0, HTML5 UP'a atıf zorunlu | https://html5up.net |
| **Framer** portfolyo şablonları (Jett, Carme, Halvor vb. ücretsiz; Vertical $129, Varlon $99 vb.) | Şablon $0–129 + custom domain için Basic plan $10/ay | ❌ Resmi HTML export yok; yalnızca reverse proxy ya da 3. parti eklenti | Ücretli planla | Hosting'e bağımlısın (lock-in) | framer.com/marketplace/templates/category/portfolio |
| **Webflow** şablonları | Şablon + Site plan (Basic $15/ay, yıllık) | Kod export için Workspace "Core" plan ($19/ay, yıllık). Export'ta CMS ve formlar gelmiyor. | Site plan ile | Lock-in yüksek | webflow.com/templates |
| **ThemeForest** (MegaOne $14, Pofo $19, Trydo React $29 vb.) | $11–29 | Evet (HTML/React) | Serbest | Envato Regular License | themeforest.net/category/site-templates/creative/portfolio |
| **Astro Themes pazarı (ücretli paketler)** | Flowmance, RNN Studio, Ink Studio bundle'ları; fiyat listede görünmüyor | Evet | Serbest | Satıcıya göre değişiyor | astro.build/themes |

### 2c. Uygulanması gereken tasarım dosyaları (Figma)

Bu dosyalarda kod yok, tasarımı sıfırdan koda dökmen gerekiyor. Efor yüksek; "sıfırdan yapmayalım" hedefiyle çelişiyor.

| Dosya | Not |
|---|---|
| [Modern Minimal Portfolio … for Developers](https://www.figma.com/community/file/1514602798899009405/modern-minimal-portfolio-website-design-template-for-developers) | Listing'e göre kişisel ve ticari kullanım serbest, değiştirmeden yeniden satmak yasak |
| [Portfolio for Developers Concept V.2.1](https://www.figma.com/community/file/1100794861710979147/portfolio-for-developers-concept-v-2-1) | VS Code temalı; listing açık kaynak bir GitHub repo ve demo linkliyor |
| [Developer Portfolio Website UI](https://www.figma.com/community/file/1674127317318738993/developer-portfolio-website-ui-modern-responsive) | Skills, projects, experience ve contact bölümleri var |
| [Software developer portfolio](https://www.figma.com/community/file/1124669212090570174/software-developer-portfolio) | Tek sayfa, CC BY 4.0 |

> Figma Community sayfaları otomatik isteklere 403 döndü. Lisans notları arama sonuçlarındaki listing açıklamalarından alındı; kullanmadan önce dosya sayfasında doğrulanmalı.

### 2d. Sadece ilham (kopyalanamaz)

| Site | Neden bakmaya değer | Kod durumu |
|---|---|---|
| [brittanychiang.com](https://brittanychiang.com/) (v5) | Recruiter-dostu düzenin altın standardı: solda sabit isim ve nav, sağda About, numaralı Experience timeline (tech tag'li), "View Full Résumé" PDF ve Projects. Footer'a göre Next.js + Tailwind ile yapılmış, Vercel'de yayında. | v5 kaynağı açık değil (`bchiang7/v5` bulunamadı); v4 atıf şartıyla açık |
| [Quynh Folio](https://www.awwwards.com/sites/quynh-folio) (quynh.moe) | Awwwards SOTD + Developer Award (17 Ara 2026). GSAP, Lottie, Vite; light/dark, case study sayfaları var. | Kapalı; bir tasarımcı portfolyosu |
| [Awwwards Portfolio kategorisi](https://www.awwwards.com/websites/portfolio/) | Güncel ödüllü portfolyolar | İlham |
| [CSS Design Awards galerisi](https://www.cssdesignawards.com/website-gallery?cat=27) | Örn. John Angelo — Portfolio (WOTD adayı) | İlham |
| [siteInspire – Portfolio](https://www.siteinspire.com/websites?categories=19) | Ağırlıkla tasarımcı/sanatçı portfolyoları | İlham |
| [bruno-simon.com](https://bruno-simon.com) | 3D oyun portfolyosu; "wow" etkisi yüksek ama recruiter için fazla | Kod MIT, kişisel 3D içerik kopyalanmamalı |
| [gaboelc.dev](https://www.gaboelc.dev/) ([repo](https://github.com/Gaboelc/Portfolio-Gaboelc)) | Gerçek bir **Data Analyst** portfolyosu (Astro, Cloudflare Pages) | GPL-3.0, 0 star; fikir almak için |
| [Cloud Resume Challenge](https://cloudresumechallenge.dev/docs/the-challenge/) | Cloud rolleri için tanınan format: sertifika + statik site + HTTPS/DNS + API/DB sayacı + IaC + CI/CD + blog. AWS, Azure ve GCP sürümleri var. | Bir şablon değil, bir proje formatı |

> godly.website artık recent.design'a yönleniyor (301) ve portfolyo filtresi yok; değerlendirme dışı bıraktım.

---

## 3. Aday notları

**magicuidesign/portfolio (Dillion Verma, Magic UI).** Tek kolon, ortalanmış ve sade bir düzen. Avatar ve kısa bio ile açılıyor; work ve education logolu kartlarla, projeler görsel ve tech tag'li kartlarla gösteriliyor. Sayfanın altında "dock" tarzı bir nav var. `resume.tsx` içindeki alanlar: `skills`, `navbar`, `contact`, `work`, `education`, `projects`, `hackathons`. `hackathons` bölümü küçük bir uyarlamayla **Certifications** (AWS/Azure) bölümüne çevrilebilir. Blog dahil, `next-themes` ile dark mode var, Vercel'e tek tıkla deploy ediliyor. README ve LICENSE MIT. Magic UI kendi sitesinde bunu ücretsiz template olarak listeliyor. [README](https://github.com/magicuidesign/portfolio), [Magic UI docs](https://magicui.design/docs/templates/portfolio)

**RyanFitzgerald/devportfolio.** Tamamen yeniden yazılmış v2. Statik Astro sitesi, Tabler Icons kullanıyor, accent rengi tek bir hex değerinden değişiyor. Config'ten kaldırdığın bölüm otomatik gizleniyor. Bileşenler: Hero, About, Experience, Projects, Education, Header, Footer. Blog ve certifications bölümü **yok** (eklenmesi kolay). README dark mode'dan söz etmiyor. Repoda `CLAUDE.md` ve `.cursor/rules` hazır geliyor. Netlify, Vercel ve GitHub Pages'e deploy edilebiliyor. [README](https://github.com/RyanFitzgerald/devportfolio)

**markhorn-dev/astro-sphere.** Paco Coursey, Lee Robinson ve Hayden Bleasel'den esinlenmiş. Light/dark mode, partikül/meteor animasyonları, posts ve projects araması, sitemap, RSS, MDX var. README'ye göre Lighthouse 100 ve "tüm sayfalar 100kb altı". Projeleri ayrı sayfalarda MDX case study olarak yazmaya uygun. Son push 2025-06; stale değil ama yavaşlamış. [README](https://github.com/markhorn-dev/astro-sphere)

**markhorn-dev/astro-nano.** Sphere'in daha minimal hali; aynı özellikler, daha az görsel efekt. [README](https://github.com/markhorn-dev/astro-nano)

**webrating/starfolio.** Magic UI portfolyosunun Astro v6 portu. Bölümler koddan bağımsız açılıp kapatılabiliyor ve yeniden sıralanabiliyor, shadcn temaları destekleniyor, Cloudflare için önceden yapılandırılmış. Magic UI görünümünü daha hafif bir statik sitede istiyorsan iyi bir alternatif; ama topluluğu küçük (65 star). [Astro themes sayfası](https://astro.build/themes/details/starfolio/)

**nbakh16/career-portfolio-template.** JSON-first yapıda; 4 tema ve her birinde light/dark var. JSON-LD (`jobTitle`), sitemap ve `/llms.txt` üretiyor; SEO ve AI crawler'lar için iyi. Topluluk küçük. [Astro themes](https://astro.build/themes/details/career-portfolio-data-driven-astro-ssg/), [repo](https://github.com/nbakh16/career-portfolio-template)

**cobiwave/simplefolio.** Listedeki en çok star'lı repo (14k). 5 bölümlü tek sayfa, GSAP ScrollTrigger ile reveal animasyonları, `public/assets/resume.pdf` için "View Resume" butonu. Deploy için Netlify öneriliyor, CI de var. İçerik `index.html`'de doğrudan düzenleniyor; config dosyası yok. Görünümü sade ama biraz "template gibi" duruyor. [README](https://github.com/cobiwave/simplefolio)

**gurusabarish/hugo-profile.** `hugo.yaml` ile experience, education, projects, **achievements** ve resume butonu yönetiliyor, bölümler `disable*` bayraklarıyla kapatılabiliyor. Light/dark/auto ve i18n desteği var (EN/ES/FR; TR eklenebilir). Hugo bilen biri için çok rahat; görsel olarak biraz Bootstrap havasında. [README](https://github.com/gurusabarish/hugo-profile)

**ashutosh1919/masterPortfolio.** Certifications, experience ve resume viewer bölümleri hazır, birkaç renk teması var. Görünümü 2019 dönemi React portfolyolarına benziyor. [README](https://github.com/ashutosh1919/masterPortfolio)

**saadpasta/developerFolio.** Bölüm listesi zengin: Work Experience, Achievements & Certifications, Blogs (Medium), GitHub pinned projeleri, resume PDF. Ancak repo açıklamasında "not actively maintained" yazıyor, son push 2024-12 ve 162 açık issue var. GPL-3.0 nedeniyle önermiyorum. [README](https://github.com/saadpasta/developerFolio)

**bchiang7/v4.** Ünlü navy + yeşil tasarım. README'de "plagiarism is bad… give me proper credit" yazıyor. Gatsby kullanıyor ve 2024-07'den beri push yok. Tasarım binlerce kez fork'landığı için recruiter'ların gözünde "kopya" algısı riski var. [README](https://github.com/bchiang7/v4)

**soumyajit4419/Portfolio.** Particle arka planlı, çok sayfalı React-Bootstrap sitesi. LICENSE dosyası yok (GitHub API 404). İçerik hardcoded JSX içinde. [README](https://github.com/soumyajit4419/Portfolio)

**craftzdog/craftzdog-homepage.** Artık Waku + React Three Fiber ile yapılmış bir voxel diorama sitesi. Lisansı atıf linki istiyor ve 3D modeli yasaklıyor. CV amacına uygun değil. [LICENSE](https://github.com/craftzdog/craftzdog-homepage/blob/main/LICENSE)

**once-ui-system/magic-portfolio.** Görsel olarak güçlü: 5 "aesthetic" preset, about/CV sayfası, MDX projeler, gallery. Ancak **CC BY-NC 4.0**; NonCommercial kısıtı nedeniyle iş arama sitesi gri alanda kalıyor. Ücretli Once UI Pro lisansı bu kısıtı kaldırıyor. [README](https://github.com/once-ui-system/magic-portfolio)

**Tailwind Plus Spotlight.** Demoda nav'da About, Articles, Projects, Speaking ve Uses var. Ana sayfada intro, fotoğraf şeridi, makaleler, newsletter kutusu, **Work timeline** ve **"Download CV"** butonu bulunuyor. Next.js + Tailwind + MDX. Tasarım kalitesi listedeki en yüksek, ama ücretli ve repo açık değil. Tailwind Plus sayfaları login arkasında olduğundan fiyat ve lisans arama sonucundan alındı ($99 tek sefer; sınırsız kişisel/ticari proje). Satın almadan önce kontrol edilmeli. [Demo](https://spotlight.tailwindui.com), [ürün sayfası](https://tailwindcss.com/plus/templates/spotlight)

**Aceternity UI şablonları.** Sidefolio ve Minimalist Portfolio ücretsiz; DevPro $49, Minimal Portfolio $59. Hepsi Next.js + Tailwind + Motion. Lisans kişisel siteye izin veriyor, kaynağın yeniden dağıtımını yasaklıyor. Aceternity'nin animasyonlu görünümü "göze hitap" için güçlü. [Templates](https://ui.aceternity.com/templates), [Licence](https://ui.aceternity.com/licence)

**Framer / Webflow.** Görsel olarak çok güzel şablonlar var ve kod yazmadan düzenleniyor. Ama aylık ücret ödüyorsun ve platforma bağımlı kalıyorsun. Framer resmi olarak HTML export sunmuyor; Webflow export için ayrı bir Workspace planı istiyor. Ayrıca Software Developer ve Cloud rollerinde "siteyi kendim yazdım ve deploy ettim" demek recruiter ve teknik mülakatçı için ek bir artı; bu iki platformla bu artıyı kaybediyorsun.

---

## 4. Öneri ve gerekçe

Kriterler: (1) Recruiter'ın 5 saniyede rolü, deneyimi ve CV linkini görmesi, (2) data, cloud ve dev üçlüsünü proje kartları ve tech tag'lerle gösterebilmek, (3) içeriğin tek bir config veya MDX dosyasından güncellenmesi, (4) MIT benzeri izin verici lisans ve atıf zorunluluğunun olmaması, (5) modern görünüm.

1. **Magic UI Portfolio: ilk tercih.** En "2025–2026 modern dev portfolyosu" görünen seçenek bu. Tek config dosyası, blog ve dark mode var; MIT lisanslı ve atıf zorunlu değil. Certifications için `hackathons` bölümünü yeniden adlandırmak yeterli. *Trade-off:* Next.js, Astro'ya göre daha ağır. Projeler için ayrı case-study sayfası yok; MDX blog bu ihtiyacı karşılayabilir. Çok kullanıldığı için tasarımın özelleştirilmesi (renk, tipografi) önerilir. Aynı görünüm Astro'da istenirse Starfolio kullanılabilir.
2. **DevPortfolio: en hızlı ve en "CV gibi" seçenek.** Recruiter için en okunaklı düzen; bir akşamda bitirilebilir. *Trade-off:* Görsel olarak daha sade, "wow" etkisi daha az. Blog ve certifications bölümü eklenmeli; dark mode README'de belirtilmemiş.
3. **Tailwind Plus Spotlight: bütçe varsa en cilalı seçenek.** Profesyonel tasarımcı işi; Work timeline ve Download CV hazır. *Trade-off:* $99. Kaynak public repoya konamaz (lisans yeniden dağıtımı yasaklıyor), dolayısıyla sitenin kodunu GitHub'da açık sergilemek mümkün olmaz.
4. **Astro Sphere: projeleri case study olarak anlatmak istersen.** Projects sayfası, arama ve MDX ile data analizleri ve cloud mimari diyagramları uzun formda anlatılabilir. Lighthouse 100. *Trade-off:* Experience timeline yok, eklenmeli. Son push 2025-06.

**Genel tavsiye:** Magic UI Portfolio (ya da Astro tercih edersen DevPortfolio) seç. Üzerine şunları ekle: **Certifications** bölümü (AWS/Azure rozetleri), her proje için **tech tag + "problem → mimari → sonuç (metrik)"** formatında kısa case study ve **Download CV (PDF)** butonu. Hosting'i AWS (S3 + CloudFront) ya da Azure Static Web Apps üzerinde, IaC ve CI/CD ile kurarak Cloud Resume Challenge'ı da tamamlamış olursun. Böylece site hem portfolyo hem de bir cloud projesi olur.

Elenenler: developerFolio (GPL, bakımsız), bchiang7/v4 (stale, atıf zorunlu, aşırı kopyalanmış), soumyajit4419 (lisanssız), once-ui magic-portfolio (CC BY-NC), craftzdog (atıf + 3D asset kısıtı), Framer/Webflow (lock-in, aylık ücret).

---

## 5. Kaynaklar

**GitHub (stars, push tarihi, lisans ve issue sayıları `gh` CLI / GitHub REST API ile, 2026-12-20):**
- https://github.com/magicuidesign/portfolio · https://github.com/magicuidesign/portfolio/blob/main/src/data/resume.tsx
- https://github.com/RyanFitzgerald/devportfolio
- https://github.com/markhorn-dev/astro-sphere · https://github.com/markhorn-dev/astro-nano
- https://github.com/webrating/starfolio · https://github.com/nbakh16/career-portfolio-template · https://github.com/immois/astro-zen
- https://github.com/cobiwave/simplefolio · https://github.com/gurusabarish/hugo-profile
- https://github.com/timlrx/tailwind-nextjs-starter-blog · https://github.com/vercel/examples/tree/main/solutions/blog
- https://github.com/ashutosh1919/masterPortfolio · https://github.com/saadpasta/developerFolio
- https://github.com/bchiang7/v4 · https://github.com/soumyajit4419/Portfolio
- https://github.com/craftzdog/craftzdog-homepage/blob/main/LICENSE
- https://github.com/once-ui-system/magic-portfolio/blob/main/LICENSE
- https://github.com/MaximeHeckel/blog.maximeheckel.com · https://github.com/brunosimon/folio-2025
- https://github.com/leerob/next-mdx-blog · https://github.com/CaiJimmy/hugo-theme-stack · https://github.com/adrianhajdin/portfolio_website
- https://github.com/Gaboelc/Portfolio-Gaboelc

**Şablon pazarları ve galeriler:**
- Magic UI: https://magicui.design/docs/templates/portfolio
- Vercel templates: https://vercel.com/templates/portfolio · https://vercel.com/templates/next.js/portfolio-starter-kit · https://vercel.com/templates/astro/astrozen
- Astro themes: https://astro.build/themes/ · https://astro.build/themes/details/starfolio/ · https://astro.build/themes/details/career-portfolio-data-driven-astro-ssg/
- Tailwind Plus Spotlight: https://tailwindcss.com/plus/templates/spotlight · demo https://spotlight.tailwindui.com (fiyat ve lisans arama sonucundan; sayfa login arkasında)
- Aceternity UI: https://ui.aceternity.com/templates · https://ui.aceternity.com/licence · https://ui.aceternity.com/templates/devpro-portfolio-template
- HTML5 UP: https://html5up.net/license
- Framer: https://www.framer.com/marketplace/templates/category/portfolio/ · https://www.framer.com/pricing · https://www.framer.com/help/articles/can-i-export-my-website-to-html-and-self-host-it/ · https://www.framer.com/help/articles/how-to-self-host-using-reverse-proxy/
- Webflow: https://webflow.com/pricing · https://help.webflow.com/hc/en-us/articles/33961386739347-How-do-I-export-my-Webflow-site-code
- ThemeForest: https://themeforest.net/category/site-templates/creative/portfolio
- Figma Community: yukarıdaki 2c tablosundaki dosya linkleri

**Ödül ve ilham kaynakları:**
- https://www.awwwards.com/websites/portfolio/ · https://www.awwwards.com/sites/quynh-folio
- https://www.cssdesignawards.com/website-gallery?cat=27
- https://www.siteinspire.com/websites?categories=19
- https://brittanychiang.com/
- https://cloudresumechallenge.dev/docs/the-challenge/
