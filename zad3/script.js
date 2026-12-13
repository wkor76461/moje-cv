function uruchomSkrypt() {
    try {
        const przyciskMotywu = document.getElementById("przycisk-motywu");
        const przyciskSekcji = document.getElementById("przycisk-sekcji");
        const sekcjaZainteresowania = document.getElementById("sekcja-zainteresowania");
        function ustawMotyw(czyCiemny) {
            document.body.classList.toggle("ciemny-motyw", czyCiemny);

            if (przyciskMotywu) {
                const etykieta = przyciskMotywu.querySelector(".etykieta");
                const ikona = przyciskMotywu.querySelector(".ikona");

                if (etykieta) {
                    etykieta.textContent = czyCiemny ? "Tryb jasny" : "Tryb ciemny";
                }
                if (ikona) {
                    ikona.innerHTML = czyCiemny ? ikonaSlonca : ikonaKsiezyca;
                }
                przyciskMotywu.setAttribute("aria-pressed", String(czyCiemny));
            }

            try {
                localStorage.setItem("cv-motyw", czyCiemny ? "ciemny" : "jasny");
            } catch (e) {
            }
        }

        try {
            const zapisanyMotyw = localStorage.getItem("cv-motyw");
            if (zapisanyMotyw === "ciemny") {
                ustawMotyw(true);
            }
        } catch (e) {
        }

        if (przyciskMotywu) {
            przyciskMotywu.addEventListener("click", function () {
                const czyCiemny = !document.body.classList.contains("ciemny-motyw");
                ustawMotyw(czyCiemny);
            });
        }

        if (przyciskSekcji && sekcjaZainteresowania) {
            przyciskSekcji.addEventListener("click", function () {
                const czyUkryta = sekcjaZainteresowania.classList.toggle("ukryta");
                const etykieta = przyciskSekcji.querySelector(".etykieta");

                if (etykieta) {
                    etykieta.textContent = czyUkryta
                        ? "Pokaż zainteresowania"
                        : "Ukryj zainteresowania";
                }
                przyciskSekcji.setAttribute("aria-expanded", String(!czyUkryta));

                if (!czyUkryta) {
                    sekcjaZainteresowania.classList.add("widoczna-animacja");
                    sekcjaZainteresowania.scrollIntoView({ behavior: "smooth", block: "nearest" });
                } else {
                    sekcjaZainteresowania.classList.remove("widoczna-animacja");
                }
            });
        }
    } catch (blad) {
        console.error("Wystąpił błąd podczas inicjalizacji skryptu:", blad);
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", uruchomSkrypt);
} else {
    uruchomSkrypt();
        }