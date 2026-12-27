# Kafa Kafaya / Kopf an Kopf

Sekiz kişiye kadar, Türkçe ve Almanca bilgi yarışması. Kurulum, sunucu ve hesap gerekmez.
Quizspiel für bis zu acht Leute auf Türkisch und Deutsch. Ohne Installation, Server oder Konto.

## Yayına alma

Klasör olduğu gibi statik bir web sitesidir. HTTPS ile sunan her yer olur (GitHub Pages, Netlify, Cloudflare Pages).
`node build.js` aynı oyunu tek dosya olarak paketler (`kafa-kafaya-tek-dosya.html`).

Telefonlar birbirine WebRTC ile doğrudan bağlanır. Yalnızca ilk tanışma için ücretsiz PeerJS sunucusu kullanılır.
Bazı kurumsal ağlar bunu engelleyebilir, o zaman tek cihaz modu çalışmaya devam eder.

## Dosyalar

- `js/bank-choice.js`, `js/bank-extra.js`, `js/bank-facts.js`, `js/bank-more.js`: sorular. Her satır bir soru, biçim dosyanın başında yazılı.
- `js/questions.js`: soruları dile göre açar, matematik, bayrak ve sayma sorularını üretir.
- `js/engine.js`: oyun kuralları ve puanlama. Yalnızca ev sahibinin cihazında çalışır.
- `js/net.js`: bağlantı (claude.ai odası veya PeerJS).
- `js/app.js`, `js/heads.js`, `js/i18n.js`, `js/sound.js`, `css/style.css`: arayüz.

`vendor/` içindeki PeerJS ve qrcode-generator MIT lisanslıdır (`vendor/PEERJS-LICENSE.txt` ve `vendor/qrcode.js` başlığı).
