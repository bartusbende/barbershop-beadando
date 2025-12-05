function checkResults() {
    let score = 0;
    const total = 5;
    const form = document.getElementById('barberQuiz');
    const resultBox = document.getElementById('resultBox');
    
    // Minden kérdésen végigmegyünk 1-től 5-ig
    for(let i = 1; i <= total; i++) {
        const selected = form.querySelector(`input[name="q${i}"]:checked`);
        const inputs = form.querySelectorAll(`input[name="q${i}"]`);
        
        // Először takarítunk (ha újra megnyomná a gombot)
        inputs.forEach(input => input.parentElement.classList.remove('correct', 'incorrect'));

        if (selected) {
            if (selected.value === 'correct') {
                score++;
                selected.parentElement.classList.add('correct');
            } else {
                selected.parentElement.classList.add('incorrect');
            }
        }
    }

    // Eredmény kiírása
    resultBox.style.display = 'block';
    resultBox.innerHTML = `Eredményed: ${score} / ${total}`;
    resultBox.style.color = score === total ? '#155724' : '#333';
    
    if(score === total) {
        resultBox.innerHTML += "<br>Gratulálunk, mindent tudsz!";
    }
}

// "Létrehoztam egy for ciklust, ami 1-től 5-ig megy (mivel 5 kérdés van).
//  A cikluson belül a querySelector-ral megkeresem az éppen aktuális kérdéshez tartozó,
//  bejelölt input-ot (name="q${i}"). Ha a kiválasztott elem értéke 'correct',
//  növelem a pontszámot (score++) és zöld osztályt adok neki. Ha rossz, akkor pirosat."