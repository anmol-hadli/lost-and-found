import { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ItemCard from "@/components/ItemCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search as SearchIcon } from "lucide-react";
import { itemsAPI, API_ORIGIN } from "@/utils/api";
import { toast } from "sonner";

const locations = ["All Locations", "DBMS Lab", "Food Court", "MBA Block", "Mech Block", "Library"];
const itemTypes = ["All Types", "Electronics", "Bag", "Bottle", "Books", "ID Card", "Keys", "Clothing", "Other"];

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("All Locations");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [allItems, setAllItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const debounceRef = useRef<number | undefined>(undefined);

  // Load initial state from URL/localStorage once
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q') || localStorage.getItem('search:q') || '';
    const type = params.get('type') || localStorage.getItem('search:type') || 'All Types';
    const loc = params.get('location') || localStorage.getItem('search:location') || 'All Locations';
    setSearchQuery(q);
    setTypeFilter(type);
    setLocationFilter(loc);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync state to URL and localStorage
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (typeFilter && typeFilter !== 'All Types') params.set('type', typeFilter);
    if (locationFilter && locationFilter !== 'All Locations') params.set('location', locationFilter);
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState(null, '', newUrl);
    localStorage.setItem('search:q', searchQuery);
    localStorage.setItem('search:type', typeFilter);
    localStorage.setItem('search:location', locationFilter);
  }, [searchQuery, typeFilter, locationFilter]);

  // Debounced fetch on changes
  useEffect(() => {
    window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(() => {
      fetchItems();
    }, 300);
    return () => window.clearTimeout(debounceRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, locationFilter, typeFilter]);

  const fetchItems = async () => {
    setIsLoading(true);
    try {
      const response = await itemsAPI.getItems(searchQuery, typeFilter, locationFilter);
      if (response.success) {
        setAllItems(response.items);
      } else {
        toast.error("Failed to fetch items");
      }
    } catch (error) {
      toast.error("An error occurred while fetching items");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Search Lost & Found Items</h1>
            <p className="text-muted-foreground">
              Browse through reported items or use filters to find what you're looking for
            </p>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto mb-8 space-y-4">
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                placeholder="Search by item name, color, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  {itemTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Items Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {isLoading ? (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground">Loading items...</p>
              </div>
            ) : allItems.length > 0 ? (
              allItems.map((item: any) => (
                <ItemCard
                  key={item._id}
                  name={item.name}
                  type={item.type}
                  color={item.color}
                  location={item.location}
                  date={new Date(item.date).toISOString().split('T')[0]}
                  description={item.description}
                  status={item.status}
                  imageUrl={item.imageUrl?.startsWith('/') ? `${API_ORIGIN}${item.imageUrl}` : item.imageUrl}
                  contactEmail={item.userId?.email}
                  contactName={item.userId?.name}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground">No items found. Try adjusting your search.</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Search;
