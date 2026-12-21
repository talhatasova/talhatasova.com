# Handoff: talhatasova.com portfolyo sitesi

_Son güncelleme: 2026-12-20_

## Hedef
talhatasova.com için kişisel portfolyo + özgeçmiş sitesi. İş başvurularında kullanılacak; hedef roller **Data Analyst / Cloud Architect / Software Developer**. Recruiter girince "looking good" demeli. Sıfırdan yazılmayacak: kanıtlanmış açık kaynak bir şablon forklanıp uyarlanacak.

Site **Cloud Resume Challenge** yöntemiyle AWS'de yayınlanacak (kullanıcı kesin istiyor), böylece sitenin kendisi de bir cloud projesi olacak:
https://cloudresumechallenge.dev/docs/the-challenge/

## Tamamlananlar
1. **Şablon araştırması:** [docs/research/portfolio-templates.md](research/portfolio-templates.md). Adaylar forklanabilir kod, satın alınabilir şablon, Figma tasarımı ve sadece ilham olarak ayrılmış. Lisans ve tarih bilgileri GitHub'dan alındı. Demolar henüz tarayıcıda açılıp bakılmadı.
2. **AWS kurulumu** (Agent Toolkit for AWS):
   - AWS CLI 2.44.5: `C:\Users\tasov\AppData\Local\Programs\Amazon\AWSCLIV2\aws.exe` (yeni terminallerde PATH'te olmalı)
   - Profil: `talhatasova`, Region `eu-north-1`, **new AWS experience** (hesap bir "project" içinde)
   - Hesap: `151110387724`, rol `AccountFullAccessRole`
   - Giriş `aws login --profile talhatasova` ile yapılıyor. Kimlik bilgileri 12 saat geçerli, 90 gün boyunca tarayıcıya tekrar girmeden yenileniyor.
   - 28 AWS skill'i `~/.claude/skills` altında kurulu. `aws-mcp` MCP sunucusu `~/.claude.json` içinde, `env.AWS_MCP_PROXY_PROFILES=talhatasova` ile ayarlı.
   - AWS kuralları [CLAUDE.md](../CLAUDE.md) içinde. **Rehberlik seviyesi: HIGH.**

3. **Plan:** `FREE`, 100 USD kredi, bitiş 2027-06-20 (`aws freetier get-account-plan-state`, 2026-12-20).
4. **Şablon: Magic UI Portfolio** seçildi, `site/` altına klonlandı (`.git` silindi, MIT LICENSE duruyor). Statik export çalışıyor, `pnpm build` komutu `site/out/` klasörünü üretiyor. Yapılan değişiklikler:
   - `next.config.mjs`: `output: "export"`, `trailingSlash: true`, `images.unoptimized`. `headers()` kaldırıldı. Güvenlik başlıkları (nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy) **CloudFront response headers policy'ye taşınacak.**
   - 3 `opengraph-image.tsx` dosyası: edge runtime yerine `force-static` kullanılıyor, fontlar `fs.readFile` ile okunuyor. Slug OG dosyası `generateStaticParams`'ı `./page`'den alıyor.
   - `blog/page.tsx`: `force-static`. `?page=N` çalışmıyor, her zaman 1. sayfa gösteriliyor. 5'ten fazla yazı olursa statik sayfalama gerekecek.

5. **Ana sayfa yeniden tasarlandı (2026-12-21):** tek ekranlık kart düzeni, rol filtresi (`?utm_role=`) ve `/cv` sayfası eklendi. Spec: [docs/design/home-spec.md](design/home-spec.md). Tasarım canvas'ı claude.ai artifact'i olarak duruyor (`b29b1803-e792-4d04-a395-123068d0ca00`). İçerik `site/src/data/resume.tsx` içinde ve hâlâ placeholder. Her öğenin `roles` alanı doldurulmalı.

## Bilinen sorunlar ve dikkat edilecekler
- `trailingSlash` nedeniyle `/blog/x/` adresi `blog/x/index.html` dosyasına gidiyor. CloudFront'ta alt dizinler için `index.html` ekleyen bir **CloudFront Function** gerekecek (Lambda@Edge yasak, CloudFront Functions serbest).
- OG görselleri uzantısız `opengraph-image` dosyaları olarak üretiliyor. S3'e yüklerken `Content-Type: image/png` verilmeli.
- `aws configure agent-toolkit` komutu en sonda `[WinError 2] The system cannot find the file specified` hatasıyla bitti. Skill'ler ve MCP ayarı bundan önce yazılmıştı, `list-available-skills` komutu 140 skill döndürüyor. Hatanın kaynağı bilinmiyor. aws-mcp araçları yeni oturumda çalışmazsa önce buraya bak.
- Windows konsolunda AWS CLI Unicode karakterlerde `charmap` hatası veriyor. Çözümü: `$env:PYTHONUTF8="1"; $env:PYTHONIOENCODING="utf-8"`.
- `~/.claude.json` dosyasında tekrar eden proje anahtarları var. PowerShell'in `ConvertFrom-Json` komutu bu dosyayı okurken hata veriyor. Dosyayı JSON olarak okuyup baştan yazma, sadece hedefli metin düzenlemesi yap.
- New AWS experience kısıtları: tüm bölgesel kaynaklar `eu-north-1`'de olmalı. CloudFront (global) ve ona bağlı ACM sertifikası us-east-1'de olabilir. **Lambda@Edge yasak**, StackSets ve cross-region işlemler yasak. Ayrıntılar CLAUDE.md'de.
5. **Altyapı kodu yazıldı (2026-12-20)**, henüz apply edilmedi. İçerik şimdilik placeholder.
   - Repo: https://github.com/talhatasova/talhatasova.com (public). Proje kökü git repo, `main` dalı.
   - `infra/bootstrap/`: Terraform state bucket'ı `talhatasova-tfstate-151110387724` **oluşturuldu** (local state, gitignore'da).
   - `infra/`: S3 (private) + CloudFront (OAC, CloudFront Function, güvenlik başlıkları, PriceClass_100) + ACM (us-east-1) + Cloudflare DNS + HTTP API → Lambda (python3.13, arm64) → DynamoDB + GitHub OIDC site-deploy rolü. API, CloudFront'ta `/api/*` altında (CORS yok).
   - `backend/counter/`: Lambda ve pytest testleri. `infra/edge-rewrite.test.js`: CloudFront Function testi (`node --test infra/`).
   - `.github/workflows/frontend.yml` (build → S3 sync → invalidation, OIDC), `backend.yml` (testler + fmt/validate).
   - Sitede `VisitorCounter` bileşeni var, `POST /api/visits` çağırıyor.

