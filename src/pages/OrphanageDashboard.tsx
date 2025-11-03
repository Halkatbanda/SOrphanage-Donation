import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Package, Clock, CheckCircle, XCircle, Heart, MapPin, User, Phone, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";

const OrphanageDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data for bookings
  const bookings = [
    {
      id: 1,
      donationTitle: "Children's Books Collection",
      donor: "Sarah Johnson",
      donorPhone: "+1 (555) 123-4567",
      donorEmail: "sarah.j@email.com",
      quantity: 50,
      category: "Educational",
      status: "confirmed",
      bookedAt: "2024-01-25",
      scheduledPickup: "2024-01-30",
      location: "Downtown Community Center"
    },
    {
      id: 2,
      donationTitle: "Winter Clothes Bundle",
      donor: "Mike Chen",
      donorPhone: "+1 (555) 234-5678",
      donorEmail: "mike.chen@email.com",
      quantity: 25,
      category: "Clothing",
      status: "pending",
      bookedAt: "2024-01-26",
      scheduledPickup: "2024-02-01",
      location: "North District"
    },
    {
      id: 3,
      donationTitle: "Educational Toys & Games",
      donor: "Emma Davis",
      donorPhone: "+1 (555) 345-6789",
      donorEmail: "emma.davis@email.com",
      quantity: 15,
      category: "Recreation",
      status: "completed",
      bookedAt: "2024-01-20",
      scheduledPickup: "2024-01-28",
      location: "West Side"
    },
    {
      id: 4,
      donationTitle: "School Supplies Package",
      donor: "David Wilson",
      donorPhone: "+1 (555) 456-7890",
      donorEmail: "david.wilson@email.com",
      quantity: 100,
      category: "Educational",
      status: "cancelled",
      bookedAt: "2024-01-22",
      scheduledPickup: "2024-01-29",
      location: "East Community Hub"
    }
  ];

  const stats = {
    totalBookings: bookings.length,
    confirmedBookings: bookings.filter(b => b.status === "confirmed").length,
    pendingBookings: bookings.filter(b => b.status === "pending").length,
    completedBookings: bookings.filter(b => b.status === "completed").length
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "bg-success/10 text-success border-success/20";
      case "pending": return "bg-accent/10 text-accent border-accent/20";
      case "completed": return "bg-orphanage/10 text-orphanage border-orphanage/20";
      case "cancelled": return "bg-destructive/10 text-destructive border-destructive/20";
      default: return "bg-muted/10 text-muted-foreground border-muted/20";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed": return <CheckCircle className="h-4 w-4" />;
      case "pending": return <Clock className="h-4 w-4" />;
      case "completed": return <Heart className="h-4 w-4" />;
      case "cancelled": return <XCircle className="h-4 w-4" />;
      default: return <Package className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-orphanage/5 to-secondary/30">
      {/* Header */}
      <div className="bg-gradient-to-r from-orphanage to-orphanage/80 text-orphanage-foreground py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Orphanage Dashboard</h1>
              <p className="text-orphanage-foreground/80 mt-2">Manage your donation bookings and track deliveries.</p>
            </div>
            <Button 
              variant="secondary" 
              className="gap-2"
              onClick={() => navigate("/browse")}
            >
              <Package className="h-4 w-4" />
              Browse Donations
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="bookings">My Bookings</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-card to-secondary/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Bookings</CardTitle>
                  <div className="text-2xl font-bold">{stats.totalBookings}</div>
                </CardHeader>
              </Card>
              <Card className="bg-gradient-to-br from-card to-success/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Confirmed</CardTitle>
                  <div className="text-2xl font-bold text-success">{stats.confirmedBookings}</div>
                </CardHeader>
              </Card>
              <Card className="bg-gradient-to-br from-card to-accent/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
                  <div className="text-2xl font-bold text-accent">{stats.pendingBookings}</div>
                </CardHeader>
              </Card>
              <Card className="bg-gradient-to-br from-card to-orphanage/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
                  <div className="text-2xl font-bold text-orphanage">{stats.completedBookings}</div>
                </CardHeader>
              </Card>
            </div>

            {/* Recent Bookings */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Bookings</CardTitle>
                <CardDescription>Your latest donation bookings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {bookings.slice(0, 3).map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-orphanage/10 rounded-lg">
                          <Package className="h-5 w-5 text-orphanage" />
                        </div>
                        <div>
                          <h4 className="font-medium">{booking.donationTitle}</h4>
                          <p className="text-sm text-muted-foreground">
                            by {booking.donor} • {booking.category} • {booking.quantity} items
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(booking.status)}>
                          {getStatusIcon(booking.status)}
                          {booking.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common tasks and navigation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <Button 
                    onClick={() => navigate("/browse")} 
                    className="h-auto p-4 bg-orphanage hover:bg-orphanage/90"
                  >
                    <div className="text-center">
                      <Package className="h-8 w-8 mx-auto mb-2" />
                      <div className="font-medium">Browse Donations</div>
                      <div className="text-sm opacity-80">Find new donations</div>
                    </div>
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setActiveTab("bookings")} 
                    className="h-auto p-4"
                  >
                    <div className="text-center">
                      <Calendar className="h-8 w-8 mx-auto mb-2" />
                      <div className="font-medium">Manage Bookings</div>
                      <div className="text-sm opacity-80">View all bookings</div>
                    </div>
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => navigate("/profile")} 
                    className="h-auto p-4"
                  >
                    <div className="text-center">
                      <User className="h-8 w-8 mx-auto mb-2" />
                      <div className="font-medium">Update Profile</div>
                      <div className="text-sm opacity-80">Edit organization info</div>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings" className="space-y-6">
            <div className="grid gap-6">
              {bookings.filter(b => b.status !== "completed" && b.status !== "cancelled").map((booking) => (
                <Card key={booking.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {booking.donationTitle}
                          <Badge className={getStatusColor(booking.status)}>
                            {getStatusIcon(booking.status)}
                            {booking.status}
                          </Badge>
                        </CardTitle>
                        <CardDescription>{booking.category} • {booking.quantity} items</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <User className="h-4 w-4" />
                          <span className="font-medium">Donor:</span>
                          <span>{booking.donor}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="h-4 w-4" />
                          <span className="font-medium">Phone:</span>
                          <span>{booking.donorPhone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Mail className="h-4 w-4" />
                          <span className="font-medium">Email:</span>
                          <span>{booking.donorEmail}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="h-4 w-4" />
                          <span className="font-medium">Location:</span>
                          <span>{booking.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="h-4 w-4" />
                          <span className="font-medium">Booked:</span>
                          <span>{new Date(booking.bookedAt).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4" />
                          <span className="font-medium">Pickup:</span>
                          <span>{new Date(booking.scheduledPickup).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" size="sm">
                        Contact Donor
                      </Button>
                      <Button variant="outline" size="sm">
                        Reschedule
                      </Button>
                      <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                        Cancel Booking
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <div className="grid gap-6">
              {bookings.filter(b => b.status === "completed" || b.status === "cancelled").map((booking) => (
                <Card key={booking.id} className="opacity-75">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {booking.donationTitle}
                          <Badge className={getStatusColor(booking.status)}>
                            {getStatusIcon(booking.status)}
                            {booking.status}
                          </Badge>
                        </CardTitle>
                        <CardDescription>{booking.category} • {booking.quantity} items • by {booking.donor}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Booked: {new Date(booking.bookedAt).toLocaleDateString()}</span>
                      <span>Pickup: {new Date(booking.scheduledPickup).toLocaleDateString()}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default OrphanageDashboard;