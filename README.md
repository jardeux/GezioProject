# Gezio

Gezio, Vite ve React kullanılarak geliştirilmiş küçük bir şehir/ülke keşif uygulamasıdır. Uygulama şehir verilerini statik bir JSON dosyasından sunmak için `json-server` kullanır ve harita görselleştirmeleri için `react-leaflet` + `leaflet` kullanır.

## Öne çıkanlar

- Vite + React 19 ile hazırlanmış modern bir front-end yapılandırması
- Şehir verileri için `json-server` ile hızlı mock API (data/cities.json)
- Harita desteği: `react-leaflet` ve `leaflet`
- Basit kimlik doğrulama/context örneği ve uygulama içi bileşenler

## Hızlı başlatma

Ön koşullar:

- Node.js (LTS önerilir)

1. Bağımlılıkları yükleyin:

```bash
npm install
```

2. Mock API sunucusunu çalıştırın (opsiyonel, geliştirme için önerilir):

```bash
npm run server
```

Bu komut `data/cities.json` dosyasını izleyerek `http://localhost:9000` üzerinde basit bir REST API sağlar.

3. Geliştirme sunucusunu başlatın:

```bash
npm run dev
```

Uygulama varsayılan olarak `http://localhost:5173` üzerinde çalışacaktır.

Üretim derlemesi üretmek için:

```bash
npm run build
```

Derlemeyi yerel olarak önizlemek için:

```bash
npm run preview
```

## package.json içindeki önemli scriptler

- `dev` - Vite geliştirme sunucusu
- `build` - Üretim için derleme
- `preview` - Derlenen yapıyı yerel olarak önizleme
- `server` - `json-server` ile `data/cities.json`'ı sunma (port 9000)
- `lint` - ESLint kontrolleri

## Proje yapısı (özet)

src/ - Uygulama kaynak kodu

- `components/` - UI bileşenleri (Listeler, Formlar, Harita, Spinner vs.)
- `contexts/` - React context örnekleri (CitiesContext, useFakeAuthContext)
- `hooks/` - Özel hook'lar (konum, URL yönetimi vb.)
- `pages/` - Sayfa bileşenleri ve düzenler

data/ - Statik veri; `cities.json` mock API için kullanılır
public/ - Statik varlıklar (resimler, ikonlar)

## Özellikler ve kullanım notları

- Harita bileşenleri `react-leaflet` kullanır; Leaflet CSS dosyasının projenize yüklendiğinden emin olun. (Mevcut yapı zaten gerekli paketleri içerir.)
- `json-server` ile çalışan geliştirme akışı, frontend'i API bağımlılıkları olmadan hızlıca geliştirmenizi sağlar.
- `src/contexts/CitiesContext.jsx` içinde şehir verilerini nasıl tükettiğimizi inceleyin.

## Geliştirme sözleşmesi / kontrat

Inputs:

- Local geliştirme: `npm run server` (opsiyonel) + `npm run dev`.

Outputs:

- Tarayıcıda çalışan SPA; harita görüntüleri ve şehir listesi.

Hata durumları:

- Eğer `server` çalışmıyorsa bazı veri yüklemeleri başarısız olabilir; uygulama bunu yükleme hatası veya boş liste şeklinde gösterir.

Edge case'ler:

- Boş `cities.json` veya hatalı veri formatı; bileşenler bunu kontrol eder veya hata mesajı gösterir.

## Testler ve kalite kontrol

- Projede test betiği yok; hızlı kontrol için `npm run lint` ile ESLint kurallarını çalıştırabilirsiniz.

## Katkıda bulunma

1. Fork yapın
2. Yeni bir branch oluşturun: `git checkout -b feature/isim`
3. Değişikliklerinizi commitleyin
4. Pull request açın

Basit değişiklikler için issue açmayı unutmayın.

## Lisans

Bu depo için lisans belirtilmemiştir — gerekiyorsa bir lisans dosyası (`LICENSE`) ekleyin.

## İletişim

Proje sahibi veya bakımcısıyla ilgili bilgi yok; repoyu klonlayan ekip üyeleri için `README.md`'yi proje bazlı güncelleyin.

---

