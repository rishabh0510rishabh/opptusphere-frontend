import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Mail, Lock, User, Building, ChevronRight, ChevronLeft } from "lucide-react";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState("student");
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;

  const nextStep = () => {
    if (currentStep < totalSteps) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const renderProgressBar = () => (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium">Step {currentStep} of {totalSteps}</span>
        <span className="text-sm text-muted-foreground">
          {Math.round((currentStep / totalSteps) * 100)}%
        </span>
      </div>
      <div className="w-full bg-muted rounded-full h-2">
        <div 
          className="bg-gradient-primary h-2 rounded-full transition-all duration-300"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-16 bg-gradient-hero flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-strong animate-scale-in">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Join OpportuSphere
          </CardTitle>
          <p className="text-muted-foreground">
            Create your account to discover opportunities
          </p>
        </CardHeader>
        
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="student">Student</TabsTrigger>
              <TabsTrigger value="organizer">Organizer</TabsTrigger>
            </TabsList>
            
            <TabsContent value="student" className="mt-6">
              {renderProgressBar()}
              
              {currentStep === 1 && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-center">Basic Information</h3>
                  <div className="space-y-2">
                    <Label htmlFor="student-name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="student-name"
                        placeholder="Enter your full name"
                        className="pl-10"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="student-email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="student-email"
                        type="email"
                        placeholder="Enter your email"
                        className="pl-10"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="student-password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="student-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a strong password"
                        className="pl-10 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-center">Academic Information</h3>
                  <div className="space-y-2">
                    <Label htmlFor="university">University/Institution</Label>
                    <Input
                      id="university"
                      placeholder="Enter your university name"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="major">Field of Study</Label>
                    <Input
                      id="major"
                      placeholder="Enter your major/field"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="year">Academic Year</Label>
                    <select className="w-full h-10 px-3 rounded-md border border-input bg-background">
                      <option>Freshman</option>
                      <option>Sophomore</option>
                      <option>Junior</option>
                      <option>Senior</option>
                      <option>Graduate</option>
                    </select>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-center">Preferences</h3>
                  <div className="space-y-2">
                    <Label>Interested Categories</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {["Technology", "Business", "Research", "Arts"].map(category => (
                        <label key={category} className="flex items-center space-x-2 text-sm">
                          <input type="checkbox" className="rounded border-border" />
                          <span>{category}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="bio">Brief Bio (Optional)</Label>
                    <textarea 
                      id="bio"
                      placeholder="Tell us about yourself..."
                      className="w-full min-h-[100px] px-3 py-2 rounded-md border border-input bg-background"
                    />
                  </div>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="organizer" className="mt-6">
              {renderProgressBar()}
              
              {currentStep === 1 && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-center">Organization Details</h3>
                  <div className="space-y-2">
                    <Label htmlFor="org-name">Organization Name</Label>
                    <div className="relative">
                      <Building className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="org-name"
                        placeholder="Enter organization name"
                        className="pl-10"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="org-email">Organization Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="org-email"
                        type="email"
                        placeholder="Enter organization email"
                        className="pl-10"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="org-password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="org-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a strong password"
                        className="pl-10 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Add similar multi-step form for organizers */}
            </TabsContent>
          </Tabs>
          
          <div className="flex justify-between items-center mb-4">
            {currentStep > 1 && (
              <Button variant="outline" onClick={prevStep} className="flex items-center gap-2">
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>
            )}
            
            {currentStep < totalSteps ? (
              <Button onClick={nextStep} className="bg-gradient-primary hover:shadow-glow flex items-center gap-2 ml-auto">
                Next
                <ChevronRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button className="bg-gradient-primary hover:shadow-glow ml-auto">
                Create Account
              </Button>
            )}
          </div>
          
          <div className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="text-primary hover:underline font-medium">
              Sign in here
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Signup;