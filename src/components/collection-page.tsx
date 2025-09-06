"use client";

import HeroSection from "./hero-section";
import FilterBar from "./filter-bar";
import ProductGrid from "./product-grid";
import Newsletter from "./newsletter";

interface CollectionPageProps {
  title: string;
  subtitle: string;
  description: string;
  heroBackgroundColor: string;
  heroTextColor: string;
  accentColor: string;
  badge: string;
  products: Array<{
    id: number;
    name: string;
    price: number;
    originalPrice?: number | null;
    category: string;
    isNew: boolean;
    onSale: boolean;
    image: string;
    description: string;
    colors: string[];
    sizes: string[];
  }>;
  newsletterBackgroundColor?: string;
  sortOptions?: string[];
  filterOptions?: string[];
}

const CollectionPage: React.FC<CollectionPageProps> = ({
  title,
  subtitle,
  description,
  heroBackgroundColor,
  heroTextColor,
  accentColor,
  badge,
  products,
  newsletterBackgroundColor,
  sortOptions,
  filterOptions,
}) => {
  const handleSortChange = (sort: string) => {
    console.log(`Sort changed to: ${sort}`);
    // Add your sorting logic here
  };

  const handleFilterChange = (filter: string) => {
    console.log(`Filter changed to: ${filter}`);
    // Add your filtering logic here
  };

  return (
    <main>
      {/* Hero Section */}
      <HeroSection
        subtitle={subtitle}
        title={title}
        description={description}
        backgroundColor={heroBackgroundColor}
        textColor={heroTextColor}
        buttonText={`Shop ${badge}`}
        buttonLink="#products"
        height="medium"
        centerContent={true}
        badge={{ text: badge }}
      />

      {/* Filter Bar */}
      <FilterBar
        totalProducts={products.length}
        sortOptions={sortOptions}
        filterOptions={filterOptions}
        onSortChange={handleSortChange}
        onFilterChange={handleFilterChange}
        accentColor={accentColor}
        title="Products"
      />

      {/* Products Grid */}
      <section id="products" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductGrid
            products={products}
            accentColor={accentColor}
          />
        </div>
      </section>

      {/* Newsletter Section */}
      <Newsletter 
        backgroundColor={newsletterBackgroundColor || "bg-black"}
        textColor="text-white"
        showStats={true}
      />
    </main>
  );
};

export default CollectionPage;
