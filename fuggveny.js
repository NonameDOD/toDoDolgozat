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
        const l = lista.filter(function (a) {
            return a.kesz == true;
        })
        megjelenit(l);
    })
    nincsKesz.addEventListener("click", function () {
        const l2 = lista.filter(function (a) {
            return a.kesz == false;
        });
        megjelenit(l2);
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