# 🫀 HeartGuard KDS: Gerçek Zamanlı Anomali Tespit ve Karar Destek Sistemi

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

**Canlı Demo:** [HeartGuard Dashboard](https://heartguard-dashboard-rose.vercel.app)

## 📌 Proje Hakkında

**HeartGuard KDS**, giyilebilir sağlık teknolojilerinden (akıllı saatler, IoT biyosensörler) elde edilen zaman serisi verilerini (nabız/BPM) gerçek zamanlı olarak izlemek ve analiz etmek amacıyla geliştirilmiş web tabanlı bir **Karar Destek Sistemidir (KDS)**. 

Bilgisayar Mühendisliği disiplinini Tıp ve Biyoloji uygulamalarıyla birleştiren bu proje, hastaneye bağımlı kalmadan uzaktan hasta izleme (Remote Patient Monitoring) süreçleri için modern ve ölçeklenebilir bir yazılım mimarisi sunar.

## 🎯 Amaç ve Hedefler

Geleneksel hastane monitörleri (Holter vb.) genellikle sabit tıbbi ayarlarla çalışır ve veriyi anlık yorumlamaktan ziyade kayıt altına alır. Sabit eşik değerleri, hastanın o anki efor durumuna göre sıklıkla "Yanlış Pozitif" (False Positive) alarmlar üretebilir.

**Bu projenin temel hedefleri:**
1. **Proaktif İzleme:** Kardiyovasküler olaylarda kritik olan ilk müdahale süresini (altın saat) kısaltmak için semptom öncesi anomali tespiti yapmak.
2. **Dinamik Eşikleme (Threshold Tuning):** Hekimlere, sabit sistemlerin aksine, hastanın durumuna göre anlık olarak alarm eşiğini (threshold) kalibre edebilecekleri interaktif bir arayüz sunmak.
3. **Milisaniyelik Tepki Süresi:** Uç (edge) verilerin veya bulut tabanlı veri akışlarının, gecikmesiz (low-latency) bir şekilde sanal DOM üzerinde görselleştirilmesini sağlamak.

## 🧠 Teorik Altyapı ve Karar Mekanizması

Sistem, zaman serisi veri analizi prensiplerine dayanmaktadır. Her bir t anında sisteme düşen veri (BPM), belirlenen $T_{upper}$ (Üst Eşik) değeri ile karşılaştırılır:

- **Normal Durum:** Eğer $BPM \le T_{upper}$ ise, veri güvenli (yeşil) olarak işlenir ve döngü devam eder.
- **Anomali (Spike) Durumu:** Eğer $BPM > T_{upper}$ ise, sistem milisaniyeler içinde bu veri noktasını tehlike (kırmızı) olarak sınıflandırır, grafikte işaretler ve kalıcı bir uyarı logu oluşturur.

## ⚙️ Simülasyon ve Teknik Mimari

Proje, fiziksel bir IoT donanımının eksikliğinde sistemin davranışlarını kusursuz bir şekilde test edebilmek için güçlü bir **Simülasyon Katmanı** içermektedir:

* **Sentetik Veri Üretimi:** Sistem arka planda, sağlıklı bir insanın istirahat nabzını (65-85 BPM) temsil eden saniyelik veriler üretir. Belirli aralıklarla (rastgele fonksiyonlarla) sisteme kardiyak stresi temsil eden şok dalgaları (110-140 BPM) enjekte edilir.
* **Manuel Veri Enjeksiyon Modülü:** Sistemin ani değişimlere karşı sanal DOM render performansını ve uyarı mekanizmasını test etmek için, arayüz üzerinden doğrudan istenilen değerde (Örn: 155 BPM) nabız verisi sisteme manuel olarak gönderilebilir.
* **Durum (State) Yönetimi:** Next.js ve React mimarisi kullanılarak, kullanıcı eşik kaydırıcısını (slider) hareket ettirdiği anda sayfa yenilenmeden tüm geçmiş veriler yeni limite göre yeniden hesaplanır ve sınıflandırılır.

## ✨ Temel Özellikler

- 🟢 **Canlı Veri Akışı:** Recharts kullanılarak 60 FPS hızında akan, gecikmesiz zaman serisi grafiği.
- 🎛️ **İki Farklı Operasyon Modu:** İster önceden belirlenmiş tıbbi sınırlar ile **Oto İzleme**, ister sürükle-bırak mantığıyla çalışan **Dinamik Eşik** modu.
- ⚡ **Anlık Uyarı Loglama:** Eşik değerini aşan her atım, zaman damgasıyla birlikte tehlike paneline düşer.
- 💉 **Manuel Test Enjeksiyonu:** Sınır durum (Edge case) testleri için manuel veri giriş arayüzü.
- 🌙 **Modern UX/UI:** Tailwind CSS ile geliştirilmiş, göz yormayan (Dark Mode) tıbbi gösterge paneli.

## 🚀 Kurulum ve Geliştirme Ortamı

Projeyi kendi lokal ortamınızda çalıştırmak için:

```bash
# 1. Repoyu klonlayın
git clone https://github.com/iammertcinceng/heartguard-dashboard.git

# 2. Dizin içine girin
cd heartguard-dashboard

# 3. Bağımlılıkları yükleyin
npm install

# 4. Geliştirme sunucusunu başlatın
npm run dev
```
