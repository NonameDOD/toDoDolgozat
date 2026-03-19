import { prioritas } from "./fuggveny.js";

const today = new Date("2026.03.19")
const tesztEsetek = [
    {hatarido: "2026-03-20", kesz: false, elvart:"sürgős", szoveg:"Nem helyes sürgős számolás"},
    {hatarido: "2026-03-22", kesz: false, elvart:"közepes", szoveg:"Nem helyes közepes számolás"},
    {hatarido: "2026-03-30", kesz: false, elvart:"ráér", szoveg:"Nem helyes ráér számolás"},
    {hatarido: "2026-04-20", kesz: false, elvart:"ráér", szoveg:"Nem helyes hónap számolás"},
    {hatarido: "2027-04-20", kesz: false, elvart:"ráér", szoveg:"Nem helyes év számolás"},
    {hatarido: "2026-04-20", kesz: true, elvart:"kész", szoveg:"Nem helyes kész számolás"},
]

export function prioritasTest() {
    for (let index = 0; index < tesztEsetek.length; index++) {
        console.assert(
            prioritas(tesztEsetek[index].hatarido, today, tesztEsetek[index].kesz)==tesztEsetek[index].elvart,
                tesztEsetek[index].szoveg)
    }
}