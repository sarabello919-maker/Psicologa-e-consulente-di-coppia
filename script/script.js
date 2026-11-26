document.addEventListener("DOMContentLoaded", function() {
    const cards = document.querySelectorAll('.fiore-card');
    
    cards.forEach((card, index) => {
        // 1. Click per aprire/chiudere i fiori
        card.addEventListener('click', function(e) {
            e.stopPropagation();
            const giaAttiva = card.classList.contains('attivo');
            
            cards.forEach(c => c.classList.remove('attivo'));
            
            if (!giaAttiva) {
                card.classList.add('attivo');
            }
        });

        // 2. Regola speciale SOLO per l'ultimo fiore (esce col mouse)
        if (index === cards.length - 1) {
            card.addEventListener('mouseleave', function() {
                card.classList.remove('attivo');
            });
        }
    });

    // Click fuori per chiudere tutto
    document.addEventListener('click', function() {
        cards.forEach(c => c.classList.remove('attivo'));
    });
});

//Sezione fiori// 



document.addEventListener("DOMContentLoaded", function () {
    const percorsi = document.querySelectorAll(".percorso-box");

    percorsi.forEach(box => {
        const btnScopri = box.querySelector(".btn-scopri");
        const contenuto = box.querySelector(".contenuto-nascondibile");
        const img = box.querySelector("img");

        function attivaToggle() {
            contenuto.classList.toggle("attivo");
            btnScopri.classList.toggle("aperto"); // Alterna lo stato visivo del bottone via CSS
        }

        btnScopri.addEventListener("click", function (e) {
            e.stopPropagation();
            attivaToggle();
        });

        img.addEventListener("click", function (e) {
            e.stopPropagation();
            attivaToggle();
        });
    });
});

//Bottoni sezione terapia// 


const btn = document.querySelector(".hamburger");
const nav = document.querySelector("#nav-menu");
const icon = btn.querySelector("i");

// 1. Apertura e chiusura tramite il pulsante hamburger
btn.addEventListener("click", () => {
    nav.classList.toggle("active");

    if (nav.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
});

// 2. Chiusura automatica quando si clicca su un link del menu
const navLinks = document.querySelectorAll('.nav-menu a');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove("active");
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    });
});

//Menu hamburger// 
















//Menu Hamburger// 