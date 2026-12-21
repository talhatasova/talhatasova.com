# Spec: Ana sayfa (A v4) ve /cv

_Son güncelleme: 2026-12-21. Kaynak tasarım: canvas artifact `b29b1803-e792-4d04-a395-123068d0ca00`, artboard'lar `Main.dc.html` (A v4) ve `Cv.dc.html`._

## Genel bakış
Ana sayfa tek ekranlık bir pano. İşe alımcı sayfayı açtığında kim olduğunu, açık olduğu rolleri, deneyimini ve projelerini kaydırmadan görür. Üstteki **rol filtresi** seçilen role uymayan deneyim, proje ve becerileri soluklaştırır, dersleri daraltır. Başvuru linkinde `?utm_role=<rol>` varsa sayfa o rol seçili açılır. Yoksa ya da rol tanınmıyorsa `All` seçilidir ve her şey görünür.

Görünüm Magic UI portfolio şablonundan gelir: Geist fontları, üstte FlickeringGrid ve dock (masaüstünde üst ortada, mobilde altta). Değişen yalnızca yerleşim. Dar tek kolon yerine üç kolonlu bir kart düzeni geliyor.

`/cv` sayfası CV'yi tarayıcıda HTML olarak gösterir. Yazdırılabilir, varsa PDF de indirilebilir.

İçerik şimdilik placeholder. Bu spec yapıyı ve davranışı tanımlar, metinleri tanımlamaz.

## Yerleşim

### Masaüstü, tek ekran modu (genişlik ≥ 1100px ve yükseklik ≥ 680px)
```
┌ FlickeringGrid (üstte 100px, aşağı doğru solar, içeriğin arkasında) ──────────────┐
│ (All)(Data Analyst)(Cloud Architect)(Software Dev)  [ dock ]  [rozet] [özet]      │  üst şerit, 88px
├──────────────┬─────────────────────────┬───────────────────────────────────────────┤
│ Profil kartı │ Experience (%50,         │ Projects (tam yükseklik,                  │
│ (flex-1)     │  iç kaydırma)            │  iç kaydırma)                             │
│              │                          │                                           │
├──────────────┼─────────────────────────┤                                           │
│ Skills       │ Education & courses      │                                           │
│ (sabit)      │ (%50, iç kaydırma)       │                                           │
├──────────────┴─────────────────────────┴───────────────────────────────────────────┤
│ footer: referans · ziyaret sayısı · ©                                               │
└─────────────────────────────────────────────────────────────────────────────────────┘
```
- Kök eleman `h-dvh`, dikey flex. Mobilde dock altta olduğu için alt boşluk `pb-[84px]`, `xl` (≥1280px) ve üstünde `pb-3`.
- Dock `xl` ve üstünde `top-4`, ortada. Üst şerit `xl:h-[88px]` ile dock ile aynı hizada. "Show work for" etiketi bu genişlikte `sr-only`.
- 1280–1500px arasında rol hapları dock'a çarpmasın diye dock `pl-40` ile sağa kayar. 1500px üstünde tam ortadadır.
- Sol kolon: Profil `flex-1`. Münih kapağı `clamp(92px, 22vh, 190px)`, butonlar `mt-auto` ile kartın dibinde. Altında kompakt Skills (logo + isim hapları, `flex-wrap`).
- Orta kolon: Experience ve Education `flex-1 basis-0` ile yarı yarıya bölünür. Son 2–3 rol ve iki okul aynı anda görünür. Her okul tek satır, dersleri yan yana sarılır.
- Sağ kolon: Projects tüm yüksekliği alır.
- Konteyner: `max-w-[1480px] mx-auto px-5`.
- Ana grid: 12 kolon, `gap-3.5` (14px). Kolonlar 3 / 5 / 4. Grid `flex-1 min-h-0`.
- Her kolon dikey flex, `gap-3.5 min-h-0`. Esneyen kart `flex-1 min-h-0` alır. Liste alanı `overflow-y-auto` ile kaydırılır, sayfa kaydırılmaz.
- Neden: 15.6" laptoplar (1536×864, %125 ölçek) için tasarlandı. Bu modda sayfa hiç kaydırılmaz, çok içerik olunca yalnızca kartın içi kayar.

