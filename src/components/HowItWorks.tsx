import { Search, FileText, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Report",
    description: "Submit details about your lost or found item with a description and photo",
  },
  {
    icon: Search,
    title: "Search",
    description: "Browse through reported items or use filters to find what you're looking for",
  },
  {
    icon: CheckCircle,
    title: "Connect",
    description: "Contact the finder or owner directly to arrange pickup and reunite with your item",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to reunite with your belongings
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <Icon size={32} className="text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
