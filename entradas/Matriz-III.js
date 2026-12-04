contenidoEntrada = `
<style>
    table { border-collapse: collapse; margin: 1em 0;}
    th, td { padding: 12px 20px; text-align: left; border: 1px solid #ccc; background-color: #F4F0EB; color: #645040; }
    th { background-color: #645040; color: #FAEBF5; }
</style>

<h2>Sistema de ecuaciones lineales</h2>
    <p class="destacado texto1">Son varias ecuaciones que deben cumplirse al mismo tiempo. Son lineales porque cada incógnita está a la primera potencia. La solución es el conjunto de valores que hace verdaderas todas las ecuaciones.</p>
    <p class="destacado texto1">Pueden tener una sola solución, infinitas o ninguna.</p>

<h2>Matriz de coeficientes y aumentada</h2>
    <p class="destacado texto1">Un sistema se escribe como AX = B. La matriz aumentada [A | B] pega las constantes a la derecha de los coeficientes.</p>
    <p class="destacado texto1">Procedimiento: ordeno las incógnitas igual en todas las ecuaciones, pongo 0 donde falte una incógnita y paso las constantes al lado derecho.</p>

<h2>Operaciones de renglón</h2>
    <p class="destacado texto1">Son tres y no cambian la solución: intercambiar dos renglones, multiplicar un renglón por k ≠ 0, y sumar a un renglón un múltiplo de otro.</p>

<h2>Método de Gauss</h2>
    <p class="destacado texto1">Deja la matriz aumentada con ceros debajo de la diagonal (forma escalonada).</p>
    <p class="destacado texto1">Procedimiento: uso el renglón 1 para hacer ceros en la columna 1, el renglón 2 para la columna 2, despejo la última incógnita y sustituyo hacia atrás.</p>

<h2>Método de Gauss-Jordan</h2>
    <p class="destacado texto1">Sigue hasta que la izquierda quede como la identidad. La solución se lee directo en la última columna.</p>
    <p class="destacado texto1">Procedimiento: hago ceros arriba y abajo de cada pivote y convierto cada pivote en 1.</p>

<h2>Cómo saber qué tipo de sistema es</h2>
    <p class="destacado texto1">Reviso el último renglón: si aparece 0 = 0 hay infinitas soluciones, y si aparece algo imposible como 0 = 3 no hay solución.</p>

 <table>
        <tr>
            <th>Caso</th>
            <th>Qué aparece al resolver</th>
            <th>Soluciones</th>
        </tr>
        <tr>
            <td onclick="resaltarElemento(this)">Compatible determinado</td>
            <td onclick="resaltarElemento(this)">x + y + z = 6, 2x − y + z = 3, x + 2y − z = 2 llega a z = 3, y = 2, x = 1</td>
            <td onclick="resaltarElemento(this)">Una: (1, 2, 3)</td>
        </tr>
        <tr>
            <td onclick="resaltarElemento(this)">Compatible indeterminado</td>
            <td onclick="resaltarElemento(this)">Un renglón 0 = 0</td>
            <td onclick="resaltarElemento(this)">Infinitas</td>
        </tr>
        <tr>
            <td onclick="resaltarElemento(this)">Incompatible</td>
            <td onclick="resaltarElemento(this)">Un renglón 0 = 3</td>
            <td onclick="resaltarElemento(this)">Ninguna</td>
        </tr>
        <tr>
            <td onclick="resaltarElemento(this)">Gauss vs Gauss-Jordan</td>
            <td onclick="resaltarElemento(this)">Gauss termina con sustitución hacia atrás; Gauss-Jordan se lee directo</td>
            <td onclick="resaltarElemento(this)">Misma solución</td>
        </tr>
    </table>
</section>`;