### Doğal kaydırma modu (genişlik < 1100px veya yükseklik < 680px)
- Yükseklik sabitlemesi ve iç kaydırma kalkar. Kartlar içerik kadar uzar, sayfa normal kaydırılır.
- 1100px'in altında tek kolon olur. Kolon sarmalayıcıları `display: contents` alır. Kart sırası `order` ile belirlenir: Profil, Experience, Projects, Skills, Education. Dock bu modda altta kalır.
- 1366×768 gibi kısa ekranlar da bu moda düşer. İçeriğin kesilmesi yerine sayfa kaydırılır.
- Filtre çubuğu mobilde alt satıra kayar (wrap). Özet metni ayrı bir satıra iner.

## Tasarım token'ları
`globals.css` dosyasına eklenecekler, açık ve koyu tema için:

| Token | Açık | Koyu | Kullanım |
|---|---|---|---|
| `--page` | `#F2F4F7` | `#0B0E13` | Ana sayfa zemini (kartlar bunun üstünde) |
| `--card` | mevcut (beyaz) | mevcut | Kart zemini |
| `--border` | mevcut | mevcut | Kart ve satır çizgileri |
| `--brand` | `#1F3A5F` | `#9CBBE3` | Birincil buton, seçili filtre, linkler, Münih siluetleri |
| `--brand-foreground` | `#FFFFFF` | `#0B0E13` | Brand üstündeki metin |
| `--success` | `#16A34A` | `#22C55E` | "Open to roles" noktası, live noktası |
| `--success-bg` / `--success-border` / `--success-fg` | `#E7F5EC` / `#BFE3CB` / `#15603A` | `#0F2A1A` / `#1E4D32` / `#86EFAC` | "Open to roles" ve "Picked from your link" rozetleri |
| `--muted` | mevcut | mevcut | Etiket (tag) zemini, hover zemini |

| Ölçü | Değer | Kullanım |
|---|---|---|
| Kart köşesi | `rounded-[20px]` | Tüm kartlar |
| İç öğe köşesi | `rounded-xl` (12px) / `rounded-2xl` (16px) | Skill chip ve logo kutusu / proje satırı |
| Hap | `rounded-full` | Buton, filtre, etiket, rozet |
| Kart başlığı | `text-[15px] font-semibold` | h2 |
| İsim | `text-xl font-bold tracking-tight` | Profil |
| Gövde | `text-sm` (14px) | Varsayılan |
| İkincil metin | `text-[13px] text-muted-foreground` | Açıklama, meta |
| Etiket | `font-mono text-[11px]` | Tag, tarih aralığı |

Font: Geist ve Geist Mono (şablondaki gibi, değişmiyor).

## Veri modeli (`site/src/data/resume.tsx`)
```ts
export const ROLES = [
  { id: "data_analyst", label: "Data Analyst" },
  { id: "cloud_architect", label: "Cloud Architect" },
  { id: "software_developer", label: "Software Developer" },
] as const;
export type RoleId = (typeof ROLES)[number]["id"];
```
`?utm_role=` değerleri bu `id`'ler ile birebir aynıdır. Her filtrelenebilir öğe bir `roles: RoleId[]` alanı taşır:

| Koleksiyon | Alanlar | Filtre dışındaysa |
|---|---|---|
| `work` | `company, title, start, end, mark, color, logoUrl?, description, tags[], roles` | **Gizlenmez**, soluk tek satıra küçülür. CV'de boşluk varmış gibi görünmesin diye. |
| `projects` | `title, description, tags[], href, live?, thumb: { glyph, from, to, fg? } \| { image }, roles` | **Gizlenmez**, soluk tek satıra küçülür (32px görsel, yalnızca başlık). Kart boyu filtreyle zıplamasın diye. |
| `skills` | `name, icon, roles` | **Gizlenmez**, yerinde `opacity-40` olur. Yerleşim değişmez. |
| `education` | `school, degree, start, end, mark, color, logoUrl?, courses: { name, roles }[]` | Okul hep görünür. Yalnızca dersleri filtrelenir. |
| `certifications` | `name, issuer, year` | Filtrelenmez, hep görünür |

