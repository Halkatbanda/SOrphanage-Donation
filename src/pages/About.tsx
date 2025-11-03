import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { Heart, Users, Shield, Target, Award, Globe, ArrowRight } from "lucide-react";

const About = () => {
  const navigate = useNavigate();

  const values = [
    {
      icon: Heart,
      title: "Compassion",
      description: "We believe in the power of human kindness and generosity to transform lives.",
      color: "text-primary"
    },
    {
      icon: Users,
      title: "Community",
      description: "Building strong connections between donors and orphanages creates lasting impact.",
      color: "text-orphanage"
    },
    {
      icon: Shield,
      title: "Trust",
      description: "Every user and donation is verified to ensure safe and reliable transactions.",
      color: "text-admin"
    },
    {
      icon: Target,
      title: "Impact",
      description: "We measure success by the positive changes we create in children's lives.",
      color: "text-accent"
    }
  ];

  const stats = [
    { number: "10,000+", label: "Donations Made", description: "Items successfully donated" },
    { number: "500+", label: "Orphanages", description: "Organizations we support" },
    { number: "25,000+", label: "Children Helped", description: "Lives positively impacted" },
    { number: "50+", label: "Cities", description: "Locations we serve" }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      description: "Former social worker with 15+ years of experience in child welfare.",
      image: "/placeholder.svg"
    },
    {
      name: "Michael Chen",
      role: "CTO",
      description: "Tech entrepreneur passionate about using technology for social good.",
      image: "/placeholder.svg"
    },
    {
      name: "Dr. Amanda Rodriguez",
      role: "Head of Operations",
      description: "Child psychologist and nonprofit management expert.",
      image: "/placeholder.svg"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-primary/5 to-accent/10 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-6 text-base px-4 py-2">About DonateConnect</Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Connecting Hearts,{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Changing Lives
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              DonateConnect was born from a simple belief: every child deserves access to basic necessities 
              and opportunities to thrive. We bridge the gap between generous donors and orphanages, 
              creating a transparent, secure platform for meaningful impact.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4">Our Mission</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Empowering Communities Through Compassionate Giving
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We envision a world where every orphanage has access to the resources they need, 
                and every generous heart can make a direct, meaningful impact. Our platform eliminates 
                barriers and creates transparency in charitable giving.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <Heart className="h-3 w-3 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Direct Impact</h4>
                    <p className="text-muted-foreground">Connect donors directly with orphanages for maximum impact.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <Shield className="h-3 w-3 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Verified Security</h4>
                    <p className="text-muted-foreground">Every user and donation is thoroughly verified for safety.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <Globe className="h-3 w-3 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Global Reach</h4>
                    <p className="text-muted-foreground">Expanding our impact to communities worldwide.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl p-8">
                <div className="h-full bg-card rounded-2xl shadow-lg flex items-center justify-center">
                  <div className="text-center">
                    <Heart className="h-16 w-16 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">25,000+</h3>
                    <p className="text-muted-foreground">Children's Lives Changed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4">Our Values</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Drives Us Forward
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our core values guide every decision we make and every feature we build.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="w-16 h-16 bg-muted/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <value.icon className={`h-8 w-8 ${value.color}`} />
                  </div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {value.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4">Our Impact</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Making a Difference Together
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold mb-1">{stat.label}</div>
                <div className="text-muted-foreground">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4">Our Team</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Meet the People Making It Happen
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our dedicated team combines expertise in technology, social work, and nonprofit management.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-12 w-12 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-primary font-medium">{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Badge className="mb-6">Join Our Mission</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Whether you're a generous donor or an orphanage in need, we're here to help you create meaningful impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="px-8 py-6 text-lg group"
              onClick={() => navigate("/register?role=donor")}
            >
              Start Donating
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="px-8 py-6 text-lg"
              onClick={() => navigate("/register?role=orphanage")}
            >
              Join as Orphanage
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="px-8 py-6 text-lg"
              onClick={() => navigate("/contact")}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;