console.log("BPR103 Ödev 1 | Arda Ataseven | 260053005");

const urunListesi = document.getElementById("urun-listesi");

function urunleriGoster(liste) {
    urunListesi.textContent = "";

    liste.forEach(function (urun) {
        const kart = document.createElement("article");
        kart.className = "urun-karti";

        const baslik = document.createElement("h3");
        baslik.textContent = urun.ad;

        const aciklama = document.createElement("p");
        aciklama.textContent = urun.aciklama;

        const fiyat = document.createElement("strong");
        fiyat.className = "urun-fiyat";
        fiyat.textContent = urun.fiyat.toLocaleString("tr-TR") + " TL";

        kart.appendChild(baslik);
        kart.appendChild(aciklama);
        kart.appendChild(fiyat);
        const sepetButonu = document.createElement("button");
        sepetButonu.className = "sepete-ekle";
        sepetButonu.textContent = "Sepete Ekle";

        sepetButonu.addEventListener("click", function () {
            sepeteEkle(urun.id);
        });

        kart.appendChild(sepetButonu);

        urunListesi.appendChild(kart);
    });
}

urunleriGoster(urunler);
const kategoriButonlari = document.querySelectorAll(
    ".kategoriler button"
);

const aramaKutusu = document.getElementById("urun-arama");
const urunSayisi = document.getElementById("urun-sayisi");

let secilenKategori = localStorage.getItem("velmora-kategori") || "tumu";

function filtrele() {
    const arananKelime = aramaKutusu.value
        .trim()
        .toLocaleLowerCase("tr-TR");

    const filtrelenenUrunler = urunler.filter(function (urun) {
        const kategoriUyumu =
            secilenKategori === "tumu" ||
            urun.kategori === secilenKategori;

        const aramaUyumu =
            urun.ad.toLocaleLowerCase("tr-TR").includes(arananKelime) ||
            urun.aciklama.toLocaleLowerCase("tr-TR").includes(arananKelime);

        return kategoriUyumu && aramaUyumu;
    });

    urunleriGoster(filtrelenenUrunler);

    urunSayisi.textContent =
        filtrelenenUrunler.length + " ürün bulundu.";

    if (filtrelenenUrunler.length === 0) {
        urunListesi.textContent =
            "Aramanıza uygun ürün bulunamadı.";
    }
}

kategoriButonlari.forEach(function (buton) {
    buton.addEventListener("click", function () {
        secilenKategori = buton.dataset.kategori;
        localStorage.setItem("velmora-kategori", secilenKategori);

        kategoriButonlari.forEach(function (b) {
            b.classList.remove("aktif");
        });

        buton.classList.add("aktif");

        filtrele();
    });
});

aramaKutusu.addEventListener("input", filtrele);

kategoriButonlari.forEach(function (buton) {
    buton.classList.toggle(
        "aktif",
        buton.dataset.kategori === secilenKategori
    );
});

filtrele();
let sepet = JSON.parse(localStorage.getItem("velmora-sepet")) || [];

function sepeteEkle(urunId) {
    const mevcutUrun = sepet.find(function (urun) {
        return urun.id === urunId;
    });

    if (mevcutUrun) {
        mevcutUrun.adet++;
    } else {
        sepet.push({
            id: urunId,
            adet: 1
        });
    }

    sepetiGoster();
}
function sepetiGoster() {
    localStorage.setItem("velmora-sepet", JSON.stringify(sepet));
    document.dispatchEvent(new Event("sepetGuncellendi"));
    const toplamAdet = sepet.reduce(function (toplam, urun) {
        return toplam + urun.adet;
    }, 0);

    document.getElementById("sepet-adet").textContent = toplamAdet;
    const sepetListesi = document.getElementById("sepet-listesi");
    const sepetToplam = document.getElementById("sepet-toplam");

    sepetListesi.textContent = "";

    let toplam = 0;

    if (sepet.length === 0) {
        sepetListesi.textContent = "Sepetiniz şu anda boş.";
    }

    sepet.forEach(function (sepetUrunu) {
        const urun = urunler.find(function (u) {
            return u.id === sepetUrunu.id;
        });

        const araToplam = urun.fiyat * sepetUrunu.adet;

        toplam += araToplam;

        const satir = document.createElement("div");
        satir.className = "sepet-urun";

        const bilgi = document.createElement("p");
        bilgi.textContent =
            urun.ad + " — " +
            araToplam.toLocaleString("tr-TR") + " TL";

        const kontroller = document.createElement("div");
        kontroller.className = "sepet-kontroller";

        const eksi = document.createElement("button");
        eksi.textContent = "−";

        const adet = document.createElement("span");
        adet.textContent = sepetUrunu.adet;

        const arti = document.createElement("button");
        arti.textContent = "+";

        const sil = document.createElement("button");
        sil.textContent = "Sil";
        sil.className = "sepet-sil";
        eksi.addEventListener("click", function () {
            sepetUrunu.adet--;

            if (sepetUrunu.adet === 0) {
                sepet.splice(sepet.indexOf(sepetUrunu), 1);
            }

            sepetiGoster();
        });

        arti.addEventListener("click", function () {
            sepetUrunu.adet++;
            sepetiGoster();
        });

        sil.addEventListener("click", function () {
            sepet.splice(sepet.indexOf(sepetUrunu), 1);
            sepetiGoster();
        });
        kontroller.appendChild(eksi);
        kontroller.appendChild(adet);
        kontroller.appendChild(arti);
        kontroller.appendChild(sil);

        satir.appendChild(bilgi);
        satir.appendChild(kontroller);

        sepetListesi.appendChild(satir);
    });

    sepetToplam.textContent =
        toplam.toLocaleString("tr-TR") + " TL";
}

sepetiGoster();
const sepetPaneli = document.getElementById("sepet-paneli");
const sepetArkaPlan = document.getElementById("sepet-arka-plan");
const sepetAcButonu = document.getElementById("sepet-ac");
const sepetKapatButonu = document.getElementById("sepet-kapat");

function sepetAc() {
    sepetPaneli.classList.add("acik");
    sepetArkaPlan.classList.add("acik");
    document.body.style.overflow = "hidden";
}

function sepetKapat() {
    sepetPaneli.classList.remove("acik");
    sepetArkaPlan.classList.remove("acik");
    document.body.style.overflow = "";
}

sepetAcButonu.addEventListener("click", sepetAc);
sepetKapatButonu.addEventListener("click", sepetKapat);
sepetArkaPlan.addEventListener("click", sepetKapat);

document.addEventListener("keydown", function (olay) {
    if (olay.key === "Escape") {
        sepetKapat();
    }
});
