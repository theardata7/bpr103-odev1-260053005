import "./ortak.js";
import { menu } from "./menuVerisi.js";
import { kartOlustur } from "./menuEkrani.js";

const acilis = 9;
const kapanis = 23;
const saat = new Date().getHours();
const durum = document.getElementById("durum");
if (saat >= acilis && saat < kapanis) {
    durum.textContent = "Şu an açığız";
    durum.classList.add("rozet-acik");
} else {
    const zaman = String(acilis).padStart(2, "0");
    durum.textContent = `Şu an kapalıyız · ${zaman}.00'da açılıyoruz`;
    durum.classList.add("rozet-kapali");
}

const oneri = document.getElementById("oneri");
let onceki = null;
function oner() {
    const adaylar = menu.filter(urun => urun.id !== onceki);
    const secilen = adaylar[Math.floor(Math.random() * adaylar.length)];
    onceki = secilen.id;
    oneri.textContent = "";
    oneri.append(kartOlustur(secilen));
}
document.getElementById("degistir").addEventListener("click", oner);
oner();
const yeniler = document.getElementById("yeniler");
menu.filter(urun => urun.yeni).forEach(urun => yeniler.append(kartOlustur(urun)));
