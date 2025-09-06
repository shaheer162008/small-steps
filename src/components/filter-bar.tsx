"use client";

interface FilterBarProps {
  totalProducts: number;
  sortOptions?: string[];
  filterOptions?: string[];
  onSortChange?: (sort: string) => void;
  onFilterChange?: (filter: string) => void;
  accentColor?: string;
  title?: string;
}

const FilterBar: React.FC<FilterBarProps> = ({
  totalProducts,
  sortOptions = ["Featured", "Price: Low to High", "Price: High to Low", "Newest"],
  filterOptions = ["All Products", "On Sale", "New Arrivals"],
  onSortChange,
  onFilterChange,
  accentColor = "black",
  title = "Products"
}) => {
  const getAccentColor = () => {
    const colors: { [key: string]: string } = {
      black: 'focus:ring-black',
      pink: 'focus:ring-pink-500',
      green: 'focus:ring-green-500',
      blue: 'focus:ring-blue-500',
    };
    return colors[accentColor] || colors.black;
  };

  return (
    <section className="bg-gray-50 border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-6">
            <span className="font-medium text-gray-900">
              {totalProducts} {title}
            </span>
            <div className="flex items-center space-x-4">
              <label htmlFor="sort-select" className="text-sm text-gray-600">Sort by:</label>
              <select 
                id="sort-select"
                className={`text-sm border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 ${getAccentColor()}`}
                title="Sort products"
                onChange={(e) => onSortChange?.(e.target.value)}
              >
                {sortOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <label htmlFor="filter-select" className="text-sm text-gray-600">Filter:</label>
            <select 
              id="filter-select"
              className={`text-sm border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 ${getAccentColor()}`}
              title="Filter products"
              onChange={(e) => onFilterChange?.(e.target.value)}
            >
              {filterOptions.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FilterBar;
