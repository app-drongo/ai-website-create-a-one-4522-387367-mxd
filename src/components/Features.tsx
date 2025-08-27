// Features Component
// Generated: 2025-08-27T18:13:07.214Z
// Template: features-c001
// Context: Homepage
// Position: pages.0.sections.1

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Zap, 
  Shield, 
  Smartphone, 
  Globe, 
  BarChart3, 
  Palette,
  Code2,
  Headphones,
  Workflow
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: "Rapid Development",
      description: "Build complete business applications in days, not months. Launch your digital solutions 10x faster.",
      badge: "Speed"
    },
    {
      icon: Workflow,
      title: "Process Automation",
      description: "Automate repetitive tasks and workflows to boost productivity and reduce operational costs.",
      badge: "Automation"
    },
    {
      icon: Smartphone,
      title: "Mobile-Ready Apps",
      description: "Every solution works perfectly on desktop, tablet, and mobile devices from day one.",
      badge: "Responsive"
    },
    {
      icon: Globe,
      title: "Cloud Integration",
      description: "Seamlessly connect with your existing tools and systems through powerful integrations.",
      badge: "Integration"
    },
    {
      icon: BarChart3,
      title: "Business Intelligence",
      description: "Real-time dashboards and analytics to make data-driven decisions with confidence.",
      badge: "Analytics"
    },
    {
      icon: Palette,
      title: "Brand Customization",
      description: "Fully customize the look and feel to match your brand identity and business needs.",
      badge: "Branding"
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level security with data encryption and compliance standards built-in.",
      badge: "Security"
    },
    {
      icon: Headphones,
      title: "Expert Support",
      description: "Dedicated support team and training to ensure your success every step of the way.",
      badge: "Support"
    },
    {
      icon: Code2,
      title: "No Technical Skills",
      description: "Intuitive drag-and-drop interface means anyone can build powerful business solutions.",
      badge: "No-Code"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Digital Transformation
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Everything Your Business Needs to
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Go Digital Fast
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Comprehensive no-code solutions designed specifically for business owners who want 
            to modernize operations without the complexity or cost of traditional development.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to transform your business operations?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Book Strategy Session
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              View Case Studies
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}