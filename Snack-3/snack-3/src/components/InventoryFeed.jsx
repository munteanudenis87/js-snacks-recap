import InventoryItemCard from './InventoryItemCard'

const InventoryFeed = (props) => {
    const { items } = props;
    return (
        <section>
            <h1>
                Lista degli elementi presenti nell'inventario:
            </h1>
            <div>
                {
                    items.map((singleItem) => (
                        <InventoryItemCard
                            id={singleItem.id}
                            nome={singleItem.nome} />
                    ))  
                }
            </div>
        </section>
    )
};
export default InventoryFeed;