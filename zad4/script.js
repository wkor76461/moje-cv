function uruchomSkrypt() {
    const przyciskMotywu = document.getElementById("przycisk-motywu");
    const przyciskSekcji = document.getElementById("przycisk-sekcji");
    const statusKontener = document.getElementById("status-cv");
    const sekcjeKontener = document.getElementById("sekcje-dynamiczne");

    const ikonaKsiezyca = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
    `;

    const ikonaSlonca = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
    `;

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
        } catch (e) {}
    }

    try {
        if (localStorage.getItem("cv-motyw") === "ciemny") {
            ustawMotyw(true);
        }
    } catch (e) {}

    if (przyciskMotywu) {
        przyciskMotywu.addEventListener("click", function () {
            ustawMotyw(!document.body.classList.contains("ciemny-motyw"));
        });
    }

    if (przyciskSekcji) {
        przyciskSekcji.addEventListener("click", function () {
            const sekcjaZainteresowania = document.getElementById("sekcja-zainteresowania");
            if (!sekcjaZainteresowania) {
                return;
            }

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

    function pokazLadowanie() {
        if (!statusKontener) {
            return;
        }
        statusKontener.className = "status-komunikat";
        statusKontener.setAttribute("role", "status");
        statusKontener.replaceChildren();

        const spinner = document.createElement("span");
        spinner.className = "spinner";
        spinner.setAttribute("aria-hidden", "true");

        const tekst = document.createElement("span");
        tekst.textContent = "Ładowanie danych CV...";

        statusKontener.appendChild(spinner);
        statusKontener.appendChild(tekst);
    }

    function ukryjStatus() {
        if (!statusKontener) {
            return;
        }
        statusKontener.className = "status-komunikat ukryty";
        statusKontener.replaceChildren();
    }

    function pokazBlad(tytul, szczegoly, podpowiedz) {
        if (!statusKontener) {
            return;
        }
        statusKontener.className = "status-komunikat blad";
        statusKontener.setAttribute("role", "alert");
        statusKontener.replaceChildren();

        const naglowek = document.createElement("strong");
        naglowek.textContent = tytul;

        const opisBledu = document.createElement("p");
        opisBledu.textContent = szczegoly;

        statusKontener.appendChild(naglowek);
        statusKontener.appendChild(opisBledu);

        if (podpowiedz) {
            const elementPodpowiedzi = document.createElement("p");
            elementPodpowiedzi.className = "podpowiedz";
            elementPodpowiedzi.textContent = podpowiedz;
            statusKontener.appendChild(elementPodpowiedzi);
        }

        const przyciskPonow = document.createElement("button");
        przyciskPonow.type = "button";
        przyciskPonow.className = "przycisk-ponow";
        przyciskPonow.textContent = "Spróbuj ponownie";
        przyciskPonow.addEventListener("click", zaladujDaneCV);

        statusKontener.appendChild(przyciskPonow);
    }

    function utworzSekcjeZOkresami(tytul, wpisy) {
        const sekcja = document.createElement("section");

        const naglowek = document.createElement("h2");
        naglowek.textContent = tytul;

        const lista = document.createElement("ul");

        wpisy.forEach(function (wpis) {
            const elementListy = document.createElement("li");

            if (wpis && typeof wpis === "object") {
                if (wpis.okres) {
                    const okres = document.createElement("strong");
                    okres.textContent = wpis.okres + ": ";
                    elementListy.appendChild(okres);
                }
                const opis = document.createTextNode(wpis.opis || "");
                elementListy.appendChild(opis);
            } else {
                elementListy.textContent = String(wpis);
            }

            lista.appendChild(elementListy);
        });

        sekcja.appendChild(naglowek);
        sekcja.appendChild(lista);
        return sekcja;
    }

    function utworzSekcjeLista(tytul, elementy, opcje) {
        const sekcja = document.createElement("section");

        if (opcje && opcje.id) {
            sekcja.id = opcje.id;
        }
        if (opcje && opcje.ukryta) {
            sekcja.classList.add("ukryta");
        }

        const naglowek = document.createElement("h2");
        naglowek.textContent = tytul;

        const lista = document.createElement("ul");

        elementy.forEach(function (tekst) {
            const elementListy = document.createElement("li");
            elementListy.textContent = String(tekst);
            lista.appendChild(elementListy);
        });

        sekcja.appendChild(naglowek);
        sekcja.appendChild(lista);
        return sekcja;
    }

    async function zaladujDaneCV() {
        if (!sekcjeKontener) {
            return;
        }

        sekcjeKontener.replaceChildren();
        if (przyciskSekcji) {
            przyciskSekcji.disabled = true;
            przyciskSekcji.setAttribute("aria-expanded", "false");
            const etykieta = przyciskSekcji.querySelector(".etykieta");
            if (etykieta) {
                etykieta.textContent = "Pokaż zainteresowania";
            }
        }

        pokazLadowanie();

        try {
            const odpowiedz = await fetch("./cv.json");

            if (!odpowiedz.ok) {
                throw new Error(
                    "Serwer zwrócił błąd HTTP " + odpowiedz.status + " (" + odpowiedz.statusText + ")."
                );
            }

            let dane;
            try {
                dane = await odpowiedz.json();
            } catch (bladParsowania) {
                const wyjatek = new SyntaxError(
                    "Plik cv.json ma nieprawidłową składnię JSON i nie udało się go odczytać."
                );
                wyjatek.cause = bladParsowania;
                throw wyjatek;
            }

            if (
                !dane ||
                !Array.isArray(dane.wyksztalcenie) ||
                !Array.isArray(dane.doswiadczenie) ||
                !Array.isArray(dane.umiejetnosci)
            ) {
                throw new Error(
                    "Plik cv.json nie zawiera wymaganych sekcji (wyksztalcenie, doswiadczenie, umiejetnosci)."
                );
            }

            const fragment = document.createDocumentFragment();

            fragment.appendChild(
                utworzSekcjeZOkresami("Wykształcenie", dane.wyksztalcenie)
            );
            fragment.appendChild(
                utworzSekcjeZOkresami("Doświadczenie", dane.doswiadczenie)
            );
            fragment.appendChild(
                utworzSekcjeLista("Umiejętności", dane.umiejetnosci)
            );

            if (Array.isArray(dane.zainteresowania) && dane.zainteresowania.length > 0) {
                fragment.appendChild(
                    utworzSekcjeLista("Zainteresowania", dane.zainteresowania, {
                        id: "sekcja-zainteresowania",
                        ukryta: true
                    })
                );

                if (przyciskSekcji) {
                    przyciskSekcji.disabled = false;
                }
            }

            sekcjeKontener.appendChild(fragment);
            ukryjStatus();
        } catch (blad) {
            console.error("Błąd podczas wczytywania cv.json:", blad);

            if (blad instanceof SyntaxError) {
                pokazBlad(
                    "Błąd parsowania danych CV",
                    blad.message,
                    "Sprawdź poprawność cudzysłowów, przecinków i nawiasów w pliku zad4/cv.json."
                );
            } else {
                pokazBlad(
                    "Nie udało się pobrać danych CV",
                    blad.message || "Wystąpił problem z połączeniem lub dostępem do pliku cv.json.",
                    "Upewnij się, że strona jest uruchomiona przez lokalny serwer HTTP (np. Live Server lub python -m http.server), a nie bezpośrednio jako plik file://."
                );
            }
        }
    }

    zaladujDaneCV();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", uruchomSkrypt);
} else {
    uruchomSkrypt();
}