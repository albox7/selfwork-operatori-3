
let num1;
let num2;
let somma;
let sottrazione;
let moltiplicazione;
let divisione;
let potenza;
let message = "Con i numeri da te scelti, i risultati delle varie operazioni sono: ";



// Verifico che vengano immessi solo numeri e solo maggiori di zero
do	{
	num1 = Number(prompt("Inserisci il primo numero (maggiore di zero):"));
}	while (isNaN(num1) || num1 <= 0);

do	{
	num2 = Number(prompt("Inserisci il secondo numero (maggiore di zero):"));
}	while (isNaN(num2) || num2 <= 0);


// Somma
somma = num1 + num2;


// Sottrazione
sottrazione = num1 - num2;


// Moltiplicazione
moltiplicazione = num1 * num2;


// Divisione
divisione = num1 / num2;


// Potenza
potenza = num1 ** num2;



console.log(message + "somma " + somma + ", sottrazione " + sottrazione + ", moltiplicazione " + moltiplicazione + ", divisione " + divisione + ", potenza " + potenza + ".");











