import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { Heart, Users, Gift, Shield, ArrowRight, Star } from "lucide-react";
import heroImage from "@/assets/hero-donation.jpg";
import { useAuth } from "@/contexts/AuthContext";

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth(); 
  const handleNavigation = () => {
        if (user) {
            navigate("/donor-dashboard");
        } else {
            navigate("/register");
        }
    };

  const features = [
    {
      icon: Heart,
      title: "Easy Donations",
      description: "Upload and share donation items with detailed descriptions and images.",
      color: "donor"
    },
    {
      icon: Users,
      title: "Connect Communities",
      description: "Bridge the gap between generous donors and orphanages in need.",
      color: "orphanage"
    },
    {
      icon: Shield,
      title: "Secure & Verified",
      description: "All users and donations are verified by our admin team for safety.",
      color: "admin"
    },
    {
      icon: Gift,
      title: "Real-time Updates",
      description: "Get instant notifications when donations are booked or approved.",
      color: "primary"
    }
  ];

  const stats = [
    { number: "10,000+", label: "Donations Made" },
    { number: "500+", label: "Orphanages Helped" },
    { number: "25,000+", label: "Lives Touched" },
    { number: "99%", label: "Satisfaction Rate" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background via-secondary/30 to-accent/20 py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-primary/10 text-primary border-primary/20">
                  🎯 Verified Donation Platform
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                  Connect Hearts Through{" "}
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Donations
                  </span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Join our trusted platform where donors and orphanages connect to create lasting impact. 
                  Share resources, spread hope, and build stronger communities together.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="text-lg px-8 py-6 group"
                  onClick={() => handleNavigation()}
                >
                  Start Donating Today
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="text-lg px-8 py-6"
                  onClick={() => navigate("/browse")}
                >
                  Browse Donations
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-full border-2 border-background" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">500+ orphanages trust us</span>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                  <span className="text-sm text-muted-foreground ml-1">4.9/5 rating</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-3xl transform rotate-6" />
              <img 
                src={heroImage} 
                alt="People connecting through donations" 
                className="relative w-full h-auto rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4">Features</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose DonateConnect?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our platform makes it simple and secure to connect donors with orphanages, 
              ensuring every donation reaches those who need it most.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow bg-gradient-to-br from-card to-muted/20">
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 rounded-lg bg-${feature.color}/10 flex items-center justify-center mb-4`}>
                    <feature.icon className={`h-6 w-6 text-${feature.color}`} />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
      <section className="py-20 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of donors and orphanages already making an impact through our platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="px-8 py-6 text-lg"
              onClick={() => navigate("/register?role=donor")}
            >
              Register as Donor
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="px-8 py-6 text-lg"
              onClick={() => navigate("/register?role=orphanage")}
            >
              Register as Orphanage
            </Button>
          </div>
        </div>
      </section>
      )}
    </div>
  );
};

export default Home;