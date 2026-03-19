import { megjelenit } from "./megjelenit.js";
//3. Legyen két gomb, mikkel szűrni tudjuk a feladatokat elvégzett/nem elvégzett szerint. 
export function szures(lista) {
    const nincsKesz = document.getElementById("nincsKesz")
    const kesz = document.getElementById("kesz")
    kesz.style.cursor = "grab";
    nincsKesz.style.cursor = "grab";
    kesz.addEventListener("click", function () {
        lista.sort(function (a, b) {
            return a.kesz > b.kesz ? -1 : +1;
        });
        megjelenit(lista);
    })
    nincsKesz.addEventListener("click", function () {
        lista.sort(function (a, b) {
            return a.kesz < b.kesz ? -1 : +1;
        });
        megjelenit(lista);
    })
}
/*
4. Írj függvényt, prioritas néven, ami visszaadja a feladat prioritását: 
prioritas(hatarido, maiDatum, kesz)
A visszatérési érték: 
"kész", ha a feladat el van végezve
"sürgős" - ha még 2, vagy annál kevesebb nap van hátra a határidőig. 
"közepes" - ha még 7, vagy annál kevesebb nap van hátra
"ráér" - különben. 
Így alakíthatunk át dátummá egy  hatarido:"2026-03-17" formátumú adatot: 
*/
export function prioritas(hatarido, maiDatum, kesz) { //today.getDate() 2026.03.19
    if (kesz == true) { return "kész"};
    const today = new Date(maiDatum);
    const h = new Date(hatarido);
    if () {

    }
}