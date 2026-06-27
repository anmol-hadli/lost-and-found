import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin } from "lucide-react";
import { toast } from "sonner";

interface ItemCardProps {
  name: string;
  type: string;
  color: string;
  location: string;
  date: string;
  description: string;
  status: "lost" | "found" | "resolved";
  imageUrl?: string;
  contactEmail?: string;
  contactName?: string;
}

const ItemCard = ({
  name,
  type,
  color,
  location,
  date,
  description,
  status,
  imageUrl,
  contactEmail,
  contactName,
}: ItemCardProps) => {
  const subject = `Inquiry about ${name} (${status})`;
  const body = `Hi ${contactName || "there"},\n\nI saw your ${status} item on the Lost & Found app and would like to contact you about: ${name}.\n\nThanks!`;

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      {imageUrl && (
        <div className="aspect-video bg-muted overflow-hidden">
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-lg line-clamp-1">{name}</h3>
          <Badge variant={status === "lost" ? "destructive" : status === "found" ? "secondary" : "outline"}>
            {status === "lost" ? "Lost" : status === "found" ? "Found" : "Resolved"}
          </Badge>
        </div>
        
        <div className="space-y-2 text-sm text-muted-foreground">
          <p className="line-clamp-2">{description}</p>
          <div className="flex items-center gap-2">
            <MapPin size={14} />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar size={14} />
            <span>{date}</span>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline">{type}</Badge>
            <Badge variant="outline">{color}</Badge>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex gap-2">
        {status !== 'resolved' && contactEmail ? (
          <>
            <a
              className="flex-1"
              target="_blank"
              rel="noopener noreferrer"
              href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(contactEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}
            >
              <Button className="w-full">Email via Gmail</Button>
            </a>
            <Button
              variant="outline"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(contactEmail);
                  toast.success("Email copied");
                } catch {
                  toast.error("Could not copy email");
                }
              }}
            >Copy email</Button>
          </>
        ) : status !== 'resolved' ? (
          <Button className="w-full" onClick={() => toast.error("Contact email not available for this item")}>Contact</Button>
        ) : null}
      </CardFooter>
    </Card>
  );
};

export default ItemCard;
