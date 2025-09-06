import CollectionPage from "../../components/collection-page";
import productsData from "../../data/products.json";

export default function MenCollection() {
  // Filter only men's products
  const menProducts = productsData.products.filter(product => product.category === "men");

  return (
    <CollectionPage
      title="STEP UP YOUR GAME"
      subtitle="Men's Collection"
      description="Discover our premium men's footwear collection designed for comfort, style, and performance in every step."
      heroBackgroundColor="bg-black"
      heroTextColor="text-white"
      accentColor="black"
      badge="MEN'S"
      products={menProducts}
      newsletterBackgroundColor="bg-white"
      sortOptions={["Featured", "Price: Low to High", "Price: High to Low", "Newest", "Best Sellers"]}
      filterOptions={["All Men's", "Sneakers", "Formal", "Sports", "On Sale", "New Arrivals"]}
    />
  );
}
