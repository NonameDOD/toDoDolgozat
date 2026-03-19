Adott az alábbi teendők lista:

1. A listát helyezd el az adatok.js fájlban!
2. Írj megjelenít metódust, mely megjeleníti a teendőket egy felsorolásban. (ul/li /span tagekben). Az elvégzett feladatok meleltt pipa legyen, a nem elvégzettek mellett felkiáltójel. Esetleg a háttérszínük is lehet eltérő.

3. Legyen két gomb, mikkel szűrni tudjuk a feladatokat elvégzett/nem elvégzett szerint. 

4. Írj függvényt, prioritas néven, ami visszaadja a feladat prioritását: 

prioritas(hatarido, maiDatum, kesz)

A visszatérési érték: 

"kész", ha a feladat el van végezve

"sürgős" - ha még 2, vagy annál kevesebb nap van hátra a határidőig. 

"közepes" - ha még , vagy annál kevesebb nap van hátra

"ráér" - különben. 

Így alakíthatunk át dátummá egy  hatarido:"2026-03-17" formátumú adatot: 

const h = new Date(hatarido);


Készíts tesztfüggvényt a prioritas helyes működésének ellenőrzésére!

Bónusz feladatok: 

A listában jelenjen meg a prioritás is egy külön értékként a többi információ mellett! (sőt a sorok színezés is mehet ezen érték szerint) 

<main>

<header>
      <h1>TODO</h1>
</header>

<section>

      <button>Kész </button>

      <button>Nincs kész</button>

      <button>Összes</button>
</section>


<article>

<ul>

</ul>


</article>



<footer>
<p>&copy; Saját név</p>
</footer>

</main>