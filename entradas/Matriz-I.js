contenidoEntrada = `
<style>
    table { border-collapse: collapse; margin: 1em 0;}
    th, td { padding: 12px 20px; text-align: left; border: 1px solid #ccc; background-color: #F4F0EB; color: #645040; }
    th { background-color: #645040; color: #FAEBF5; }
</style>

<h2>Matriz</h2>
    <p class="destacado texto1">Es una tabla de números acomodados en renglones y columnas. Su orden se dice renglones × columnas: una matriz de 2 × 3 tiene 2 renglones y 3 columnas. El elemento a<sub>ij</sub> está en el renglón i y la columna j.</p>
    <p class="destacado texto1">Tipos: renglón (1 × n), columna (m × 1), cuadrada (n × n), nula (todo ceros), diagonal, identidad (diagonal de 1), triangular y simétrica (a<sub>ij</sub> = a<sub>ji</sub>).</p>

<h2>Suma y resta</h2>
    <p class="destacado texto1">Solo se pueden hacer con matrices del mismo orden. Una 2 × 3 no se suma con una 3 × 2.</p>
    <p class="destacado texto1">Procedimiento: opero elemento con elemento, la posición ij con la posición ij.</p>

<h2>Multiplicación escalar</h2>
    <p class="destacado texto1">Un escalar es un número solo. En una imagen, multiplicar por más de 1 aclara y por menos de 1 oscurece.</p>
    <p class="destacado texto1">Procedimiento: multiplico cada elemento de la matriz por el número.</p>

<h2>Transpuesta</h2>
    <p class="destacado texto1">Convierte los renglones en columnas. Si A es m × n, su transpuesta es n × m.</p>
    <p class="destacado texto1">Procedimiento: el renglón 1 pasa a ser la columna 1, el renglón 2 la columna 2, y así sucesivamente.</p>

<h2>Multiplicación matricial</h2>
    <p class="destacado texto1">Solo existe si las columnas de A son iguales a los renglones de B. Si A es m × n y B es n × p, el resultado es m × p. Además, AB ≠ BA.</p>
    <p class="destacado texto1">Procedimiento: para cada posición ij multiplico el renglón i de A por la columna j de B, término a término, y sumo los productos.</p>

<h2>Inversa de 2 × 2</h2>
    <p class="destacado texto1">Es la matriz que deshace a A, de modo que A · A<sup>−1</sup> = I. Solo existe si la matriz es cuadrada y ad − bc ≠ 0.</p>
    <p class="destacado texto1">Procedimiento: intercambio a y d, cambio el signo de b y c, y divido todo entre ad − bc.</p>

 <table>
        <tr>
            <th>Operación</th>
            <th>Ejemplo</th>
            <th>Resultado</th>
        </tr>
        <tr>
            <td onclick="resaltarElemento(this)">Suma</td>
            <td onclick="resaltarElemento(this)">[[1, 2], [3, 4]] + [[5, 6], [7, 8]]</td>
            <td onclick="resaltarElemento(this)">[[6, 8], [10, 12]]</td>
        </tr>
        <tr>
            <td onclick="resaltarElemento(this)">Escalar</td>
            <td onclick="resaltarElemento(this)">3 · [[2, −1], [0, 4]]</td>
            <td onclick="resaltarElemento(this)">[[6, −3], [0, 12]]</td>
        </tr>
        <tr>
            <td onclick="resaltarElemento(this)">Transpuesta</td>
            <td onclick="resaltarElemento(this)">[[1, 2, 3], [4, 5, 6]]<sup>T</sup></td>
            <td onclick="resaltarElemento(this)">[[1, 4], [2, 5], [3, 6]]</td>
        </tr>
        <tr>
            <td onclick="resaltarElemento(this)">Multiplicación</td>
            <td onclick="resaltarElemento(this)">[[1, 2], [3, 4]] · [[5, 6], [7, 8]]</td>
            <td onclick="resaltarElemento(this)">[[19, 22], [43, 50]]</td>
        </tr>
        <tr>
            <td onclick="resaltarElemento(this)">Inversa 2 × 2</td>
            <td onclick="resaltarElemento(this)">[[3, 5], [1, 2]]<sup>−1</sup></td>
            <td onclick="resaltarElemento(this)">[[2, −5], [−1, 3]]</td>
        </tr>
    </table>
</section>`;