Profil alanları: `name, headline, location, workMode, languages, availability, summary, avatarUrl, cvPdf?`.

## Bileşenler
| Bileşen | Dosya | Notlar |
|---|---|---|
| `HomeView` | `components/home/home-view.tsx` (client) | Rol state'i, `utm_role` okuma (`useLayoutEffect`), filtre çubuğu, grid ve footer. |
| `ProfileCard`, `ExperienceCard`, `SkillsCard`, `ProjectsCard`, `EducationCard` | `components/home/cards.tsx` | Ortak `Card` kabuğunu (BlurFade, başlık, sayaç, kaydırılabilir alan) ve `Mark` logo kutusunu paylaşırlar. |
| `MunichSkyline` | `components/home/munich-skyline.tsx` | Inline SVG. Renkler `--brand`, `--hills`, `--skyline-far` ve `--sky-*` token'larından gelir. |
| Skill logoları | `components/ui/svgs/brands.tsx` | Simple Icons (CC0) path'leri. Power BI, Excel, dbt ve AWS sade el çizimi. |
| `Navbar` | `components/navbar.tsx` (mevcut) | `DATA.navbar` listesine CV öğesi eklendi. Dock animasyonu aynı. `xl` ve üstünde üstte, ikonlar aşağı doğru büyür (`items-start`), tooltip'ler altta açılır. |
| `VisitorCounter` | `components/visitor-counter.tsx` (mevcut) | Footer'da satır içi gösteriliyor. |
| `/cv` | `app/cv/page.tsx` + `components/cv/print-button.tsx` (client) | Araç çubuğunda ← Back, Print ve Download PDF var. Download PDF yalnızca `DATA.cvPdf` tanımlıysa görünür. |
| Layout modları | `app/globals.css` | `@custom-variant wide` (≥1100px) ve `fit` (≥1100px ve ≥680px yükseklik). |

`layout.tsx` dosyasındaki `max-w-2xl` sarmalayıcısı kalkar. Blog sayfaları kendi `max-w-2xl` konteynerlerini alır, görünümleri değişmez. FlickeringGrid ve Navbar layout'ta kalır.

## Durumlar ve etkileşimler
| Öğe | Durum | Davranış |
|---|---|---|
| Rol filtresi | Varsayılan | Link `utm_role` taşımıyorsa `All` seçilidir. |
| Rol filtresi | Linkten gelen | Geçerli bir `utm_role` varsa o rol seçilir ve yanında "Picked from your link" rozeti çıkar. |
| Rol filtresi | Tıklama | Rol değişir, rozet kaybolur. URL değiştirilmez, bu yüzden UTM izi bozulmaz. |
| Rol filtresi | Seçili / hover | Seçili olan brand zemin ve beyaz metinle gösterilir. Hover'da çerçeve koyulaşır (150ms). |
| Experience satırı | Rol dışı | `opacity-50`, 24px logo ve tek satır (başlık + tarih). Açıklama ve etiketler gizlenir. |
| Proje satırı | Rol dışı | `opacity-50`, 32px görsel, tek satır başlık. Hover'da tam opaklık, link çalışır. |
| Skill chip | Rol dışı | `opacity-40`, yerinde kalır. |
| Proje satırı | Hover | Zemin `--muted` olur (150ms). Satırın tamamı tıklanabilir. |
| Proje görseli | `live` | Sağ üstte yeşil nokta, `title="Live"`. |
| Skill chip | Hover | Çerçeve koyulaşır (150ms). Tıklanamaz. |
| Kart sayacı | Filtreli | "3 of 5 relevant", "3 of 8 relevant" ve "6 of 12" biçiminde. `All` seçiliyken yalnızca toplam gösterilir. |
| Dersler | Okulda uyan ders yok | O okulun etiket satırı gizlenir, okul satırı kalır. |
| View CV | Tıklama | `/cv/` sayfasına gider. |
| Download PDF | `cvPdf` tanımlı değil | Buton render edilmez. |

