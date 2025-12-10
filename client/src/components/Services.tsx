import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Map, Search, BarChart3, MessageSquare } from "lucide-react";

const services = [
  {
    title: "Google Ads",
    description: "Strategic paid search campaigns that target high-intent local customers looking for your services right now.",
    icon: Map,
  },
  {
    title: "Local Keyword Strategy",
    description: "Targeting high-intent search terms that your actual customers are using to find services.",
    icon: Search,
  },
  {
    title: "Citation Building",
    description: "Consistent NAP (Name, Address, Phone) listing across hundreds of local directories.",
    icon: BarChart3,
  },
  {
    title: "Reputation Management",
    description: "Strategies to generate more 5-star reviews and handle customer feedback effectively.",
    icon: MessageSquare,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Complete Local SEO Solutions</h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to rank higher, get more calls, and grow your local customer base.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
