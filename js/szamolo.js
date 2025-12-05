function arSzamolas() {
    // Megkeressük a legördülő listát
    const lista = document.getElementById("kategoria");

    // Megnézzük, melyik opció van éppen kiválasztva
    const kivalasztottOpci = lista.options[lista.selectedIndex];

    // Kiolvassuk a data-price értékét
    const ar = kivalasztottOpci.getAttribute("data-price");

    // Megkeressük a kijelzőt
    const kijelzo = document.querySelector("#ar-kijelzo span");

    // Beírjuk az árat
    kijelzo.innerText = ar;
}

// A select mezőnek adtam egy onchange eseményt. 
// Amikor a felhasználó vált, a JavaScript kiolvassa a kiválasztott <option> 
// elem data-price attribútumát, és ezt az értéket írja ki a span elembe.