import { useState } from "react";
import { Search, Filter, Bookmark, Calendar, MapPin, Building, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Opportunities = () => {
  const [searchQuery, setSearchQuery] = useState("");
  
  const opportunities = [
    {
      id: 1,
      title: "Software Engineering Internship",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      type: "Internship",
      deadline: "Dec 15, 2024",
      description: "Join our engineering team to build cutting-edge applications...",
      tags: ["React", "Node.js", "Python"],
      category: "Technology",
      featured: true
    },
    {
      id: 2,
      title: "Research Assistant Position",
      company: "Stanford University",
      location: "Stanford, CA",
      type: "Research",
      deadline: "Jan 30, 2025",
      description: "Research opportunity in AI and machine learning...",
      tags: ["AI", "Machine Learning", "Research"],
      category: "Research",
      featured: false
    },
    {
      id: 3,
      title: "Marketing Scholarship Program",
      company: "Marketing Excellence Foundation",
      location: "Remote",
      type: "Scholarship",
      deadline: "Feb 28, 2025",
      description: "Full scholarship for marketing students with high potential...",
      tags: ["Marketing", "Scholarship", "Business"],
      category: "Scholarship",
      featured: true
    },
    // Add more mock opportunities...
  ];

  const categories = ["All", "Internships", "Jobs", "Scholarships", "Research"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredOpportunities = opportunities.filter(opp => 
    (selectedCategory === "All" || opp.category === selectedCategory) &&
    (searchQuery === "" || 
     opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
     opp.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
     opp.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    )
  );

  return (
    <div className="min-h-screen pt-16 bg-gradient-hero">
      <div className="container mx-auto px-4 py-8">
        
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Discover Your Next Opportunity
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find internships, jobs, scholarships, and research opportunities that match your goals
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search opportunities by title, company, or skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-base shadow-soft"
            />
          </div>
          
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "hero" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="hover-lift"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Results Layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className="lg:w-64 space-y-6">
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Location</h4>
                  <div className="space-y-2">
                    {["Remote", "San Francisco", "New York", "Los Angeles"].map(location => (
                      <label key={location} className="flex items-center space-x-2 text-sm">
                        <input type="checkbox" className="rounded border-border" />
                        <span>{location}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">Type</h4>
                  <div className="space-y-2">
                    {["Full-time", "Part-time", "Contract", "Internship"].map(type => (
                      <label key={type} className="flex items-center space-x-2 text-sm">
                        <input type="checkbox" className="rounded border-border" />
                        <span>{type}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content - Opportunities Grid */}
          <main className="flex-1">
            <div className="mb-4 flex justify-between items-center">
              <p className="text-muted-foreground">
                {filteredOpportunities.length} opportunities found
              </p>
            </div>
            
            <div className="grid gap-6">
              {filteredOpportunities.map(opportunity => (
                <Card key={opportunity.id} className="hover-lift shadow-soft">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="text-xl">{opportunity.title}</CardTitle>
                          {opportunity.featured && (
                            <Badge className="bg-gradient-primary text-primary-foreground">
                              Featured
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-muted-foreground text-sm">
                          <div className="flex items-center gap-1">
                            <Building className="w-4 h-4" />
                            {opportunity.company}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {opportunity.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            Due: {opportunity.deadline}
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="hover-lift">
                        <Bookmark className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="text-muted-foreground mb-4 line-clamp-2">
                      {opportunity.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {opportunity.tags.map(tag => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <Badge 
                        className={
                          opportunity.type === "Scholarship" ? "bg-success text-success-foreground" :
                          opportunity.type === "Research" ? "bg-accent text-accent-foreground" :
                          "bg-primary text-primary-foreground"
                        }
                      >
                        {opportunity.type}
                      </Badge>
                      
                      <Button variant="hero" className="hover-lift">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Opportunities;