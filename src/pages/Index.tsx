import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import ItemCard from "@/components/ItemCard";
import { itemsAPI, API_ORIGIN } from "@/utils/api";
import { toast } from "sonner";

type DisplayItem = {
  name: string;
  type: string;
  color: string;
  location: string;
  date: string;
  description: string;
  status: "lost" | "found";
  imageUrl?: string;
  contactEmail?: string;
  contactName?: string;
};

const Index = () => {
  const [recentItems, setRecentItems] = useState<DisplayItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      try {
        const res = await itemsAPI.getItems();
        if (res.success) {
          // take latest 6
          const items = (res.items || []).slice(0, 6).map((it: any) => ({
            name: it.name,
            type: it.type,
            color: it.color,
            location: it.location,
            date: new Date(it.date).toISOString().split('T')[0],
            description: it.description,
            status: it.status,
            imageUrl: it.imageUrl?.startsWith('/') ? `${API_ORIGIN}${it.imageUrl}` : it.imageUrl,
            contactEmail: it.userId?.email,
            contactName: it.userId?.name,
          }));
          setRecentItems(items);
        } else {
          toast.error("Failed to load recent items");
        }
      } catch (e) {
        toast.error("Could not load recent items");
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <HowItWorks />
        
        {/* Recent Items Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Recent Items</h2>
              <p className="text-muted-foreground">
                Latest lost and found items reported on campus
              </p>
            </div>

            {isLoading ? (
              <div className="text-center text-muted-foreground">Loading...</div>
            ) : recentItems.length === 0 ? (
              <div className="text-center text-muted-foreground">No items yet. Be the first to report!</div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {recentItems.map((item, index) => (
                  <ItemCard key={index} {...item} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
