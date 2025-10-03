// Crea un generatore di funzioni creaTimer
// - Scrivi una funzione creaTimer che accetta un tempo (in ms) e 
// restituisce una nuova funzione che avvia un setTimeout per stampare "Tempo scaduto!".

const createTimer = (time) => setTimeout(() => console.log('Tempo scaduto!'), time);

const temp1 = createTimer(1000);
const temp2 = createTimer(3000);

temp1;
temp2;