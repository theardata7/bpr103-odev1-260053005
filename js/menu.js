import "./ortak.js";
import { menu } from "./menuVerisi.js";
import { veriOku, veriKaydet } from "./depolama.js";
import { sepeteEkle, adetArtir, adetAzalt, urunuCikar, sepetToplami } from "./sepet.js";
import { filtreleriCiz, menuyuCiz, sepetiCiz } from "./menuEkrani.js";

const kategoriler = {
    "tumu": "Tümü", "sicak-icecekler": "Sıcak İçecekler", "soguk-icecekler": "Soğuk İçecekler",
    "kahvaltilar": "Kahvaltılar", "burger-sandvicler": "Burger ve Sandviçler",
    "pizza-makarnalar": "Pizza ve Makarnalar", "salata-atistirmaliklar": "Salata ve Atıştırmalıklar",
    "tatlilar": "Tatlılar", "biralar": "Biralar", "saraplar": "Şaraplar ve Şampanyalar",
    "kokteyller": "Kokteyller", "viskiler": "Viskiler", "rakilar": "Rakılar",
    "diger-alkoller": "Votka, Cin, Rom ve Tekila"
};
const arama = document.getElementById("arama");
const vejetaryen = document.getElementById("vejetaryen");
const uyari = document.getElementById("uyari");
let kategori = veriOku("velmora-kategori", "tumu");
if (!kategoriler[kategori]) kategori = "tumu";
let yalnizVejetaryen = false;
const kayit = veriOku("velmora-sepet", []);
let sepet = Array.isArray(kayit) ? kayit.filter(s => s && menu.find(u => u.id === s.id)
    && Number.isInteger(s.adet) && s.adet > 0).map(s => ({id: s.id, adet: Math.min(10, s.adet)})) : [];

function sepetiYenile() {
    sepetiCiz(sepet, menu, sepetToplami(sepet, menu), degistir);
}

function degistir(islem, id) {
    uyari.textContent = "";
    const islemler = { ekle: sepeteEkle, "+": adetArtir, "−": adetAzalt, "Çıkar": urunuCikar };
    const yeni = islem === "bosalt" ? [] : islemler[islem](sepet, id);
    if (yeni === sepet) {
        uyari.textContent = "Bir üründen en fazla 10 adet ekleyebilirsiniz.";
        if (islem === "ekle") uyari.scrollIntoView({block: "center"});
        return;
    }
    sepet = yeni;
    veriKaydet("velmora-sepet", sepet);
    sepetiYenile();
    document.dispatchEvent(new Event("sepetGuncellendi"));
}

function listele() {
    const sorgu = arama.value.trim().toLocaleLowerCase("tr");
    const liste = menu.filter(urun => {
        const tur = kategori === "tumu" || kategori === urun.kategori;
        const uygun = !yalnizVejetaryen || urun.vejetaryen;
        const metin = urun.ad.toLocaleLowerCase("tr").includes(sorgu)
            || urun.aciklama.toLocaleLowerCase("tr").includes(sorgu);
        return tur && uygun && metin;
    });
    menuyuCiz(liste, id => degistir("ekle", id));
}

filtreleriCiz(kategoriler, kategori, secim => {
    kategori = secim;
    veriKaydet("velmora-kategori", kategori);
    document.querySelectorAll(".kategoriler button").forEach(b => {
        const secili = b.dataset.kategori === kategori;
        b.classList.toggle("secili", secili);
        b.setAttribute("aria-pressed", String(secili));
    });
    listele();
});
vejetaryen.addEventListener("click", () => {
    yalnizVejetaryen = vejetaryen.classList.toggle("secili");
    vejetaryen.setAttribute("aria-pressed", String(yalnizVejetaryen));
    listele();
});
arama.addEventListener("input", listele);
document.getElementById("bosalt").addEventListener("click", () => degistir("bosalt"));
listele();
sepetiYenile();
