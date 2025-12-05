const form = document.getElementById("foglalasForm");
const hibaDoboz = document.getElementById("hiba-doboz");

form.addEventListener("submit", function(event) {
    let hiba = "";

    if (document.getElementById("nev").value.length < 5) hiba += "A név túl rövid!<br>";
    if (document.getElementById("email").value === "") hiba += "Email cím kötelező!<br>";
    
    const kor = Number(document.getElementById("kor").value);
    if (kor < 6 || kor > 100) hiba += "A kor 6 és 100 év között lehet!<br>";

    if (document.getElementById("telefon").value.length < 8) hiba += "A telefonszám túl rövid!<br>";
    if (document.getElementById("szul_datum").value === "") hiba += "Dátum választása kötelező!<br>";
    if (document.getElementById("idopont").value === "") hiba += "Időpont választása kötelező!<br>";
    if (document.getElementById("fodrasz").value === "") hiba += "Fodrász választása kötelező!<br>";
    
    if (!document.getElementById("gdpr").checked) hiba += "A GDPR elfogadása kötelező!<br>";

    if (hiba !== "") {
        event.preventDefault();
        hibaDoboz.innerHTML = hiba;
        hibaDoboz.style.display = "block";
    }  else {
        event.preventDefault(); // Ez megállítja a httpbin-re küldést is
        alert("Sikeres foglalás! Köszönjük, hogy minket választottál.");
        // Opcionális: űrlap törlése sikeres küldés után
        form.reset(); 
        document.querySelector("#ar-kijelzo span").innerText = "0"; // Ár nullázása
    }
}); 