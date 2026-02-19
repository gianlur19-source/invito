const si = document.getElementById("si");
const no = document.getElementById("no");
const risposta = document.getElementById("risposta");

si.onclick = () => {
    risposta.innerHTML = "Lo sapevo 😌 Domenica è un appuntamento ";
};

no.onmouseover = () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    no.style.transform = `translate(${x}px, ${y}px)`;
};

no.onclick = () => {
    risposta.innerHTML = "Errore 😌 risposta corretta: Sì";
};
