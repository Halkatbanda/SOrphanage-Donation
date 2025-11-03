import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Users, Package, Shield, AlertTriangle, CheckCircle, XCircle, Clock, Search, Eye, UserCheck, UserX } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AdminDashboard = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");

  // Mock data for pending users
  const pendingUsers = [
    {
      id: 1,
      name: "Rainbow Children's Home",
      email: "contact@rainbowchildren.org",
      role: "orphanage",
      registeredAt: "2024-01-25",
      phone: "+1 (555) 123-4567",
      address: "123 Hope Street, Downtown",
      documents: ["registration_cert.pdf", "tax_exempt.pdf"]
    },
    {
      id: 2,
      name: "John Smith",
      email: "john.smith@email.com",
      role: "donor",
      registeredAt: "2024-01-26",
      phone: "+1 (555) 234-5678",
      address: "456 Giving Lane, Suburbs",
      documents: ["id_verification.pdf"]
    }
  ];

  // Mock data for pending donations
  const pendingDonations = [
    {
      id: 1,
      title: "Computer Equipment Bundle",
      donor: "Tech Solutions Inc.",
      category: "Electronics",
      quantity: 10,
      condition: "Refurbished",
      submittedAt: "2024-01-24",
      description: "Desktop computers, keyboards, and mice for educational purposes",
      estimatedValue: "$2,500"
    },
    {
      id: 2,
      title: "Medical Supplies Kit",
      donor: "Dr. Amanda Rodriguez",
      category: "Medical",
      quantity: 5,
      condition: "New",
      submittedAt: "2024-01-25",
      description: "First aid kits and basic medical supplies",
      estimatedValue: "$300"
    }
  ];

  // Mock data for reported issues
  const reportedIssues = [
    {
      id: 1,
      type: "User Report",
      reporter: "Safe Haven Orphanage",
      subject: "Suspicious donor behavior",
      severity: "high",
      submittedAt: "2024-01-23",
      status: "investigating"
    },
    {
      id: 2,
      type: "Donation Issue",
      reporter: "Maria Garcia",
      subject: "Items not as described",
      severity: "medium",
      submittedAt: "2024-01-24",
      status: "pending"
    }
  ];

  const stats = {
    totalUsers: 1248,
    pendingUsers: pendingUsers.length,
    totalDonations: 856,
    pendingDonations: pendingDonations.length,
    activeReports: reportedIssues.length,
    resolvedIssues: 45
  };

  const handleApproveUser = (userId: number, userName: string) => {
    toast({
      title: "User Approved",
      description: `${userName} has been approved and can now access the platform.`,
    });
  };

  const handleRejectUser = (userId: number, userName: string) => {
    toast({
      title: "User Rejected",
      description: `${userName}'s registration has been rejected.`,
      variant: "destructive"
    });
  };

  const handleApproveDonation = (donationId: number, donationTitle: string) => {
    toast({
      title: "Donation Approved",
      description: `"${donationTitle}" has been approved and is now visible to orphanages.`,
    });
  };

  const handleRejectDonation = (donationId: number, donationTitle: string) => {
    toast({
      title: "Donation Rejected",
      description: `"${donationTitle}" has been rejected.`,
      variant: "destructive"
    });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "bg-destructive/10 text-destructive border-destructive/20";
      case "medium": return "bg-accent/10 text-accent border-accent/20";
      case "low": return "bg-success/10 text-success border-success/20";
      default: return "bg-muted/10 text-muted-foreground border-muted/20";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-admin/5 to-secondary/30">
      {/* Header */}
      <div className="bg-gradient-to-r from-admin to-admin/80 text-admin-foreground py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-admin-foreground/80 mt-2">Manage users, donations, and platform security.</p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" className="gap-2">
                <AlertTriangle className="h-4 w-4" />
                {reportedIssues.length} Reports
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="donations">Donations</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
              <Card className="bg-gradient-to-br from-card to-secondary/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Total Users
                  </CardTitle>
                  <div className="text-2xl font-bold">{stats.totalUsers}</div>
                </CardHeader>
              </Card>
              <Card className="bg-gradient-to-br from-card to-accent/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Pending Users</CardTitle>
                  <div className="text-2xl font-bold text-accent">{stats.pendingUsers}</div>
                </CardHeader>
              </Card>
              <Card className="bg-gradient-to-br from-card to-success/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <Package className="h-4 w-4" />
                    Total Donations
                  </CardTitle>
                  <div className="text-2xl font-bold text-success">{stats.totalDonations}</div>
                </CardHeader>
              </Card>
              <Card className="bg-gradient-to-br from-card to-accent/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Pending Donations</CardTitle>
                  <div className="text-2xl font-bold text-accent">{stats.pendingDonations}</div>
                </CardHeader>
              </Card>
              <Card className="bg-gradient-to-br from-card to-destructive/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Active Reports</CardTitle>
                  <div className="text-2xl font-bold text-destructive">{stats.activeReports}</div>
                </CardHeader>
              </Card>
              <Card className="bg-gradient-to-br from-card to-success/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Resolved Issues</CardTitle>
                  <div className="text-2xl font-bold text-success">{stats.resolvedIssues}</div>
                </CardHeader>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Pending User Approvals</CardTitle>
                  <CardDescription>Users waiting for verification</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {pendingUsers.slice(0, 3).map((user) => (
                      <div key={user.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{user.name}</h4>
                          <p className="text-sm text-muted-foreground">{user.role} • {user.email}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => handleApproveUser(user.id, user.name)}>
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleRejectUser(user.id, user.name)}>
                            <XCircle className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Reports</CardTitle>
                  <CardDescription>Issues requiring attention</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {reportedIssues.slice(0, 3).map((issue) => (
                      <div key={issue.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{issue.subject}</h4>
                          <p className="text-sm text-muted-foreground">{issue.type} • {issue.reporter}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getSeverityColor(issue.severity)}>
                            {issue.severity}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="donor">Donors</SelectItem>
                  <SelectItem value="orphanage">Orphanages</SelectItem>
                  <SelectItem value="admin">Admins</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-6">
              {pendingUsers.map((user) => (
                <Card key={user.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {user.name}
                          <Badge variant="secondary" className="capitalize">{user.role}</Badge>
                          <Badge className="bg-accent/10 text-accent border-accent/20">
                            <Clock className="h-3 w-3 mr-1" />
                            Pending
                          </Badge>
                        </CardTitle>
                        <CardDescription>{user.email}</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>User Details: {user.name}</DialogTitle>
                              <DialogDescription>Review user information and documents</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <h4 className="font-medium mb-2">Basic Information</h4>
                                  <div className="space-y-2 text-sm">
                                    <div><span className="font-medium">Email:</span> {user.email}</div>
                                    <div><span className="font-medium">Phone:</span> {user.phone}</div>
                                    <div><span className="font-medium">Role:</span> {user.role}</div>
                                    <div><span className="font-medium">Registered:</span> {new Date(user.registeredAt).toLocaleDateString()}</div>
                                  </div>
                                </div>
                                <div>
                                  <h4 className="font-medium mb-2">Address</h4>
                                  <p className="text-sm">{user.address}</p>
                                  
                                  <h4 className="font-medium mb-2 mt-4">Documents</h4>
                                  <div className="space-y-1">
                                    {user.documents.map((doc, index) => (
                                      <div key={index} className="text-sm text-blue-600 hover:underline cursor-pointer">
                                        📄 {doc}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                              <div className="flex justify-end gap-2 pt-4">
                                <Button 
                                  variant="outline" 
                                  onClick={() => handleRejectUser(user.id, user.name)}
                                  className="text-destructive hover:text-destructive"
                                >
                                  <UserX className="h-4 w-4 mr-2" />
                                  Reject
                                </Button>
                                <Button 
                                  onClick={() => handleApproveUser(user.id, user.name)}
                                  className="bg-admin hover:bg-admin/90"
                                >
                                  <UserCheck className="h-4 w-4 mr-2" />
                                  Approve
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button 
                          size="sm" 
                          onClick={() => handleApproveUser(user.id, user.name)}
                          className="bg-admin hover:bg-admin/90"
                        >
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleRejectUser(user.id, user.name)}
                        >
                          <XCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div><span className="font-medium">Phone:</span> {user.phone}</div>
                      <div><span className="font-medium">Registered:</span> {new Date(user.registeredAt).toLocaleDateString()}</div>
                      <div className="col-span-2"><span className="font-medium">Address:</span> {user.address}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Donations Tab */}
          <TabsContent value="donations" className="space-y-6">
            <div className="grid gap-6">
              {pendingDonations.map((donation) => (
                <Card key={donation.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {donation.title}
                          <Badge className="bg-accent/10 text-accent border-accent/20">
                            <Clock className="h-3 w-3 mr-1" />
                            Pending Review
                          </Badge>
                        </CardTitle>
                        <CardDescription>by {donation.donor} • {donation.category}</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          onClick={() => handleApproveDonation(donation.id, donation.title)}
                          className="bg-admin hover:bg-admin/90"
                        >
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleRejectDonation(donation.id, donation.title)}
                        >
                          <XCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm">{donation.description}</p>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div><span className="font-medium">Quantity:</span> {donation.quantity} items</div>
                        <div><span className="font-medium">Condition:</span> {donation.condition}</div>
                        <div><span className="font-medium">Est. Value:</span> {donation.estimatedValue}</div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Submitted: {new Date(donation.submittedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="grid gap-6">
              {reportedIssues.map((issue) => (
                <Card key={issue.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {issue.subject}
                          <Badge className={getSeverityColor(issue.severity)}>
                            {issue.severity}
                          </Badge>
                        </CardTitle>
                        <CardDescription>{issue.type} • Reported by {issue.reporter}</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" className="bg-admin hover:bg-admin/90">
                          Investigate
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm text-muted-foreground">
                      Submitted: {new Date(issue.submittedAt).toLocaleDateString()} • Status: {issue.status}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Platform Growth</CardTitle>
                  <CardDescription>User registration trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>New Users (This Month)</span>
                      <span className="font-semibold">127</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Donors</span>
                      <span className="font-semibold">856</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Orphanages</span>
                      <span className="font-semibold">392</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Growth Rate</span>
                      <span className="font-semibold text-success">+12.5%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Donation Activity</CardTitle>
                  <CardDescription>Platform donation metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Total Donations</span>
                      <span className="font-semibold">856</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Successful Matches</span>
                      <span className="font-semibold">623</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Success Rate</span>
                      <span className="font-semibold text-success">72.8%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Avg. Processing Time</span>
                      <span className="font-semibold">2.3 days</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;