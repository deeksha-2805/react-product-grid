import { useEffect, useState } from "react";

function ProductGrid() {
    const [products,setProducts]=useState([]);

    useEffect(() => {
          
        fetch("https://dummyjson.com/products")
          .then((response) => response.json())
          .then((data) => setProducts(data));

    },[]);

    return (
       <div className="grid-container">
        {products.map((product) => (
            <div key={product.id} className="card">
                <img src={product.thumbnail} alt={product.title}></img>
                <h3>{product.title}</h3>
                <p>{product.price}</p>
            </div>
        ))}
         </div>
    );

}
export default ProductGrid;