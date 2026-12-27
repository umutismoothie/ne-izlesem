# Bu gece ne izlesem

Letterboxd watchlist'inden rastgele film seçen, telefonun ana ekranına eklenebilen küçük uygulama.

Adres: https://umutismoothie.github.io/ne-izlesem/

## Kendi listenle kullanmak
1. Letterboxd ayarlarında **Data** bölümünden **Export your data**'ya bas.
2. İnen zip'i açmadan uygulamaya yükle.

Uygulama şifre istemez. Dosya yalnızca cihazda okunur, içinden sadece `watchlist.csv` alınır. Süre, yönetmen ve tür bilgisi için film adları Wikidata'ya sorulur.

## Dosyalar
- `index.html`: uygulamanın tamamı. Afişler filmin türü, dönemi ve süresinden çiziliyor.
- `watchlist.json`: umutismoothie listesi, zamanlanmış bir görevle güncelleniyor.
- `top500.json`: Letterboxd’un resmî Top 500 listesi, 21 Aralık 2026 sıralaması.
- `sw.js`: internetsiz açılmasını sağlıyor.

Yazı tipleri: Antonio ve Golos Text (SIL Open Font License). Film bilgileri: Wikidata (CC0). Letterboxd ile resmî bir bağı yoktur.
