
const newInv = [
    {
        id: 0, nome: 'Pozione della vita superiore'
    },
    {id: 1, nome: 'Spada corta'},
    {id: 2, nome: 'Scudo di acciaio'},
    {id: 3, nome: 'Anello distruttivo'},
    {id: 4, nome: 'Giavellotto'},
    {id: 5, nome: 'Pozione Antiveleno'},
    {id: 6, nome: 'Bomba super cattivissima'},];

// Dato l'array di oggetti che avete creato: utilizzatelo all'interno di un nuovo progetto in react per rappresentare, 
// inserendo il dato direttamente nel main e senza uso di ulteriori componenti, i vari elementi dell'array. 
// Ogni oggetto dovra' essere esposto in un li all'interno di una ul (che li contenga tutti). In sostanza avremo direttamente nel main 
// una lista ul che conterra' tanti li quanti gli elementi nel nuovo inventory, mostrando le sue informazioni: "id - nome"

//    
export default function Main(index, element) {
    return (<main>
        <section>
            <ul>
                {newInv.map((item) => (
                <li>{(item.id)} - {item.nome}</li>
                ))}
            </ul>
        </section>
    </main>);
}