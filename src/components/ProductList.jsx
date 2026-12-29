
import ProductCard from "./ProductCard";

function ProductList() {
  const produits = [
    { id: 1, nom: "PC HP", prix: 4500 },
    { id: 2, nom: "Samsung", prix: 3000 },
    { id: 3, nom: "iPhone", prix: 6000 }
  ];

  return (
    <section id="products">
      <h2>Liste des produits</h2>

      <div className="products">
        {produits.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
