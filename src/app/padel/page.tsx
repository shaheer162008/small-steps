import CollectionPage from "../../components/collection-page";
import productsData from "../../data/products.json";

export default function PadelCollection() {
  // Filter padel products
  const padelProducts = productsData.products.filter(product => product.category === "padel");

  return (
    <CollectionPage
      title="DOMINATE THE COURT"
      subtitle="Padel Collection"
      description="Professional padel footwear engineered for superior grip, agility, and performance on every surface."
      heroBackgroundColor="bg-black"
      heroTextColor="text-white"
      accentColor="black"
      badge="PADEL"
      products={padelProducts}
      newsletterBackgroundColor="bg-white"
      sortOptions={["Featured", "Price: Low to High", "Price: High to Low", "Newest", "Performance Rating"]}
      filterOptions={["All Padel", "Professional", "Beginner", "Indoor", "Outdoor", "On Sale", "New Arrivals"]}
    />
  );
}
