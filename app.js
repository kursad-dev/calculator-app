const ekran = document.getElementById("sayi"); // HTML'deki id ile aynı olmalı
const tuslar = document.querySelectorAll(".buyuk_kutu button");
const temaRadiolar = document.querySelectorAll('input[name="tema"]');

let ifade = "";
let yeniIslemSonrasi = false;

function ekraniGuncelle(deger) {
  ekran.textContent = deger || "0";
}

function hesapla(metin) {
  const temiz = metin.replace(/×/g, "*").replace(/÷/g, "/");
  if (!/^[0-9+\-*/.]+$/.test(temiz)) {
    return "Hata";
  }

  try {
    const sonuc = Function(`"use strict"; return (${temiz});`)();
    if (!Number.isFinite(sonuc)) {
      return "Hata";
    }
    return String(Number(sonuc.toFixed(8)));
  } catch {
    return "Hata";
  }
}

tuslar.forEach((btn) => {
  btn.addEventListener("click", () => {
    const deger = btn.textContent.trim();

    if (deger === "RESET") {
      ifade = "";
      yeniIslemSonrasi = false;
      ekraniGuncelle("0");
      return;
    }

    if (deger === "DEL") {
      if (yeniIslemSonrasi) {
        ifade = "";
        yeniIslemSonrasi = false;
        ekraniGuncelle("0");
        return;
      }
      ifade = ifade.slice(0, -1);
      ekraniGuncelle(ifade);
      return;
    }

    if (deger === "=") {
      if (!ifade) return;
      const sonuc = hesapla(ifade);
      ekraniGuncelle(sonuc);
      ifade = sonuc === "Hata" ? "" : sonuc;
      yeniIslemSonrasi = true;
      return;
    }

    const islemMi = ["+", "-", "*", "/", "×", "÷"].includes(deger);

    if (yeniIslemSonrasi && !islemMi) {
      ifade = deger;
      yeniIslemSonrasi = false;
    } else {
      const sonKarakter = ifade.slice(-1);
      const sonIslemMi = ["+", "-", "*", "/", "×", "÷"].includes(sonKarakter);
      if (islemMi && sonIslemMi) {
        ifade = ifade.slice(0, -1) + deger;
      } else {
        ifade += deger;
      }
      yeniIslemSonrasi = false;
    }

    ekraniGuncelle(ifade);
  });
});

function temayiUygula(temaNo) {
  document.body.classList.remove("tema-1", "tema-2", "tema-3");
  document.body.classList.add(`tema-${temaNo}`);
}

temaRadiolar.forEach((radio) => {
  radio.addEventListener("change", () => {
    if (radio.checked) {
      temayiUygula(radio.value);
    }
  });
});

const seciliTema = document.querySelector('input[name="tema"]:checked');
temayiUygula(seciliTema ? seciliTema.value : "1");