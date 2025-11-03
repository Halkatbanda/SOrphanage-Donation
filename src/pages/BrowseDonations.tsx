import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Search, Filter, MapPin, Calendar, Package, Heart, Eye, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
// 1. UPDATED IMPORTS: Bring in necessary Firebase modules
import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously, signInWithCustomToken } from "firebase/auth";
import { 
  getFirestore, 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  addDoc, 
  serverTimestamp 
} from "firebase/firestore";
import { useAuth } from "@/contexts/AuthContext";
import { db } from '@/lib/firebase'; // Assuming your Firestore instance
import { doc, getDoc, updateDoc } from 'firebase/firestore';

// Interface for type safety and clarity, assuming donation IDs are strings
interface Donation {
  id: string;
  title: string;
  description: string;
  category: string;
  status: string;
  location: string;
  quantity: number;
  condition: string;
  views: number;
  interested: number;
  createdAt: string;
  donorEmail: string;
  // CRITICAL: Assuming this field exists for the booking logic
  donorId: string; 
}

const BrowseDonations = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  // Get current user for booking requests
  const { user } = useAuth(); // Use authLoading state
  
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  // Set donations type to use the interface
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);


  // Fetch donations from Firebase
  useEffect(() => {
   

    // The query uses orderBy, which might require a composite index if combined with other filters.
    // Ensure you create the required index if you encounter the Firebase error.
    const q = query(collection(db, "donations"), orderBy("createdAt", "desc"));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const donationsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        // Convert Firebase Timestamp to JS Date string if it exists
        createdAt: doc.data().createdAt?.toDate()?.toISOString() || new Date().toISOString(),
      })) as Donation[]; // Cast to the defined interface
      setDonations(donationsData);
      setLoading(false);
    }, (error) => {
      // Log the error (often a permissions issue)
      console.error("Error fetching donations:", error);
      toast({
        title: "Error",
        description: "Failed to load donations. Check database connection and rules.",
        variant: "destructive",
      });
      setLoading(false);
    });

    return () => unsubscribe();
  }, [toast]); // Dependency on authLoading ensures data fetching starts only after sign-in attempt

  // UPDATED handleBookDonation to write to Firestore
  const handleBookDonation = async (
    donationId: string, 
    donationTitle: string,
    donorId: string // The ID of the user who owns the donation
  ) => {
    // 1. Check if the user is authenticated (should be guaranteed by useAuth)
    if (!user) {
        toast({
            title: "Login Required",
            description: "Please log in to submit a booking request.",
            variant: "destructive",
        });
        navigate("/login"); 
        return;
    }
    
    // 2. Check that the required donorId is present (Fix from previous iteration)
    if (!donorId) {
        console.error("Booking Error: donorId is missing on the donation document.");
        toast({
            title: "Booking Failed",
            description: "Cannot process request: The donation is missing owner information.",
            variant: "destructive",
        });
        return;
    }

    // 3. Prevent users from booking their own donation
    if (user.uid === donorId) {
        toast({
            title: "Action Forbidden",
            description: "You cannot book your own posted donation.",
            variant: "destructive",
        });
        return;
    }

    try {
        // Construct the collection path according to Firestore rules for public data
        // Assuming bookings are public artifacts: /artifacts/{appId}/public/data/bookings
        const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
        const collectionPath = `artifacts/${appId}/public/data/bookings`;
        
        const bookingData = {
            donationId: donationId,
            donationTitle: donationTitle,
            requesterId: user.uid, // The person making the request
            donorId: donorId,       // The person who needs to fulfill the request
            status: 'pending',      // Initial status
            bookedAt: serverTimestamp(),
        };

        // 4. Write the booking request to the public collection path
        await addDoc(collection(db, collectionPath), bookingData);

        toast({
            title: "Booking Request Sent! 📬",
            description: `Your booking request for "${donationTitle}" has been successfully submitted to the donor. They will contact you shortly.`,
        });
        
        // Close the dialog on successful submission
        setIsDialogOpen(false); 

    } catch (error) {
        // Log the permission error for debugging
        console.error("Error creating booking request: ", error);
        toast({
            title: "Booking Failed: Permission Denied",
            description: "Request failed. Check your database security rules for 'bookings' collection.",
            variant: "destructive",
        });
    }
  };


  const filteredDonations = donations.filter(donation => {
    const matchesSearch = donation.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          donation.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || donation.category === selectedCategory;
    const matchesStatus = !selectedStatus || donation.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categories = ["Educational", "Clothing", "Food", "Recreation", "Medical", "Electronics"];

  // Changed donationId type to string for Firestore ID
  const handleViewDetails = (donationId: string) => {
    navigate(`/donation/${donationId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-orphanage/5 to-secondary/30">
      {/* Header */}
      <div className="bg-gradient-to-r from-orphanage to-orphanage/80 text-orphanage-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Browse Available Donations</h1>
            <p className="text-xl text-orphanage-foreground/80 max-w-3xl mx-auto">
              Discover donations from generous community members and book items that your orphanage needs.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search donations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              {categories.map(category => (
                <SelectItem key={category} value={category}>{category}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            More Filters
          </Button>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredDonations.length} donation{filteredDonations.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Loading State */}
        {(loading || authLoading) && (
          <div className="text-center py-12">
            <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4 animate-pulse" />
            <p className="text-muted-foreground">Loading donations...</p>
          </div>
        )}

        {/* Donations Grid */}
        {!loading && !authLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDonations.map((donation) => (
            <Card key={donation.id} className="hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-muted rounded-t-lg flex items-center justify-center">
                <Package className="h-12 w-12 text-muted-foreground" />
              </div>
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <Badge variant="secondary">{donation.category}</Badge>
                  {/* Basic Status display: should dynamically change based on donation.status */}
                  <Badge className="bg-success/10 text-success border-success/20">
                    Available
                  </Badge> 
                </div>
                <CardTitle className="text-lg">{donation.title}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {donation.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Quantity:</span>
                  <span className="font-medium">{donation.quantity} items</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Condition:</span>
                  <span className="font-medium">{donation.condition}</span>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{donation.location}</span>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="h-4 w-4" />
                  <span>by {donation.donorEmail || "Anonymous"}</span>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    <span>{donation.views || 0}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="h-4 w-4" />
                    <span>{donation.interested || 0}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(donation.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => handleViewDetails(donation.id)}
                  >
                    View Details
                  </Button>
                  
                  {/* Dialog for Booking */}
                  <Dialog onOpenChange={setIsDialogOpen} open={isDialogOpen}>
                    <DialogTrigger asChild>
                      {/* Disable Book Now if user is not logged in or if it's their own donation */}
                      <Button 
                        size="sm" 
                        className="flex-1 bg-orphanage hover:bg-orphanage/90"
                        disabled={!user || user.uid === donation.donorId}
                      >
                        Book Now
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Book Donation</DialogTitle>
                        <DialogDescription>
                          Send a booking request for "{donation.title}" to the donor.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="p-4 bg-muted/50 rounded-lg">
                          <h4 className="font-medium mb-2">{donation.title}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{donation.description}</p>
                          <div className="text-sm">
                            <span className="font-medium">Location:</span> {donation.location}
                          </div>
                        </div>
                        <div className="flex justify-end gap-2">
                          <Button 
                            // Call with donorId and string ID
                            onClick={() => handleBookDonation(donation.id, donation.title, donation.donorId)} 
                            className="bg-orphanage hover:bg-orphanage/90"
                          >
                            Confirm Booking
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
            ))}
          </div>
        )}

        {!loading && filteredDonations.length === 0 && (
          <div className="text-center py-12">
            <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No donations found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or check back later for new donations.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowseDonations;
