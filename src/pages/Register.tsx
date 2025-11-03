import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { Heart, UserPlus, Mail, Lock, User, Phone, MapPin, Building, AlertCircle, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { signup } = useAuth();
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get("role") || "donor";
  const [activeTab, setActiveTab] = useState(initialRole);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    address: "",
    organizationName: "",
    description: "",
    registrationNumber: ""
  });

  useEffect(() => {
    if (searchParams.get("role")) {
      setActiveTab(searchParams.get("role") || "donor");
    }
  }, [searchParams]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "Passwords do not match. Please try again.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);

    try {
      const additionalData: any = {
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
      };

      if (activeTab === "orphanage") {
        additionalData.organizationName = formData.organizationName;
        additionalData.description = formData.description;
        additionalData.registrationNumber = formData.registrationNumber;
      }

      await signup(formData.email, formData.password, activeTab, additionalData);

      toast({
        title: "Registration Successful!",
        description: `Your ${activeTab} account has been created. Redirecting...`,
      });

      setTimeout(() => {
        if (activeTab === "donor") {
          navigate("/donor-dashboard");
        } else {
          navigate("/orphanage-dashboard");
        }
      }, 500);
    } catch (error: any) {
      toast({
        title: "Registration Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const roleConfigs = {
    donor: {
      title: "Register as Donor",
      description: "Join as a donor to share your donations with orphanages",
      color: "donor",
      gradient: "from-donor to-donor/80",
      icon: Heart
    },
    orphanage: {
      title: "Register as Orphanage", 
      description: "Register your orphanage to receive donations",
      color: "orphanage",
      gradient: "from-orphanage to-orphanage/80",
      icon: Building
    }
  };

  const currentConfig = roleConfigs[activeTab as keyof typeof roleConfigs];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-accent/20 py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-r from-primary to-accent p-3 rounded-xl">
              <Heart className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-2xl font-bold">Join DonateConnect</h1>
          <p className="text-muted-foreground">Create your account to start making a difference</p>
        </div>

        <Card className="border-0 shadow-lg">
          <CardHeader className="space-y-1">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="donor">Donor</TabsTrigger>
                <TabsTrigger value="orphanage">Orphanage</TabsTrigger>
              </TabsList>
              
              <div className="mt-4 text-center">
                <CardTitle className="text-xl flex items-center justify-center gap-2">
                  <currentConfig.icon className="h-5 w-5" />
                  {currentConfig.title}
                </CardTitle>
                <CardDescription className="mt-2">{currentConfig.description}</CardDescription>
              </div>

              <TabsContent value={activeTab} className="mt-6">
                <form onSubmit={handleRegister} className="space-y-4">
                  {/* Basic Information */}
                  <div className="space-y-2">
                    <Label htmlFor="name">{activeTab === "orphanage" ? "Contact Person Name" : "Full Name"}</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="name"
                        name="name"
                        placeholder="Enter your full name"
                        className="pl-10"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        className="pl-10"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        name="phone"
                        placeholder="Enter your phone number"
                        className="pl-10"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="address"
                        name="address"
                        placeholder="Enter your address"
                        className="pl-10"
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  {/* Orphanage-specific fields */}
                  {activeTab === "orphanage" && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="organizationName">Orphanage Name</Label>
                        <div className="relative">
                          <Building className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="organizationName"
                            name="organizationName"
                            placeholder="Enter orphanage name"
                            className="pl-10"
                            value={formData.organizationName}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="registrationNumber">Registration Number</Label>
                        <div className="relative">
                          <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="registrationNumber"
                            name="registrationNumber"
                            placeholder="Official registration number"
                            className="pl-10"
                            value={formData.registrationNumber}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                          id="description"
                          name="description"
                          placeholder="Tell us about your orphanage and the children you care for..."
                          value={formData.description}
                          onChange={handleInputChange}
                          rows={3}
                          required
                        />
                      </div>
                    </>
                  )}

                  {/* Password fields */}
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Create a password"
                        className="pl-10"
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        placeholder="Confirm your password"
                        className="pl-10"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className={`w-full bg-gradient-to-r ${currentConfig.gradient} hover:opacity-90 transition-opacity`}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        Creating account...
                      </>
                    ) : (
                      <>
                        <UserPlus className="mr-2 h-4 w-4" />
                        Create Account
                      </>
                    )}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardHeader>
        </Card>

        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="text-primary hover:underline font-medium">
              Sign in here
            </Link>
          </p>
        </div>


      </div>
    </div>
  );
};

export default Register;