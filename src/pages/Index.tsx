import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Target, 
  Users, 
  Zap, 
  BookOpen, 
  Briefcase, 
  GraduationCap,
  ChevronRight,
  Star,
  TrendingUp
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-image.jpg";

const Index = () => {
  const features = [
    {
      icon: Search,
      title: "Smart Discovery",
      description: "AI-powered matching to find opportunities that align perfectly with your skills and goals."
    },
    {
      icon: Target,
      title: "Personalized Results", 
      description: "Get customized recommendations based on your profile, interests, and career aspirations."
    },
    {
      icon: Users,
      title: "Trusted Network",
      description: "Connect with verified organizations and institutions offering legitimate opportunities."
    },
    {
      icon: Zap,
      title: "Real-time Updates",
      description: "Never miss a deadline with instant notifications and application tracking."
    }
  ];

  const categories = [
    {
      icon: Briefcase,
      title: "Internships",
      count: "2,400+",
      color: "bg-blue-500",
      description: "Professional experience opportunities"
    },
    {
      icon: GraduationCap,
      title: "Scholarships",
      count: "1,200+", 
      color: "bg-green-500",
      description: "Educational funding opportunities"
    },
    {
      icon: BookOpen,
      title: "Research",
      count: "800+",
      color: "bg-purple-500", 
      description: "Academic research positions"
    },
    {
      icon: TrendingUp,
      title: "Full-time Jobs",
      count: "3,600+",
      color: "bg-orange-500",
      description: "Career opportunities"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Computer Science Student",
      content: "Found my dream internship at Google through OpportuSphere. The platform made it so easy to discover opportunities I never would have found otherwise.",
      rating: 5,
      avatar: "S"
    },
    {
      name: "Marcus Johnson", 
      role: "Business Major",
      content: "The scholarship matching feature helped me secure $15,000 in funding for my MBA. Incredible platform!",
      rating: 5,
      avatar: "M"
    },
    {
      name: "Dr. Emily Rodriguez",
      role: "Research Coordinator", 
      content: "As an organizer, posting opportunities and finding qualified candidates has never been easier. Highly recommended!",
      rating: 5,
      avatar: "E"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-16 pb-20 bg-gradient-hero relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left animate-fade-in">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                🚀 Discover Your Future
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Find Your Perfect{" "}
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  Opportunity
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
                Connect with internships, scholarships, research positions, and career opportunities 
                from top organizations worldwide. Your next big break is just a search away.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  variant="hero" 
                  size="lg" 
                  className="text-lg px-8 py-6 hover-lift"
                  asChild
                >
                  <Link to="/opportunities" className="flex items-center gap-2">
                    Get Started Now
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="text-lg px-8 py-6 hover-lift"
                  asChild
                >
                  <Link to="/login">Browse Opportunities</Link>
                </Button>
              </div>
            </div>
            
            <div className="relative animate-float">
              <img 
                src={heroImage}
                alt="OpportuSphere - Connecting talent with opportunities"
                className="w-full h-auto rounded-2xl shadow-strong"
              />
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-primary rounded-full flex items-center justify-center animate-pulse">
                <Star className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose OpportuSphere?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our platform combines cutting-edge technology with human insight to deliver 
              the most relevant opportunities for your unique profile.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={feature.title} className="text-center hover-lift shadow-soft">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto bg-gradient-primary rounded-2xl flex items-center justify-center mb-4">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Explore Opportunities by Category
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Thousands of verified opportunities across different categories and industries.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Card key={category.title} className="hover-lift shadow-soft cursor-pointer group">
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 mx-auto ${category.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <category.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
                  <p className="text-3xl font-bold text-primary mb-2">{category.count}</p>
                  <p className="text-muted-foreground text-sm">{category.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Hear from students and professionals who found their dream opportunities through OpportuSphere.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={testimonial.name} className="hover-lift shadow-soft">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-white font-semibold mr-3">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Discover Your Next Opportunity?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of students and professionals who have found their perfect opportunities through OpportuSphere.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              className="text-lg px-8 py-6 hover-lift bg-white text-primary hover:bg-white/90"
              asChild
            >
              <Link to="/signup">Start Your Journey</Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 py-6 hover-lift border-white text-white hover:bg-white hover:text-primary"
              asChild
            >
              <Link to="/opportunities">Browse Opportunities</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
