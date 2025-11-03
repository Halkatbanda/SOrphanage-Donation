import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { User, Mail, Phone, MapPin, Shield, Bell, Camera, Save, Key, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// --- MOCK FIREBASE IMPORTS (Replace with your actual imports) ---
// NOTE: You must replace these mock imports with your actual firebase context and functions.
import { useAuth } from "@/contexts/AuthContext";
import { db } from '@/lib/firebase'; // Assuming your Firestore instance
import { doc, getDoc, updateDoc,deleteDoc } from 'firebase/firestore'; 
import { updatePassword, EmailAuthProvider, reauthenticateWithCredential, deleteUser } from 'firebase/auth'; // For security tab
// -----------------------------------------------------------------

// Define the shcollectionPathpe of your profile data in Firestore
interface UserProfileData {
  name: string;
  email: string;
  phone: string;
  address: string;
  bio: string;
  role: string;
  joinedDate: string; // ISO string for date
  verified: boolean;
  // Add notification/preference fields if stored in the main user doc
  emailNotifications: boolean;
  pushNotifications: boolean;
  donationUpdates: boolean;
  weeklyDigest: boolean;
  marketingEmails: boolean;
}

const initialProfileState: UserProfileData = {
  name: "",
  email: "",
  phone: "",
  address: "",
  bio: "",
  role: "",
  joinedDate: new Date().toISOString(),
  verified: false,
  emailNotifications: true,
  pushNotifications: false,
  donationUpdates: true,
  weeklyDigest: true,
  marketingEmails: false
};

const Profile = () => {
  const { toast } = useToast();
  const { user } = useAuth(); // Get authenticated user and loading state
  
  const [activeTab, setActiveTab] = useState("profile");
  const [userProfile, setUserProfile] = useState<UserProfileData>(initialProfileState);
  const [isSaving, setIsSaving] = useState(false);
  const [loading, setLoading] = useState(true); // Tracks initial data load

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  // 1. DATA FETCHING (GET)
  useEffect(() => {
    const fetchProfileData = async () => {
      if (user?.uid) {
        try {
          setLoading(true);
          const userDocRef = doc(db, 'users', user.uid);
          const docSnap = await getDoc(userDocRef);

          if (docSnap.exists()) {
            const data = docSnap.data() as UserProfileData;
            setUserProfile({
              ...initialProfileState, // Use initial state as fallback
              ...data,
              // Ensure fields for notifications and profile are correctly set,
              // falling back to defaults if not in Firestore
              name: data.name || user.displayName || '',
              email: data.email || user.email || '',
              // Separate out notification settings if they were part of the profile doc
              emailNotifications: data.emailNotifications ?? initialProfileState.emailNotifications,
              pushNotifications: data.pushNotifications ?? initialProfileState.pushNotifications,
              donationUpdates: data.donationUpdates ?? initialProfileState.donationUpdates,
              weeklyDigest: data.weeklyDigest ?? initialProfileState.weeklyDigest,
              marketingEmails: data.marketingEmails ?? initialProfileState.marketingEmails,
            });
          }
        } catch (error) {
          console.error("Error fetching user profile:", error);
          toast({
            title: "Error Loading Data",
            description: "Could not fetch your profile details. Check console for error.",
            variant: "destructive",
          });
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false); // No user, stop loading
      }
    };

    fetchProfileData();
  }, [user?.uid]); // Refetch when the user ID changes

  // 2. PROFILE UPDATE (PUT/PATCH)
  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.uid) return;

    try {
      setIsSaving(true);
      const userDocRef = doc(db, 'users', user.uid);
      
      // Update Firestore document with only the profile-specific fields
      await updateDoc(userDocRef, {
        name: userProfile.name,
        phone: userProfile.phone,
        address: userProfile.address,
        bio: userProfile.bio,
        // email is usually updated via Firebase Auth methods, not Firestore doc
      });

      toast({
        title: "Profile Updated ✨",
        description: "Your personal information has been saved successfully.",
      });
    } catch (error) {
      console.error("Error updating profile:", error);
      toast({
        title: "Update Failed",
        description: "There was an error saving your profile changes.",
        variant: "destructive"
      });
    } finally {
      setIsSaving(false);
    }
  };

  // 3. PASSWORD CHANGE (FIREBASE AUTH)
  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    const { currentPassword, newPassword, confirmPassword } = passwordData;

    if (newPassword !== confirmPassword) {
      return toast({
        title: "Password Mismatch",
        description: "New password and confirmation don't match.",
        variant: "destructive"
      });
    }
    
    // Firebase requires re-authentication before sensitive changes
    try {
      setIsSaving(true);
      const credential = EmailAuthProvider.credential(user.email!, currentPassword);
      
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, newPassword);

      toast({
        title: "Password Changed 🔑",
        description: "Your password has been updated successfully.",
      });
      setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error: any) {
      console.error("Error changing password:", error);
      let errorMessage = "An unexpected error occurred.";
      if (error.code === 'auth/wrong-password') {
        errorMessage = "The current password you entered is incorrect.";
      } else if (error.code === 'auth/weak-password') {
        errorMessage = "The new password is too weak. Please choose a stronger one.";
      } else if (error.code === 'auth/requires-recent-login') {
        errorMessage = "Please log out and log back in to change your password.";
      }

      toast({
        title: "Password Change Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  // 4. NOTIFICATION UPDATE (PATCH)
  const handleNotificationChange = async (key: keyof UserProfileData, value: boolean) => {
    if (!user?.uid) return;
    
    // Optimistic Update
    setUserProfile(prev => ({
      ...prev,
      [key]: value
    }));

    try {
      const userDocRef = doc(db, 'users', user.uid);
      // Update only the specific field in Firestore
      await updateDoc(userDocRef, {
        [key]: value
      });
      
      toast({
        title: "Settings Updated",
        description: "Your notification preferences have been saved.",
      });
    } catch (error) {
      console.error("Error updating notifications:", error);
      // Rollback on failure
      setUserProfile(prev => ({
        ...prev,
        [key]: !value // Revert the switch state
      }));
      toast({
        title: "Update Failed",
        description: "Could not save notification preferences.",
        variant: "destructive"
      });
    }
  };

  // 5. ACCOUNT DELETION (FIREBASE AUTH)
  const handleDeleteAccount = async () => {
    if (!user) return;

    // A real app would show a modal for confirmation and require password re-entry
    const confirmed = window.confirm("Are you ABSOLUTELY sure you want to delete your account? This is irreversible.");
    if (!confirmed) return;

    try {
        await deleteUser(user);
        // Clean up Firestore data (optional, but good practice)
        await deleteDoc(doc(db, 'users', user.uid));
        
        toast({
            title: "Account Deleted 👋",
            description: "Your account and associated data have been permanently removed.",
            variant: "destructive"
        });
        // The AuthContext should automatically handle the logout state
    } catch (error: any) {
        console.error("Error deleting account:", error);
        let errorMessage = "Failed to delete account.";
        if (error.code === 'auth/requires-recent-login') {
          errorMessage = "Please log out and log back in before attempting to delete your account.";
        }
        toast({
            title: "Deletion Failed",
            description: errorMessage,
            variant: "destructive"
        });
    }
  };


  // --- Render Logic ---

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl text-muted-foreground">Loading profile data...</p>
      </div>
    );
  }

  const firstLetters = userProfile.name.split(' ').map(n => n[0]).join('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-muted/20">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <div className="relative">
              <Avatar className="w-20 h-20">
                {/* Note: AvatarImage needs a real src */}
                {/* <AvatarImage src="/placeholder.svg" alt={userProfile.name} /> */}
                <AvatarFallback className="text-2xl font-bold">
                  {firstLetters}
                </AvatarFallback>
              </Avatar>
              <Button
                size="sm"
                variant="secondary"
                className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full p-0"
                onClick={() => toast({ title: "Feature disabled", description: "Image upload is not yet implemented." })}
              >
                <Camera className="h-4 w-4" />
              </Button>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold">{userProfile.name || 'Anonymous User'}</h1>
                {userProfile.verified && (
                  <Badge className="bg-success/20 text-success border-success/30">
                    <Shield className="h-3 w-3 mr-1" />
                    Verified
                  </Badge>
                )}
              </div>
              <p className="text-primary-foreground/80 mb-1 capitalize">
                {userProfile.role || 'N/A'} • Member since {new Date(userProfile.joinedDate).toLocaleDateString()}
              </p>
              <p className="text-primary-foreground/70">{userProfile.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="preferences">Preferences</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Personal Information
                </CardTitle>
                <CardDescription>
                  Update your personal details and profile information
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleProfileUpdate} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={userProfile.name}
                        onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={userProfile.email}
                        disabled // Email update must be handled separately via Firebase Auth
                        className="bg-muted/50" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={userProfile.phone}
                        onChange={(e) => setUserProfile({...userProfile, phone: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="role">Account Type</Label>
                      <Input
                        id="role"
                        value={userProfile.role}
                        disabled
                        className="bg-muted/50 capitalize"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={userProfile.address}
                      onChange={(e) => setUserProfile({...userProfile, address: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={userProfile.bio}
                      onChange={(e) => setUserProfile({...userProfile, bio: e.target.value})}
                      placeholder="Tell us about yourself..."
                      rows={4}
                    />
                  </div>

                  <Button type="submit" className="gap-2" disabled={isSaving}>
                    <Save className="h-4 w-4" />
                    {isSaving ? 'Saving...' : 'Save Changes'}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Account Status Card (Kept static for simplicity) */}
            <Card>
              <CardHeader>
                <CardTitle>Account Status</CardTitle>
                <CardDescription>Your account verification and status information</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className={`flex items-center justify-between p-4 rounded-lg ${userProfile.verified ? 'bg-success/10 border border-success/20' : 'bg-destructive/10 border border-destructive/20'}`}>
                    <div className="flex items-center gap-3">
                      <Shield className={`h-5 w-5 ${userProfile.verified ? 'text-success' : 'text-destructive'}`} />
                      <div>
                        <div className="font-medium">Account {userProfile.verified ? 'Verified' : 'Unverified'}</div>
                        <div className="text-sm text-muted-foreground">
                          {userProfile.verified ? 'Your account has been verified by our admin team' : 'Verification is pending or required for full access.'}
                        </div>
                      </div>
                    </div>
                    <Badge className={userProfile.verified ? 'bg-success/20 text-success border-success/30' : 'bg-destructive/20 text-destructive border-destructive/30'}>
                      {userProfile.verified ? 'Verified' : 'Unverified'}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Account Type:</span>
                      <span className="ml-2 capitalize">{userProfile.role}</span>
                    </div>
                    <div>
                      <span className="font-medium">Member Since:</span>
                      <span className="ml-2">{new Date(userProfile.joinedDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab (Integrated Firebase Auth logic) */}
          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-5 w-5" />
                  Change Password
                </CardTitle>
                <CardDescription>
                  Update your password to keep your account secure
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handlePasswordChange} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">Current Password</Label>
                    <Input
                      id="currentPassword"
                      type="password"
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="newPassword">New Password</Label>
                    <Input
                      id="newPassword"
                      type="password"
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm New Password</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                      required
                    />
                  </div>

                  <Button type="submit" className="gap-2" disabled={isSaving}>
                    <Key className="h-4 w-4" />
                    {isSaving ? 'Updating...' : 'Update Password'}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Account Actions (Integrated Firebase Auth logic) */}
            <Card>
              <CardHeader>
                <CardTitle className="text-destructive">Danger Zone</CardTitle>
                <CardDescription>
                  Irreversible actions that affect your account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border border-destructive/20 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-destructive">Delete Account</h4>
                        <p className="text-sm text-muted-foreground">Permanently delete your account and all data</p>
                      </div>
                      <Button 
                        variant="destructive" 
                        size="sm" 
                        className="gap-2"
                        onClick={handleDeleteAccount} // Call the delete function
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete Account
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab (Integrated Firestore logic) */}
          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>
                  Choose how you want to be notified about important updates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* The key names match the UserProfileData keys for easy update */}
                  
                  {/* Email Notifications */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Email Notifications</h4>
                      <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                    </div>
                    <Switch
                      checked={userProfile.emailNotifications}
                      onCheckedChange={(checked) => handleNotificationChange('emailNotifications', checked)}
                      disabled={isSaving}
                    />
                  </div>

                  {/* Push Notifications */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Push Notifications</h4>
                      <p className="text-sm text-muted-foreground">Receive push notifications in your browser</p>
                    </div>
                    <Switch
                      checked={userProfile.pushNotifications}
                      onCheckedChange={(checked) => handleNotificationChange('pushNotifications', checked)}
                      disabled={isSaving}
                    />
                  </div>

                  {/* Donation Updates */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Donation Updates</h4>
                      <p className="text-sm text-muted-foreground">Get notified about donation status changes</p>
                    </div>
                    <Switch
                      checked={userProfile.donationUpdates}
                      onCheckedChange={(checked) => handleNotificationChange('donationUpdates', checked)}
                      disabled={isSaving}
                    />
                  </div>

                  {/* Weekly Digest */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Weekly Digest</h4>
                      <p className="text-sm text-muted-foreground">Receive a weekly summary of platform activity</p>
                    </div>
                    <Switch
                      checked={userProfile.weeklyDigest}
                      onCheckedChange={(checked) => handleNotificationChange('weeklyDigest', checked)}
                      disabled={isSaving}
                    />
                  </div>

                  {/* Marketing Emails */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Marketing Emails</h4>
                      <p className="text-sm text-muted-foreground">Receive promotional emails and newsletters</p>
                    </div>
                    <Switch
                      checked={userProfile.marketingEmails}
                      onCheckedChange={(checked) => handleNotificationChange('marketingEmails', checked)}
                      disabled={isSaving}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Preferences Tab (Kept static for simplicity, would also require Firestore update) */}
          <TabsContent value="preferences" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Display Preferences</CardTitle>
                <CardDescription>Customize your platform experience</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Language */}
                  <div className="space-y-2">
                    <Label htmlFor="language">Language</Label>
                    <Select defaultValue="en" onValueChange={(value) => toast({ title: "Preference Updated", description: `Language set to ${value}` })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select language" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Spanish</SelectItem>
                        <SelectItem value="fr">French</SelectItem>
                        <SelectItem value="de">German</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Timezone */}
                  <div className="space-y-2">
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select defaultValue="est" onValueChange={(value) => toast({ title: "Preference Updated", description: `Timezone set to ${value}` })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select timezone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="est">Eastern Time (EST)</SelectItem>
                        <SelectItem value="cst">Central Time (CST)</SelectItem>
                        <SelectItem value="mst">Mountain Time (MST)</SelectItem>
                        <SelectItem value="pst">Pacific Time (PST)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Date Format */}
                  <div className="space-y-2">
                    <Label htmlFor="dateFormat">Date Format</Label>
                    <Select defaultValue="mm/dd/yyyy" onValueChange={(value) => toast({ title: "Preference Updated", description: `Date format set to ${value}` })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select date format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mm/dd/yyyy">MM/DD/YYYY</SelectItem>
                        <SelectItem value="dd/mm/yyyy">DD/MM/YYYY</SelectItem>
                        <SelectItem value="yyyy-mm-dd">YYYY-MM-DD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Privacy Settings</CardTitle>
                <CardDescription>Control your privacy and data sharing preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* These switches would also require Firestore integration */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Profile Visibility</h4>
                      <p className="text-sm text-muted-foreground">Allow other users to see your profile</p>
                    </div>
                    <Switch defaultChecked onCheckedChange={(checked) => toast({ title: "Privacy Updated", description: `Profile visibility set to ${checked}` })} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Donation History</h4>
                      <p className="text-sm text-muted-foreground">Show your donation history to orphanages</p>
                    </div>
                    <Switch defaultChecked onCheckedChange={(checked) => toast({ title: "Privacy Updated", description: `Donation history visibility set to ${checked}` })} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Contact Information</h4>
                      <p className="text-sm text-muted-foreground">Allow sharing contact info with matched users</p>
                    </div>
                    <Switch defaultChecked onCheckedChange={(checked) => toast({ title: "Privacy Updated", description: `Contact sharing set to ${checked}` })} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Profile;
