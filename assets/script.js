const megaDict = {
    "h": {n:"Hidrogênio", s:"H", t:"quimica"}, "he": {n:"Hélio", s:"He", t:"quimica"},
    "li": {n:"Lítio", s:"Li", t:"quimica"}, "be": {n:"Berílio", s:"Be", t:"quimica"},
    "b": {n:"Boro", s:"B", t:"quimica"}, "c": {n:"Carbono", s:"C", t:"quimica"},
    "n": {n:"Nitrogênio", s:"N", t:"quimica"}, "o": {n:"Oxigênio", s:"O", t:"quimica"},
    "f": {n:"Flúor", s:"F", t:"quimica"}, "na": {n:"Sódio", s:"Na", t:"quimica"},
    "al": {n:"Alumínio", s:"Al", t:"quimica"}, "si": {n:"Silício", s:"Si", t:"quimica"},
    "p": {n:"Fósforo", s:"P", t:"quimica"}, "s": {n:"Enxofre", s:"S", t:"quimica"},
    "cl": {n:"Cloro", s:"Cl", t:"quimica"}, "k": {n:"Potássio", s:"K", t:"quimica"},
    "ca": {n:"Cálcio", s:"Ca", t:"quimica"}, "ga": {n:"Gálio", s:"Ga", t:"quimica"},
    "br": {n:"Bromo", s:"Br", t:"quimica"}, "i": {n:"Iodo", s:"I", t:"quimica"},
    "ba": {n:"Bário", s:"Ba", t:"quimica"}, "ta": {n:"Tântalo", s:"Ta", t:"quimica"},
    "nd": {n:"Neodímio", s:"Nd", t:"quimica"}, "as": {n:"Arsênio", s:"As", t:"quimica"},
    "dy": {n:"Disprósio", s:"Dy", t:"quimica"}, "a": {n:"Ástato", s:"A", t:"quimica"},
    "e": {n:"Elétron", s:"e⁻", t:"fisica"}, "g": {n:"Gravidade", s:"G", t:"fisica"},
    "j": {n:"Júpiter", s:"♃", t:"astronomia"}, "l": {n:"Lambda", s:"λ", t:"fisica"},
    "m": {n:"Massa", s:"m", t:"fisica"}, "q": {n:"Carga", s:"Q", t:"fisica"},
    "t": {n:"Tempo", s:"t", t:"fisica"}, "v": {n:"Velocidade", s:"v", t:"fisica"},
    "x": {n:"Eixo X", s:"X", t:"matematica"}, "z": {n:"Bóson Z", s:"Z", t:"fisica"},
    "r": {n:"Raio", s:"r", t:"matematica"}, "d": {n:"Delta", s:"Δ", t:"matematica"},
    "u": {n:"Urano", s:"♅", t:"astronomia"}, "que": {n:"Quark", s:"Q", t:"fisica"}
};

function insertWord(word) {
    document.getElementById('userInput').value = word;
    processWord();
}

function processWord() {
    const rawInput = document.getElementById('userInput').value;
    const wordForCards = rawInput.toLowerCase().replace(/\s/g, '');
    const grid = document.getElementById('elementsGrid');
    const title = document.getElementById('wordTitle');
    
    grid.innerHTML = '';
    title.innerText = rawInput;

    if (!wordForCards) return;

    const solution = solve(wordForCards);

    if (solution) {
        solution.forEach(el => {
            const card = document.createElement('div');
            card.className = `card ${el.t}`;
            card.innerHTML = `
                <div class="area-tag">${el.t}</div>
                <div class="symbol">${el.s}</div>
                <div class="name">${el.n}</div>
            `;
            grid.appendChild(card);
        });
    } else {
        grid.innerHTML = "<p style='color:#d63031;'>Ciência em progresso...</p>";
    }
}

function solve(target) {
    if (target === "") return [];
    for (let len = 3; len >= 1; len--) {
        if (target.length >= len) {
            let chunk = target.substring(0, len);
            if (megaDict[chunk]) {
                let rest = solve(target.substring(len));
                if (rest !== null) return [{...megaDict[chunk]}, ...rest];
            }
        }
    }
    return null;
}

function copyElementNames() {
    const nameElements = document.querySelectorAll('.elements-grid .card .name');
    
    if (nameElements.length === 0) {
        alert("Digite uma palavra primeiro para gerar os elementos!");
        return;
    }

    const fullText = Array.from(nameElements)
        .map(el => el.innerText)
        .join(' + ');

    navigator.clipboard.writeText(fullText).then(() => {
        const btn = document.querySelector('.btn-copy');
        const originalText = btn.innerText;
        btn.innerText = "Copiado! ✅";
        setTimeout(() => btn.innerText = originalText, 2000);
    }).catch(err => {
        console.error('Erro ao copiar: ', err);
    });
}