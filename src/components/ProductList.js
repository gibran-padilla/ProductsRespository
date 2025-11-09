function ProductList({products, handleDelete}) {

    


    return (
        <>
        <h2>Product List today</h2>
      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.name} - ${p.price}
            <button onClick={() => handleDelete(p.id)}>X Delete</button>
          </li>
        ))}
      </ul>
        </>
    )
}
export default ProductList;