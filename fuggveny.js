import { megjelenit } from "./megjelenit.js";

export function szures(lista) {
    const nincsKesz = document.getElementById("nincsKesz")
    const kesz = document.getElementById("kesz")
    const osszes = document.getElementById("osszes");
    kesz.style.cursor = "grab";
    nincsKesz.style.cursor = "grab";
    osszes.style.cursor = "grab";
    osszes.addEventListener("click", function () {
        megjelenit(lista);
    })
    kesz.addEventListener("click", function () {
        lista.sort(function (a, b) {
            return a.kesz > b.kesz ? -1 : +1;
        }); 
        /*
        lista.filter(function (a) {
            return a.kesz == true;
        })
        */
        megjelenit(lista);
    })
    nincsKesz.addEventListener("click", function () {
        lista.sort(function (a, b) {
            return a.kesz < b.kesz ? -1 : +1;
        });
        megjelenit(lista);
    })
}

export function prioritas(hatarido, maiDatum, kesz) {
    if (kesz == true) { return "kész" };
    const today = new Date(maiDatum);
    const h = new Date(hatarido);
    if (today.getFullYear() == h.getFullYear() && today.getMonth() == h.getMonth()) {
        if (h.getDate() - today.getDate() <= 2) {
            return "sürgős";
        } else if (h.getDate() - today.getDate() <= 7) {
            return "közepes";
        } else {
            return "ráér";
        }
    } else {
        return "ráér";
    }
}