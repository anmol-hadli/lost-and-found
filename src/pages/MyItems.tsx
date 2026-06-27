import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { itemsAPI, API_ORIGIN } from "@/utils/api";
import { toast } from "sonner";

const locations = ["DBMS Lab", "Food Court", "MBA Block", "Mech Block", "Library"];
const itemTypes = ["Electronics", "Bag", "Bottle", "Books", "ID Card", "Keys", "Clothing", "Other"];

interface Item {
  _id: string;
  name: string;
  type: string;
  color: string;
  location: string;
  date: string;
  description: string;
  status: "lost" | "found" | "resolved";
  imageUrl?: string;
}

const MyItems = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", type: "", color: "", location: "", date: "", description: "", status: "lost" as "lost" | "found" });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [matchesById, setMatchesById] = useState<Record<string, any[]>>({});
  const [loadingMatchId, setLoadingMatchId] = useState<string | null>(null);

  const load = async () => {
    try {
      const res = await itemsAPI.getMyItems();
      if (res.success) {
        setItems((res.items || []).map((it: any) => ({
          ...it,
          date: new Date(it.date).toISOString().split('T')[0],
          imageUrl: it.imageUrl?.startsWith('/') ? `${API_ORIGIN}${it.imageUrl}` : it.imageUrl,
        })));
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => { load(); }, []);

  const startEdit = (it: Item) => {
    setEditingId(it._id);
    setForm({ name: it.name, type: it.type, color: it.color, location: it.location, date: it.date, description: it.description, status: it.status });
    setImageFile(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setImageFile(null);
  };

  const save = async () => {
    if (!editingId) return;
    setIsLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, String(v)));
      if (imageFile) fd.append('image', imageFile);
      const res = await itemsAPI.updateItem(editingId, fd);
      if (res.success) {
        toast.success("Item updated");
        setEditingId(null);
        await load();
      } else {
        toast.error(res.message || "Update failed");
      }
    } catch (e) {
      toast.error("Error updating item");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const resolveItem = async (id: string) => {
    try {
      const fd = new FormData();
      fd.append('status', 'resolved');
      const res = await itemsAPI.updateItem(id, fd);
      if (res.success) {
        toast.success('Marked as resolved');
        await load();
      } else {
        toast.error(res.message || 'Failed to mark as resolved');
      }
    } catch (e) {
      toast.error('Failed to mark as resolved');
    }
  };

  const claimItem = async (id: string) => {
    try {
      const fd = new FormData();
      fd.append('claimed', 'true');
      fd.append('status', 'resolved');
      const res = await itemsAPI.updateItem(id, fd);
      if (res.success) {
        toast.success('Marked as claimed');
        await load();
      } else {
        toast.error(res.message || 'Failed to mark as claimed');
      }
    } catch (e) {
      toast.error('Failed to mark as claimed');
    }
  };

  const fetchMatches = async (id: string) => {
    setLoadingMatchId(id);
    try {
      const res = await itemsAPI.match(id);
      setMatchesById((m) => ({ ...m, [id]: res.matches || [] }));
    } catch (e) {
      toast.error('Failed to fetch matches');
    } finally {
      setLoadingMatchId(null);
    }
  };

  const remove = async (id: string) => {
    try {
      await itemsAPI.deleteItem(id);
      toast.success("Item deleted");
      await load();
    } catch (e) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle>My Items</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {items.length === 0 && <p className="text-muted-foreground">No items yet.</p>}
              {items.map((it) => {
                const isEditing = editingId === it._id;
                return (
                  <div key={it._id} className="border rounded-md p-4 space-y-3">
                    {isEditing ? (
                      <div className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Name</Label>
                            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                          </div>
                          <div className="space-y-2">
                            <Label>Type</Label>
                            <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
                              <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                              <SelectContent>
                                {itemTypes.map((t) => (<SelectItem key={t} value={t}>{t}</SelectItem>))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label>Color</Label>
                            <Input value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} />
                          </div>
                          <div className="space-y-2">
                            <Label>Location</Label>
                            <Select value={form.location} onValueChange={(v) => setForm({ ...form, location: v })}>
                              <SelectTrigger><SelectValue placeholder="Select location" /></SelectTrigger>
                              <SelectContent>
                                {locations.map((l) => (<SelectItem key={l} value={l}>{l}</SelectItem>))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label>Date</Label>
                            <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                          </div>
                          <div className="space-y-2">
                            <Label>Status</Label>
                            <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as any })}>
                              <SelectTrigger><SelectValue /></SelectTrigger>
                              <SelectContent>
                                <SelectItem value="lost">Lost</SelectItem>
                                <SelectItem value="found">Found</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Description</Label>
                          <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} />
                        </div>
                        <div className="space-y-2">
                          <Label>Replace image (optional)</Label>
                          <Input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
                        </div>
                        <div className="flex gap-2">
                          <Button onClick={save} disabled={isLoading}>{isLoading ? 'Saving...' : 'Save'}</Button>
                          <Button variant="outline" onClick={cancelEdit}>Cancel</Button>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <div className="font-semibold">{it.name}</div>
                            <div className="text-sm text-muted-foreground">{it.type} • {it.color} • {it.location} • {it.date}</div>
                          </div>
                          <div className="flex gap-2">
                            {it.status !== 'resolved' && (
                              it.status === 'lost' ? (
                                <Button variant="default" onClick={() => resolveItem(it._id)}>Mark as recovered</Button>
                              ) : (
                                <Button variant="default" onClick={() => claimItem(it._id)}>Mark as claimed</Button>
                              )
                            )}
                            <Button variant="secondary" onClick={() => fetchMatches(it._id)} disabled={loadingMatchId === it._id}>
                              {loadingMatchId === it._id ? 'Finding...' : 'Find matches'}
                            </Button>
                            <Button variant="outline" onClick={() => startEdit(it)}>Edit</Button>
                          </div>
                        </div>

                        {matchesById[it._id] && (
                          <div className="mt-3 space-y-2">
                            {matchesById[it._id].length ? (
                              matchesById[it._id].map((m: any) => (
                                <div key={m._id} className="p-3 border rounded-md flex items-center justify-between gap-4">
                                  <div>
                                    <div className="font-medium">{m.name}</div>
                                    <div className="text-sm text-muted-foreground">{m.type} • {m.color} • {m.location} • {new Date(m.date).toISOString().split('T')[0]}</div>
                                  </div>
                                  <div className="text-xs text-muted-foreground">Score: {m.matchScore?.toFixed?.(2) ?? m.matchScore}</div>
                                </div>
                              ))
                            ) : (
                              <p className="text-sm text-muted-foreground">No matches found.</p>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MyItems;