import { veriKaydet, veriOku } from "./depolama.js";


// Tema butonunu secme

const temaButonu = document.getElementById("tema-butonu");


// Kayitli tema tercihini okuma

const kayitliTema = veriOku("velmora-tema", "acik");


// Tema uygulama fonksiyonu

function temaUygula(tema) {

    if (tema === "koyu") {

        document.body.classList.add("koyu");

        temaButonu.textContent = "Açık tema";

    } else {

        document.body.classList.remove("koyu");

        temaButonu.textContent = "Koyu tema";

    }

}


// Sayfa acildiginda kayitli temayi uygula

temaUygula(kayitliTema);


// Tema degistirme islemi

temaButonu.addEventListener("click", function () {

    if (document.body.classList.contains("koyu")) {

        temaUygula("acik");

        veriKaydet("velmora-tema", "acik");

    } else {

        temaUygula("koyu");

        veriKaydet("velmora-tema", "koyu");

    }

});
// Aktif sayfayi belirleme

const navBaglantilari = document.querySelectorAll(".site-header nav a");

const mevcutSayfa = window.location.pathname.split("/").pop() || "index.html";

navBaglantilari.forEach(function (baglanti) {

    if (baglanti.getAttribute("href") === mevcutSayfa) {

        baglanti.classList.add("aktif");

        baglanti.setAttribute("aria-current", "page");

    } else {

        baglanti.classList.remove("aktif");

        baglanti.removeAttribute("aria-current");

    }

});