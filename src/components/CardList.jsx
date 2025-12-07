const limit = 8; // or whatever your page size is

const CardList = () => {
  const [products, setProducts] = useState([]);
  const [offset, setOffset] = useState(0);

  const fetchProducts = () => {
    fetch(`${BASE_URL}/products?offset=${offset}&limit=${limit}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((err) => console.error("Error fetching products", err));
  };

  useEffect(() => {
    fetchProducts();
  }, [offset]); // re-fetch when offset changes

  const handleNext = () => setOffset((prev) => prev + limit);
  const handlePrevious = () =>
    setOffset((prev) => Math.max(0, prev - limit));

  return (
    <div className="cf pa2">
      <div className="mt2 mb2">
        {products &&
          products.map((product) => (
            <Card key={product.id} {...product} />
          ))}
      </div>

      <div className="flex items-center justify-center pa4">
        <Button text="Previous" handleClick={handlePrevious} />
        <Button text="Next" handleClick={handleNext} />
      </div>
    </div>
  );
};

export default CardList;
