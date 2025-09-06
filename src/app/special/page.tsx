import CollectionPage from "../../components/collection-page";
import productsData from "../../data/products.json";

export default function SpecialPrices() {
  // Filter only products on sale
  const saleProducts = productsData.products.filter(product => product.onSale);

  return (
    <CollectionPage
      title="SPECIAL PRICES"
      subtitle="Sale Collection"
      description="Discover amazing deals on premium footwear. Limited time offers on our best-selling shoes with up to 50% off."
      heroBackgroundColor="bg-black"
      heroTextColor="text-white"
      accentColor="black"
      badge="SALE"
      products={saleProducts}
      newsletterBackgroundColor="bg-white"
      sortOptions={["Featured", "Price: Low to High", "Price: High to Low", "Biggest Discount", "Newest"]}
      filterOptions={["All Sale Items", "Men's Sale", "Women's Sale", "New Sale Items", "Under $50", "Under $100"]}
    />
  );
}
