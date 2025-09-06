import CollectionPage from "../../components/collection-page";
import productsData from "../../data/products.json";

export default function WomenCollection() {
  // Filter only women's products
  const womenProducts = productsData.products.filter(product => product.category === "women");

  return (
    <CollectionPage
      title="STEP INTO ELEGANCE"
      subtitle="Women's Collection"
      description="Elevate your style with our curated women's footwear collection featuring elegant designs and unmatched comfort."
      heroBackgroundColor="bg-rose-600"
      heroTextColor="text-white"
      accentColor="rose-600"
      badge="WOMEN'S"
      products={womenProducts}
      newsletterBackgroundColor="bg-rose-50"
      sortOptions={["Featured", "Price: Low to High", "Price: High to Low", "Newest", "Best Sellers"]}
      filterOptions={["All Women's", "Heels", "Flats", "Boots", "Athletic", "On Sale", "New Arrivals"]}
    />
  );
}
