
const ogrenciAdi = "Zeynep";
const yas = 23;
const bolum = "Web Geliştirme";
const okulAdi = "Bootcamp";
let gunlukCalismaSaati = 4;
let bugunkunHedef = "JavaScript öğrenmek";
let aktifOgrenci = true;

console.log("Öğrenci adı:", ogrenciAdi);
console.log("Yaş:", yas);
console.log("Günlük hedef:", bugunkunHedef);
console.log("Tarayıcı genişliği:", window.innerWidth);

alert("Öğrenci paneline hoş geldin!");

{
    let blokIci = "Ben sadece burada çalışırım";
    var blokDisi = "Ben her yerden erişilebilirim";
    console.log(blokIci);
}
console.log(blokDisi);
let durum = aktifOgrenci ? "Aktif öğrenci" : "Aktif öğrenci değil";


let calismaYorumu;
    if (gunlukCalismaSaati >= 5) {
    calismaYorumu = "Yoğun çalışma planı";
     } else if (gunlukCalismaSaati >= 3) {
    calismaYorumu = "Dengeli çalışma planı";
       } else {
    calismaYorumu = "Biraz daha çalışabilirsin";
   }

 const panel = document.getElementById("panel");
      panel.innerHTML = `
    <h2>Kişisel Bilgiler</h2>
    <p>Öğrenci adı: ${ogrenciAdi}</p>
    <p>Yaş: ${yas}</p>
    <p>Bölüm: ${bolum}</p>
    <p>Okul: ${okulAdi}</p>

    <h2>Günlük Plan</h2>
    <p>Bugünkü hedef: ${bugunkunHedef}</p>
    <p>Günlük çalışma saati: ${gunlukCalismaSaati}</p>
    <p>Çalışma yorumu: ${calismaYorumu}</p>
    <p>Durum: ${durum}</p>

    <h2>Tarayıcı Bilgileri</h2>
    <p>Sayfa başlığı: ${document.title}</p>
    <p>Tarayıcı genişliği: ${window.innerWidth}px</p>
    <p>Tarayıcı yüksekliği: ${window.innerHeight}px</p>

    <h2>Veri Tipleri</h2>
    <p>İsim tipi: ${typeof ogrenciAdi}</p>
    <p>Yaş tipi: ${typeof yas}</p>
    <p>Aktiflik tipi: ${typeof aktifOgrenci}</p>
`;
document.write("<p>Son güncelleme: Haziran 2026</p>");