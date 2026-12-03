import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 10;
  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "https://dummyjson.com/products?limit=0"
      );
      setProducts(response.data.products);
    } catch (error) {
      console.log("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);
  const filteredProducts = products.filter((product) => {
    const min = minPrice === "" ? 0 : Number(minPrice);
    const max = maxPrice === "" ? Infinity : Number(maxPrice);
    return product.price >= min && product.price <= max;
  });
  const lastIndex = currentPage * productsPerPage;
  const firstIndex = lastIndex - productsPerPage;
  const currentProducts = filteredProducts.slice(
    firstIndex,
    lastIndex
  );

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );
  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);

    }

  };
  const previousPage = () => {

    if (currentPage > 1) {

      setCurrentPage(currentPage - 1);

    }

  };

  const handleMinPrice = (e) => {

    setMinPrice(e.target.value);

    setCurrentPage(1);

  };

  const handleMaxPrice = (e) => {

    setMaxPrice(e.target.value);

    setCurrentPage(1);

  };

  if (loading) {

    return <h2>Loading Products...</h2>;

  }


  return (

    <div>

      <h1>Product Listing</h1>

      <div>

        <h3>Filter by Price</h3>

        <input
          type="number"
          placeholder="Minimum Price"
          value={minPrice}
          onChange={handleMinPrice}
        />

        <input
          type="number"
          placeholder="Maximum Price"
          value={maxPrice}
          onChange={handleMaxPrice}
        />

      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "20px",
          marginTop: "30px"
        }}
      >

        {currentProducts.map((product) => (

          <div
            key={product.id}
            style={{
              border: "1px solid gray",
              padding: "15px",
              borderRadius: "10px"
            }}
          >

            <img
              src={product.thumbnail}
              alt={product.title}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "contain"
              }}
            />

            <h3>{product.title}</h3>

            <p>{product.description.slice(0, 60)}...</p>

            <h4>Price: ${product.price}</h4>

            <p>Rating: ⭐ {product.rating}</p>

          </div>

        ))}

      </div>

      {currentProducts.length === 0 && (

        <h3>No products found!</h3>

      )}

      <div style={{ marginTop: "30px" }}>

        <button
          onClick={previousPage}
          disabled={currentPage === 1}
        >
          Previous
        </button>


        <span style={{ margin: "15px" }}>

          Page {currentPage} of {totalPages}

  </span>


 <button
          onClick={nextPage}
          disabled={currentPage === totalPages || totalPages === 0}
        >
   Next
 </button>

</div>

    </div>

  );

}

export default App;