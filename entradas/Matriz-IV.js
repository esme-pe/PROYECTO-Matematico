const contenidoEntrada = `
<style>
    table { border-collapse: collapse; margin: 1em 0;}
    th, td { padding: 12px 20px; text-align: left; border: 1px solid #ccc; background-color: #F4F0EB; color: #645040; }
    th { background-color: #645040; color: #FAEBF5; }
</style>

<h2>Ecuaciones matriciales: método de la inversa</h2>
    <p class="destacado texto1">Si AX = B y A tiene inversa, multiplico por A<sup>−1</sup> por la izquierda y obtengo X = A<sup>−1</sup>B. Es A<sup>−1</sup>B, no BA<sup>−1</sup>, porque el orden importa.</p>
    <p class="destacado texto1">Procedimiento: escribo A, X y B, calculo A<sup>−1</sup> (en 3 × 3 con Gauss-Jordan sobre [A | I]) y multiplico A<sup>−1</sup> por B.</p>

<h2>Regla de Cramer</h2>
    <p class="destacado texto1">Cada incógnita es un cociente de determinantes. Solo funciona si det(A) ≠ 0.</p>
    <p class="destacado texto1">Procedimiento: abajo va det(A). Arriba va el determinante de A con la columna de esa incógnita reemplazada por B.</p>

<h2>Ecuaciones cuadráticas</h2>
    <p class="destacado texto1">Tienen la forma ax² + bx + c = 0 con a ≠ 0. Pueden tener dos soluciones, una o ninguna real.</p>
    <p class="destacado texto1">Despeje directo: si b = 0, despejo x² y saco raíz con ±. Factorización: factorizo, igualo cada factor a 0 y despejo.</p>
    <p class="destacado texto1">Fórmula general: x = (−b ± √(b² − 4ac)) / 2a. El discriminante b² − 4ac decide: positivo da dos soluciones reales, cero da una, y negativo da dos complejas.</p>

 <table>
        <tr>
            <th>Método</th>
            <th>Ejemplo</th>
            <th>Resultado</th>
        </tr>
        <tr>
            <td onclick="resaltarElemento(this)">Inversa</td>
            <td onclick="resaltarElemento(this)">3x + 5y = 13, x + 2y = 5, con A<sup>−1</sup> = [[2, −5], [−1, 3]]</td>
            <td onclick="resaltarElemento(this)">(x, y) = (1, 2)</td>
        </tr>
        <tr>
            <td onclick="resaltarElemento(this)">Cramer</td>
            <td onclick="resaltarElemento(this)">2x + 3y = 8, x − y = −1: x = −5/−5 y y = −10/−5</td>
            <td onclick="resaltarElemento(this)">(x, y) = (1, 2)</td>
        </tr>
        <tr>
            <td onclick="resaltarElemento(this)">Despeje directo</td>
            <td onclick="resaltarElemento(this)">x² − 49 = 0</td>
            <td onclick="resaltarElemento(this)">x = 7, x = −7</td>
        </tr>
        <tr>
            <td onclick="resaltarElemento(this)">Factorización</td>
            <td onclick="resaltarElemento(this)">x² − 5x − 14 = 0 → (x − 7)(x + 2) = 0</td>
            <td onclick="resaltarElemento(this)">x = 7, x = −2</td>
        </tr>
        <tr>
            <td onclick="resaltarElemento(this)">Fórmula general</td>
            <td onclick="resaltarElemento(this)">2x² − 7x + 3 = 0, D = 25</td>
            <td onclick="resaltarElemento(this)">x = 3, x = 1/2</td>
        </tr>
    </table>
</section>`;