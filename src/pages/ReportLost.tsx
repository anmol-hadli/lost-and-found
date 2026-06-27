import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { itemsAPI } from "@/utils/api";

const locations = ["DBMS Lab", "Food Court", "MBA Block", "Mech Block", "Library"];
const itemTypes = ["Electronics", "Bag", "Bottle", "Books", "ID Card", "Keys", "Clothing", "Other"];

const ReportLost = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    color: "",
    location: "",
    date: "",
    description: "",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [matches, setMatches] = useState<any[] | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error("Please login to report an item");
      navigate("/login");
      return;
    }

    setIsLoading(true);
    try {
      const form = new FormData();
      form.append('name', formData.name);
      form.append('type', formData.type);
      form.append('color', formData.color);
      form.append('location', formData.location);
      form.append('date', formData.date);
      form.append('description', formData.description);
      form.append('status', 'lost');
      if (imageFile) {
        form.append('image', imageFile);
      }

      const response = await itemsAPI.createItem(form);
      if (response.success) {
        toast.success("Lost item reported successfully!");
        setMatches(response.matches || []);
        // Optionally navigate after user reviews matches
        // navigate("/search");
      } else {
        toast.error(response.message || "Failed to report item");
      }
    } catch (error) {
      toast.error("An error occurred while reporting the item");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 px-4 bg-muted/30">
        <div className="container mx-auto max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Report Lost Item</CardTitle>
              <CardDescription>
                Fill in the details about your lost item. The more information you provide, the easier it will be to find.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Item Name *</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Black Laptop Bag"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="type">Item Type *</Label>
                    <Select
                      value={formData.type}
                      onValueChange={(value) => setFormData({ ...formData, type: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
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

                  <div className="space-y-2">
                    <Label htmlFor="color">Color *</Label>
                    <Input
                      id="color"
                      placeholder="e.g., Black, Blue"
                      value={formData.color}
                      onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="location">Last Seen Location *</Label>
                    <Select
                      value={formData.location}
                      onValueChange={(value) => setFormData({ ...formData, location: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select location" />
                      </SelectTrigger>
                      <SelectContent>
                        {locations.map((location) => (
                          <SelectItem key={location} value={location}>
                            {location}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="date">Date Lost *</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Provide detailed description including any unique features or identifying marks..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="image">Upload Image (Optional)</Label>
                  <Input
                    id="image"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Upload a photo of the item to help others identify it
                  </p>
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                  {isLoading ? "Submitting..." : "Submit Lost Item Report"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {matches !== null && (
            <div className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle>Possible matches</CardTitle>
                  <CardDescription>We found up to 5 potential matches based on your report.</CardDescription>
                </CardHeader>
                <CardContent>
                  {matches?.length ? (
                    <div className="space-y-3">
                      {matches.map((m: any) => (
                        <div key={m._id} className="p-3 border rounded-md flex items-center justify-between gap-4">
                          <div>
                            <div className="font-medium">{m.name}</div>
                            <div className="text-sm text-muted-foreground">{m.type} • {m.color} • {m.location} • {new Date(m.date).toISOString().split('T')[0]}</div>
                          </div>
                          <div className="text-xs text-muted-foreground">Score: {m.matchScore?.toFixed?.(2) ?? m.matchScore}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No close matches found right now.</p>
                  )}
                  <div className="mt-4 flex gap-2">
                    <Button variant="outline" onClick={() => navigate('/search')}>Go to Search</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ReportLost;
