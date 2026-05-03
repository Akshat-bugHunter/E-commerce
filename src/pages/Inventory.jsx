
import  useInventory  from "../context/InventoryContext";

const Inventory = () => {
  const { products } = useInventory();

  return (
    <div>
      <h2>Inventory</h2>

      {products.map((p) => (
        <div key={p.id}>
          <h4>{p.title}</h4>
          <p>Stock: {p.count}</p>
        </div>
      ))}
    </div>
  );
};

export default Inventory;