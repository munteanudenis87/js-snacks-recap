
import InventoryFeed from './components/InventoryFeed'

function App() {
  const newInv = [
    {id: 0, nome: 'Pozione della vita superiore'},
    {id: 1, nome: 'Spada corta'},
    {id: 2, nome: 'Scudo di acciaio'},
    {id: 3, nome: 'Anello distruttivo'},
    {id: 4, nome: 'Giavellotto'},
    {id: 5, nome: 'Pozione Antiveleno'},
    {id: 6, nome: 'Bomba super cattivissima'},];
  return (
    <>
      <main>
        <InventoryFeed items={newInv} />
      </main>
    </>
  )
}

export default App
