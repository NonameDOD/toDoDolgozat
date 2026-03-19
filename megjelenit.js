import { prioritas } from "./fuggveny.js";

export function megjelenit(lista) {
    const ulELem = document.querySelector("ul");
    let szoveg = "";
    for (let index = 0; index < lista.length; index++) {
        szoveg += `<li><span>${lista[index].feladat}</span>
            <span>${lista[index].hatarido}</span>
            <span>${lista[index].kesz}</span>
            |${prioritas(lista[index].hatarido, Date("2026.03.19"), lista[index].kesz)}
            |${keszE(lista,index)}|</li>`
    }
    ulELem.innerHTML = szoveg;
    cssStyle();
}

function keszE(lista,index) {
    if (lista[index].kesz == true) {
        return " ✅";
    } else {
        return " !";
    }
}

function cssStyle() {
    const liElemek = document.querySelectorAll("li");
    for (let index = 0; index < liElemek.length; index++) {
        if (liElemek[index].innerHTML.includes("true")) {
            liElemek[index].className += "kesz";
        } else {
            if (liElemek[index].innerHTML.includes("sürgős")) {
                liElemek[index].className += "surgos";
            }
            else if (liElemek[index].innerHTML.includes("közepes")) {
                liElemek[index].className += "kozepes";
            } else {
                liElemek[index].className += "raer";
            }
        }
    }
}