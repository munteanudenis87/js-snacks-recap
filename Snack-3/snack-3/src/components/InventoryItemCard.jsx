const InventoryItemCard = (props) => {
    const {id, nome} = props;
    return (
        <article>
            <p>{id} - {nome}</p>
        </article>
);
}
export default InventoryItemCard;