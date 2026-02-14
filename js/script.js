// Trasformiamo ogni elemento in oggetto letterale in cui il nome e' completamente in minuscolo e che abbia un id univoco (numero intero)
// E' obbligatorio utilizzare il metodo map

const inventario = ["Pozione della vita superiore", "Spada corta", "Scudo di acciaio", "Anello distruttivo", "Giavellotto", "Pozione Antiveleno", "Bomba super cattivissima"];


const newInv = inventario.map((element, index) => {
    return{
            id: index,
           nome: element
        };
});
console.log(newInv);