# KÖK & LÜLE — Pipo Kültürü, Kademeleri ve Bakım Ritüeli

Sıfır dış bağımlılıklı, `scroll-craft` motoru üzerine kurulu statik pipo kültürü ve katalog web sitesi.

## Özellikler

- **Katmanlı Hero (`#acilis`):** Bağımsız paralaks katmanlarıyla derinlikli briar pipo açılış sahnesi.
- **Pipo Kültürü (`#kultur`):** Üç parmak dolum kuralı, soğuk içim temposu ve ahşabın hafızası.
- **Dört Kademe Pipo (`#kademeler`):** Yatay kaydırmalı müze rafında Tier I (Mısır Koçanı), Tier II (Klasik Briar), Tier III (Eskişehir Lületaşı) ve Tier IV (Artisan Freehand).
- **Bakım Ritüeli (`#temizlik`):** Kaydırmaya (`--sc-p`) bağlı olarak çizilen ve harbi geçişini canlandıran teknik pipo iç kesit SVG şeması.
- **Kişisel Seçim Plakası (`#rehber`):** Deneyim düzeyi ve içim süresine göre anlık kademe ve bakım önerisi.

## Yerel Çalıştırma

```powershell
# Sanal ortamı oluşturup etkinleştirin (isteğe bağlı, yalnızca statik sunucu yeterlidir)
python -m venv .venv
.\.venv\Scripts\Activate.ps1

# Yerel sunucuyu başlatın
python -m http.server 4500
```

Ardından tarayıcıda `http://localhost:4500/` adresini açın.

## Vercel ile Yayınlama

Proje `vercel.json` ve `.vercelignore` yapılandırmaları ile doğrudan Vercel'de yayınlanmaya hazırdır:

1. [Vercel](https://vercel.com/new) üzerinden bu GitHub deposunu içe aktarın.
2. Tüm build/output ayarları `vercel.json` üzerinden otomatik algılanır (yalnızca statik site dosyaları `dist/` çıktısı olarak yayınlanır; `.agents/`, `README.md`, `requirements.txt` gibi depo içi dosyalar dışarı açılmaz).
3. **Deploy** butonuna tıklayın.
