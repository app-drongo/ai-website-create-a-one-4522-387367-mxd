// Services Component
// Generated: 2025-08-27T18:13:07.215Z
// Template: services-c001
// Context: Homepage
// Position: pages.0.sections.3

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Zap,
  Smartphone,
  Database,
  Workflow,
  BarChart3,
  Users,
  Globe,
  Settings,
  ArrowRight
} from "lucide-react"

export default function Services() {
  const services = [
    {
      id: "no-code-web-apps",
      title: "No-Code Web Applications",
      description: "Build powerful web applications without writing a single line of code. Perfect for business workflows and customer portals.",
      icon: Zap,
      badge: "Most Popular",
      features: ["Drag & Drop Builder", "Custom Workflows", "Real-time Updates"],
      link: "/services/web-applications"
    },
    {
      id: "mobile-app-builder",
      title: "Mobile App Development",
      description: "Create native mobile apps for iOS and Android using our visual development platform. Launch faster than traditional coding.",
      icon: Smartphone,
      features: ["Cross-platform", "App Store Ready", "Push Notifications"],
      link: "/services/mobile-apps"
    },
    {
      id: "database-automation",
      title: "Database & Automation",
      description: "Streamline your data management and automate repetitive tasks. Connect multiple systems seamlessly.",
      icon: Database,
      badge: "Time Saver",
      features: ["API Integrations", "Automated Workflows", "Data Sync"],
      link: "/services/automation"
    },
    {
      id: "business-process",
      title: "Business Process Tools",
      description: "Design custom business processes and approval workflows that adapt to your unique requirements.",
      icon: Workflow,
      features: ["Custom Forms", "Approval Chains", "Document Management"],
      link: "/services/business-tools"
    },
    {
      id: "analytics-dashboard",
      title: "Analytics & Reporting",
      description: "Transform your data into actionable insights with custom dashboards and automated reporting systems.",
      icon: BarChart3,
      features: ["Real-time Dashboards", "Custom Reports", "Data Visualization"],
      link: "/services/analytics"
    },
    {
      id: "team-collaboration",
      title: "Team Collaboration Platforms",
      description: "Build internal tools and collaboration platforms that bring your team together and boost productivity.",
      icon: Users,
      features: ["Team Workspaces", "Project Tracking", "Communication Tools"],
      link: "/services/collaboration"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            No-Code Solutions
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Digital Solutions Built
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Without Code
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Accelerate your digital transformation with our no-code development platform. 
            Build enterprise-grade applications in days, not months.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon
            
            return (
              <Card 
                key={service.id}
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    {service.badge && (
                      <Badge variant="secondary" className="text-xs">
                        {service.badge}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative space-y-4">
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                  
                  {/* Features List */}
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <div className="size-1.5 rounded-full bg-primary mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  {/* Explore Solution Link */}
                  <Button 
                    variant="ghost" 
                    className="w-full group/btn justify-between hover:bg-primary/10"
                    asChild
                  >
                    <a href={service.link}>
                      <span>Explore Solution</span>
                      <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" />
                    </a>
                  </Button>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300 pointer-events-none" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Need a custom solution for your business?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              Book Strategy Session
            </Button>
            <Button size="lg" variant="outline">
              View Case Studies
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}