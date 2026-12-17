// Tarayiciya veri kaydetme

export function veriKaydet(anahtar, veri) {

    localStorage.setItem(anahtar, JSON.stringify(veri));

}


// Tarayicidan veri okuma

export function veriOku(anahtar, varsayilanDeger) {

    const kayit = localStorage.getItem(anahtar);

    if (kayit === null) {

        return varsayilanDeger;

    }
""
    return JSON.parse(kayit);

}