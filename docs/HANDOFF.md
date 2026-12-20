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

## Bilinen sorunlar ve dikkat edilecekler
- `trailingSlash` nedeniyle `/blog/x/` adresi `blog/x/index.html` dosyasına gidiyor. CloudFront'ta alt dizinler için `index.html` ekleyen bir **CloudFront Function** gerekecek (Lambda@Edge yasak, CloudFront Functions serbest).
- OG görselleri uzantısız `opengraph-image` dosyaları olarak üretiliyor. S3'e yüklerken `Content-Type: image/png` verilmeli.
- `aws configure agent-toolkit` komutu en sonda `[WinError 2] The system cannot find the file specified` hatasıyla bitti. Skill'ler ve MCP ayarı bundan önce yazılmıştı, `list-available-skills` komutu 140 skill döndürüyor. Hatanın kaynağı bilinmiyor. aws-mcp araçları yeni oturumda çalışmazsa önce buraya bak.
- Windows konsolunda AWS CLI Unicode karakterlerde `charmap` hatası veriyor. Çözümü: `$env:PYTHONUTF8="1"; $env:PYTHONIOENCODING="utf-8"`.
- `~/.claude.json` dosyasında tekrar eden proje anahtarları var. PowerShell'in `ConvertFrom-Json` komutu bu dosyayı okurken hata veriyor. Dosyayı JSON olarak okuyup baştan yazma, sadece hedefli metin düzenlemesi yap.
- New AWS experience kısıtları: tüm bölgesel kaynaklar `eu-north-1`'de olmalı. CloudFront (global) ve ona bağlı ACM sertifikası us-east-1'de olabilir. **Lambda@Edge yasak**, StackSets ve cross-region işlemler yasak. Ayrıntılar CLAUDE.md'de.

## Sıradaki adımlar
1. ~~Şablon seçimi~~ (tamamlandı: Magic UI)
2. **Kullanıcının CV ve proje bilgilerini topla**, içeriği `site/src/data/resume.tsx` dosyasına yaz. Şablondaki örnek blog yazılarını (`site/content/*.mdx`) ve `site/public` içindeki örnek logoları değiştir ya da sil. Proje kökünde `git init` yapılacak.
3. Cloud Resume Challenge altyapısı (hepsi IaC ile):
   - S3 (private) + CloudFront (OAC) + ACM sertifikası (us-east-1)
   - talhatasova.com DNS ayarı (Route 53 ya da domainin bulunduğu registrar)
   - Ziyaretçi sayacı: API Gateway + Lambda + DynamoDB, hepsi `eu-north-1`'de
   - CI/CD: GitHub Actions ile build, S3'e sync ve CloudFront invalidation
4. Maliyet: işe başlamadan kullanıcıya hangi planda olduğunu (free/paid) ve spend limit durumunu sor (`aws freetier get-account-plan-state`).

## Yeni oturuma ilk prompt önerisi
> docs/HANDOFF.md'yi oku ve kaldığımız yerden devam et.