## Animasyon
| Öğe | Tetikleyici | Animasyon | Süre / Easing |
|---|---|---|---|
| FlickeringGrid | Sürekli | Mevcut bileşen (2px kare, 2px boşluk, opaklık ≤ .3) | rAF |
| Dock ikonları | Fare hareketi | Mevcut: 100px mesafe içinde 40px'ten 60px'e büyür | spring (mass .1, stiffness 150, damping 12) |
| Dock tooltip | Hover / focus | Mevcut Radix tooltip, dock üstteyken altta açılır (yer yoksa Radix çevirir), 8px offset | Radix varsayılanı |
| Kartlar | Sayfa yüklenince | Mevcut `BlurFade`, kart başına 0.04s gecikme artışı | şablon varsayılanı |
| Filtre değişimi | Tıklama | Animasyon yok, liste anında değişir | — |
| Hover renkleri | Hover | `transition-colors` | 150ms |

`prefers-reduced-motion` açıkken dock büyümesi, FlickeringGrid animasyonu ve BlurFade kapanır. Öğeler doğrudan son hâlleriyle görünür.

## Kenar durumları
- **Uzun başlık veya açıklama:** başlıklar alt satıra kayar. Experience ve proje açıklamaları `line-clamp-2` ile iki satıra kırpılır.
- **Logo yok:** şirket ve okul için `mark` baş harfleri `color` zemininde gösterilir. Avatar yoksa `AvatarFallback` baş harfleri gösterilir.
- **Proje görseli yok:** `thumb.glyph` ve gradient kullanılır.
- **Çok proje veya deneyim:** tek ekran modunda yalnızca kartın içi kayar, diğer modda sayfa kayar.
- **Sayaç API hatası:** `VisitorCounter` hiçbir şey göstermez (mevcut davranış).
- **Bilinmeyen `utm_role`:** `All` seçilir, rozet gösterilmez.
- **Statik export ve ilk boyama:** HTML `All` ile üretilir. Rol `useEffect` içinde uygulanır, bu yüzden linkle gelende liste bir kare boyunca tam hâlde görünebilir. Bu kabul edildi. Tamamen gidermek için URL okuma `useLayoutEffect` içine alınır.

## Erişilebilirlik
- Filtre `role="group"` ve `aria-label="Filter by role"` taşır. Butonlarda `aria-pressed` kullanılır. Özet metni `aria-live="polite"` olduğu için ekran okuyucu "Tailored for Data Analyst" gibi değişiklikleri duyurur.
- Kaydırılabilir kart alanları `tabIndex={0}` ve bir `aria-label` (ör. "Projects list") alır, böylece klavyeyle kaydırılabilir.
- Odak sırası DOM sırasıyla aynıdır: filtre, profil butonları, Skills, Experience, Education, Projects. Mobilde de `order` ile aynı akış korunur.
- Münih SVG'si ve proje glyph'leri `aria-hidden`. Konum bilgisi metin olarak da yazılır.
- Kontrast: `--brand` üzerinde beyaz metin 4.5:1 oranının üzerindedir. Tag metni `#374151`, `--muted` zemin üstünde kullanılır.
- Tüm dock ikonlarının `aria-label`'ı ve tooltip'i vardır (mevcut).

## /cv sayfası
- Gri zemin üstünde 820px genişliğinde beyaz bir kağıt (`rounded-[20px]`, `p-14`). Mobilde `p-6`.
- Üstte yapışkan araç çubuğu: ← Back (`/`), başlık, Print ve Download PDF.
- İçerik bölümleri: Summary, Experience (madde işaretleriyle), Projects, Education ve Skills (iki kolon). Hepsi `DATA`'dan gelir, CV'nin tek kaynağı sitedir.
- Yazdırma CSS'i (`@media print`): araç çubuğu, dock, FlickeringGrid ve footer gizlenir. Kağıdın gölgesi ve çerçevesi kalkar, A4 için `@page { margin: 16mm }` kullanılır.

## Kapsam dışı (sonraya)
- İçerik: gerçek deneyim, proje ve ders verileri ile her öğenin rol etiketleri.
- UTM kaydı: `utm_source` ve `utm_role` değerlerinin cookie'siz DynamoDB takibiyle kaydedilmesi. Ayrı iş; Lambda, IAM ve TTL değişikliği gerektirir.
- CV PDF'inin build sırasında otomatik üretilmesi.
