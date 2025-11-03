import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, MapPin, Calendar, Package, User, Phone, Mail, Heart, Eye, Share2, Flag, Camera } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const DonationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("details");

  // Mock donation data - in real app, this would be fetched based on ID
  const donation = {
    id: parseInt(id || "1"),
    title: "Children's Books Collection",
    description: "A wonderful collection of educational books for children ages 5-12. This collection includes various genres such as adventure stories, educational materials, picture books, and activity books. All books are in excellent condition and have been carefully curated to provide both entertainment and learning opportunities for young minds. Perfect for orphanages looking to build or expand their library.",
    category: "Educational",
    quantity: 50,
    condition: "Like New",
    location: "Downtown Community Center, 123 Main St, New York, NY 10001",
    donor: {
      name: "Sarah Johnson",
      avatar: "/placeholder.svg",
      phone: "+1 (555) 123-4567",
      email: "sarah.j@email.com",
      joinedDate: "2023-01-15",
      totalDonations: 12,
      rating: 4.9,
      bio: "Passionate educator and mother of three. I believe every child deserves access to quality books and educational materials."
    },
    createdAt: "2024-01-15",
    status: "approved",
    views: 67,
    interested: 12,
    images: [
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg"
    ],
    tags: ["Educational", "Books", "Children", "Learning"],
    estimatedValue: "$750",
    pickupInstructions: "Available for pickup Monday-Friday, 9 AM - 5 PM. Please call ahead to schedule. Parking available on-site.",
    specialRequirements: "Please bring boxes or bags for transport. Books are organized by age group and will be ready for pickup.",
    availability: "Available until March 31, 2024"
  };

  const handleBookDonation = () => {
    toast({
      title: "Booking Request Sent!",
      description: `Your booking request for "${donation.title}" has been sent to ${donation.donor.name}.`,
    });
  };

  const handleContactDonor = () => {
    toast({
      title: "Contact Information Shared",
      description: "The donor's contact information has been made available to you.",
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: donation.title,
        text: donation.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link Copied",
        description: "Donation link has been copied to clipboard.",
      });
    }
  };

  const handleReport = () => {
    toast({
      title: "Report Submitted",
      description: "Thank you for reporting. We'll review this donation shortly.",
      variant: "destructive"
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-muted/20">
      {/* Header */}
      <div className="bg-card border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => navigate(-1)}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-bold">{donation.title}</h1>
                <Badge className="bg-success/10 text-success border-success/20">
                  Available
                </Badge>
              </div>
              <p className="text-muted-foreground">
                by {donation.donor.name} • {donation.category} • {donation.quantity} items
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleShare} className="gap-2">
                <Share2 className="h-4 w-4" />
                Share
              </Button>
              <Button variant="outline" size="sm" onClick={handleReport} className="gap-2">
                <Flag className="h-4 w-4" />
                Report
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card>
              <CardContent className="p-0">
                <div className="aspect-video bg-muted rounded-t-lg flex items-center justify-center">
                  <div className="text-center">
                    <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">Donation Images</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="location">Location</TabsTrigger>
                <TabsTrigger value="donor">Donor Info</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Description</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {donation.description}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <span className="font-medium">Quantity:</span>
                        <span className="ml-2">{donation.quantity} items</span>
                      </div>
                      <div>
                        <span className="font-medium">Condition:</span>
                        <span className="ml-2">{donation.condition}</span>
                      </div>
                      <div>
                        <span className="font-medium">Estimated Value:</span>
                        <span className="ml-2">{donation.estimatedValue}</span>
                      </div>
                      <div>
                        <span className="font-medium">Available Until:</span>
                        <span className="ml-2">{donation.availability}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {donation.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Pickup Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Instructions</h4>
                      <p className="text-muted-foreground">{donation.pickupInstructions}</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Special Requirements</h4>
                      <p className="text-muted-foreground">{donation.specialRequirements}</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="location" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      Pickup Location
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <p className="font-medium mb-2">{donation.location}</p>
                        <p className="text-sm text-muted-foreground">
                          Please call ahead to schedule pickup. Parking available on-site.
                        </p>
                      </div>
                      
                      <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                        <div className="text-center">
                          <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                          <p className="text-muted-foreground">Interactive Map</p>
                        </div>
                      </div>

                      <Button className="w-full">
                        Get Directions
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="donor" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      About the Donor
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-start gap-4 mb-4">
                      <Avatar className="w-16 h-16">
                        <AvatarImage src={donation.donor.avatar} alt={donation.donor.name} />
                        <AvatarFallback className="text-lg font-bold">
                          {donation.donor.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold">{donation.donor.name}</h3>
                        <p className="text-muted-foreground mb-2">{donation.donor.bio}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Member since {new Date(donation.donor.joinedDate).toLocaleDateString()}</span>
                          <span>•</span>
                          <span>{donation.donor.totalDonations} donations</span>
                          <span>•</span>
                          <span>⭐ {donation.donor.rating} rating</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" onClick={handleContactDonor} className="flex-1 gap-2">
                        <Phone className="h-4 w-4" />
                        Contact
                      </Button>
                      <Button variant="outline" className="flex-1 gap-2">
                        <Mail className="h-4 w-4" />
                        Message
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Action Card */}
            <Card>
              <CardHeader>
                <CardTitle>Book This Donation</CardTitle>
                <CardDescription>
                  Send a booking request to the donor
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Quantity:</span>
                    <span className="font-medium">{donation.quantity} items</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Estimated Value:</span>
                    <span className="font-medium">{donation.estimatedValue}</span>
                  </div>
                </div>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full bg-orphanage hover:bg-orphanage/90">
                      Book Donation
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Confirm Booking</DialogTitle>
                      <DialogDescription>
                        Are you sure you want to book "{donation.title}"?
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <h4 className="font-medium mb-2">{donation.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          {donation.quantity} items • {donation.condition}
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Donor:</span> {donation.donor.name}
                        </p>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button onClick={handleBookDonation} className="bg-orphanage hover:bg-orphanage/90">
                          Confirm Booking
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>

                <Button variant="outline" className="w-full gap-2">
                  <Heart className="h-4 w-4" />
                  Save for Later
                </Button>
              </CardContent>
            </Card>

            {/* Stats Card */}
            <Card>
              <CardHeader>
                <CardTitle>Donation Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Views</span>
                    </div>
                    <span className="font-medium">{donation.views}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Heart className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Interested</span>
                    </div>
                    <span className="font-medium">{donation.interested}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Posted</span>
                    </div>
                    <span className="font-medium">{new Date(donation.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Similar Donations */}
            <Card>
              <CardHeader>
                <CardTitle>Similar Donations</CardTitle>
                <CardDescription>You might also be interested in</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[1, 2].map((item) => (
                    <div key={item} className="flex gap-3 p-3 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                      <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                        <Package className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">Educational Supplies</h4>
                        <p className="text-xs text-muted-foreground">by John Smith</p>
                        <div className="text-xs text-muted-foreground">25 items • Good condition</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationDetails;