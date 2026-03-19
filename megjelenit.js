/*
1. A listát helyezd el az adatok.js fájlban!
2. Írj megjelenít metódust, mely megjeleníti a teendőket egy felsorolásban. 
(ul/li /span tagekben). Az elvégzett feladatok meleltt pipa legyen, a nem elvégzettek mellett felkiáltójel.
Esetleg a háttérszínük is lehet eltérő.

*/

export function megjelenit(lista) {
    const ulELem = document.querySelector("ul");
    let szoveg = "";
    for (let index = 0; index < lista.length; index++) {
        szoveg += "<li>";
        szoveg+=`<span>${lista[index].feladat}</span>
                <span>${lista[index].hatarido}</span>
                <span>${lista[index].kesz}</span>`
        if (lista[index].kesz == true) {
            szoveg += " ✅";
        } else {
            szoveg += " !";
        }
        szoveg += "</li>";
    }
    ulELem.innerHTML = szoveg;
}