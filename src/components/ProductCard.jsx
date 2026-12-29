
function ProductCard({ product }) {
  return (
    <div className="card">
      <h3>{product.nom}</h3>
      <p>Prix : {product.prix} DH</p>
      <button>Voir le produit</button>
    </div>
  );
}

export default ProductCard;
