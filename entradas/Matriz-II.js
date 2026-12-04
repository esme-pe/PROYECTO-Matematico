contenidoEntrada = `
<style>
    table { border-collapse: collapse; margin: 1em 0;}
    th, td { padding: 12px 20px; text-align: left; border: 1px solid #ccc; background-color: #F4F0EB; color: #645040; }
    th { background-color: #645040; color: #FAEBF5; }
</style>

<h2>Determinante</h2>
    <p class="destacado texto1">Es un solo número que se calcula a partir de una matriz cuadrada. Se escribe det(A) o |A|. Puede ser negativo y, si vale 0, la matriz no tiene inversa.</p>
    <p class="destacado texto1">También mide áreas: al aplicar una matriz a una figura, el área se multiplica por el determinante. Si es negativo la figura se voltea, y si es 0 se aplasta.</p>

<h2>Determinante de 2 × 2</h2>
    <p class="destacado texto1">Diagonal principal menos diagonal secundaria.</p>
    <p class="destacado texto1">Procedimiento: para [[a, b], [c, d]] calculo a·d − b·c.</p>

<h2>Regla de Sarrus</h2>
    <p class="destacado texto1">Solo sirve para matrices de 3 × 3.</p>
    <p class="destacado texto1">Procedimiento: copio los dos primeros renglones debajo de la matriz, sumo los productos de las 3 diagonales que bajan y resto los productos de las 3 diagonales que suben. Resto toda la suma de las que suben, aunque sea negativa.</p>

<h2>Método de cofactores</h2>
    <p class="destacado texto1">Sirve para cualquier tamaño. El cofactor es el menor (el determinante que queda al tachar un renglón y una columna) con el signo (−1)<sup>i+j</sup>.</p>
    <p class="destacado texto1">Procedimiento: elijo el renglón o la columna con más ceros, multiplico cada elemento por su cofactor y sumo.</p>

<h2>Propiedades útiles</h2>
    <p class="destacado texto1">El determinante es 0 si hay un renglón de ceros o dos renglones iguales o proporcionales. En una matriz triangular o diagonal es el producto de la diagonal.</p>

 <table>
        <tr>
            <th>Método</th>
            <th>Ejemplo</th>
            <th>Resultado</th>
        </tr>
        <tr>
            <td onclick="resaltarElemento(this)">2 × 2</td>
            <td onclick="resaltarElemento(this)">|[[3, 2], [1, 4]]| = (3)(4) − (2)(1)</td>
            <td onclick="resaltarElemento(this)">10</td>
        </tr>
        <tr>
            <td onclick="resaltarElemento(this)">Sarrus</td>
            <td onclick="resaltarElemento(this)">|[[2, −1, 3], [1, 4, −2], [0, 5, 1]]| = 23 − (−21)</td>
            <td onclick="resaltarElemento(this)">44</td>
        </tr>
        <tr>
            <td onclick="resaltarElemento(this)">Cofactores</td>
            <td onclick="resaltarElemento(this)">Misma matriz, columna 1: (2)(14) + (1)(−1)(−16) + 0</td>
            <td onclick="resaltarElemento(this)">44</td>
        </tr>
        <tr>
            <td onclick="resaltarElemento(this)">Sin inversa</td>
            <td onclick="resaltarElemento(this)">|[[6, 4], [3, 2]]| = 12 − 12</td>
            <td onclick="resaltarElemento(this)">0</td>
        </tr>
    </table>
</section>`;