### Kararlar
- **DNS Cloudflare'de kalıyor** (Route 53 değil). Domain **Cloudflare Registrar**'da kayıtlı, nameserver değiştirilemiyor. Kayıtlar Terraform'un Cloudflare provider'ıyla yönetiliyor, `proxied=false`. Cloudflare Email Routing'in MX/SPF/DKIM kayıtlarına dokunulmuyor. Kullanıcı e-postayı aktif kullanmıyor.
- **WAF yok** (aylık yaklaşık 6–10 USD, krediyi yer). Yerine API Gateway throttling: 10 rps, burst 20.
- CloudFront access logları kapalı (maliyet). İstenirse eklenir.
- CSP başlığı yok: Next.js inline script'leri hash/nonce olmadan kırılır. İleride eklenebilir.

### Terraform'u yerelde çalıştırma
`infra/tf.ps1`, `aws login` kimliğini ortam değişkenine aktarıyor (Terraform `login_session` okuyamıyor, `credential_process` Windows'ta da çalışmadı). Cloudflare token'ını `~/.secrets/cloudflare-token` dosyasından okuyor. Kullanım: `cd infra; .\tf.ps1 plan`. Terraform winget ile kuruldu, yeni terminalde PATH'te olmalı.

## Canlı (2026-12-21)
https://talhatasova.com yayında. 26 kaynak apply edildi. CloudFront `E1PQAANF2AODNK` (`d1pe7944krsmk3.cloudfront.net`), bucket `talhatasova-site-151110387724`, API `kczqi8zagg`. Cloudflare token `~/.secrets/cloudflare-token` dosyasında. GitHub repo variables ayarlı: `AWS_SITE_DEPLOY_ROLE`, `SITE_BUCKET`, `DISTRIBUTION_ID`. `main`'e push edilince frontend otomatik deploy ediliyor.
Doğrulananlar: HTTPS, http/www/slash'sız adres yönlendirmeleri (301), blog sayfaları, OG `image/png`, 404 sayfası, S3'e doğrudan erişim 403, sayaç çalışıyor, güvenlik başlıkları geliyor, open redirect kapalı.
- GitHub OIDC **immutable subject** formatını kullanıyor: `repo:talhatasova@60284239/talhatasova.com@1504909324:...`. Yeni rol eklerken bu prefix'i kullan (`local.github_sub_prefix`).
- Sayaç kurulum testlerinden 2'de başladı.

## Sıradaki adımlar
1. Backend CI/CD: Terraform'un CI'dan apply yapması (ayrı, main + environment korumalı rol, Cloudflare token GitHub secret olarak).
6. İçerik: CV/proje bilgileri → `site/src/data/resume.tsx`, örnek blog yazıları ve logolar silinecek. CRC son adımı: blog yazısı.
3. Cloud Resume Challenge altyapısı (hepsi IaC ile):
   - S3 (private) + CloudFront (OAC) + ACM sertifikası (us-east-1)
   - talhatasova.com DNS ayarı (Route 53 ya da domainin bulunduğu registrar)
   - Ziyaretçi sayacı: API Gateway + Lambda + DynamoDB, hepsi `eu-north-1`'de
   - CI/CD: GitHub Actions ile build, S3'e sync ve CloudFront invalidation
4. Maliyet: işe başlamadan kullanıcıya hangi planda olduğunu (free/paid) ve spend limit durumunu sor (`aws freetier get-account-plan-state`).

## Yeni oturuma ilk prompt önerisi
> docs/HANDOFF.md'yi oku ve kaldığımız yerden devam et.
