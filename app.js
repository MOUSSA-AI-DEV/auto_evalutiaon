const matchs = [
    {
        id: 1,
        equipe1: "FC VOID",
        equipe2: "Raja Club",
        date: "15/03/2025",
        heure: "20:00",
        stade: "Stade Mohammed V",
        prix: { tribune: 200, virage: 100, pelouse: 50 }
    },
    {
        id: 2,
        equipe1: "FC VOID",
        equipe2: "Wydad AC",
        date: "22/03/2025",
        heure: "18:00",
        stade: "Stade Mohammed V",
        prix: { tribune: 250, virage: 120, pelouse: 60 }
    },
    {
        id: 3,
        equipe1: "FC VOID",
        equipe2: "AS FAR",
        date: "05/04/2025",
        heure: "21:00",
        stade: "Stade Mohammed V",
        prix: { tribune: 300, virage: 150, pelouse: 80 }
    }
];

// Afficher les matchs avec un bouton Réserver
let matchSection = document.querySelector(".match-section");
let title = `<h2>Prochains matchs</h2>`;

for (let i = 0; i < matchs.length; i++) {
    let match = matchs[i];
    title += `
        <div style="border: 1px solid #eee; padding: 15px; margin-top: 15px; border-radius: 5px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
            <h3 style="margin-top: 0;">${match.equipe1} vs ${match.equipe2}</h3>
            <p><strong>Date :</strong> ${match.date}</p>
            <p><strong>Heure :</strong> ${match.heure}</p>
            <p><strong>Stade :</strong> ${match.stade}</p>                                                            
            <p><strong>Prix :</strong> à partir de ${match.prix.pelouse} DH</p>                                                            
            <button onclick="reserverMatch('${match.equipe1} vs ${match.equipe2} — ${match.date}')" style="background: #27AE60; color: white; border: none; padding: 10px 15px; border-radius: 5px; cursor: pointer; font-weight: bold; margin-top: 10px;">Réserver</button>
        </div>
    `;
}
matchSection.innerHTML = title;
function reserverMatch(valeurMatch) {
    document.getElementById("match").value = valeurMatch;
    document.querySelector(".form-section").scrollIntoView({ behavior: 'smooth' });
}
let nombreReservations = 0;

document.querySelector('.reservation-form').addEventListener('submit', function(event) {
    event.preventDefault();
    nombreReservations++;
    document.getElementById('reservation-counter').innerText = nombreReservations;
    alert('reservation et fait!');
    document.querySelector('.reservation-form').reset();
});