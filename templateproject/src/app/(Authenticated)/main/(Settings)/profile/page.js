"use client"
import { useState } from "react"
import { User, Mail, Camera, Save, Key, Trash2 } from "lucide-react"
import Button from "@/components/ui/Button"
import InputField from "@/components/ui/InputField"

const ProfilePage = () => {
  const [profileData, setProfileData] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })

  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (field) => (e) => {
    setProfileData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }))
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      console.log("Image uploaded:", file)
    }
  }

  const handleDeleteImage = () => {
    console.log("Profile image deleted")
  }

  const handleSaveProfile = async () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      console.log("Profile saved:", profileData)
    }, 1000)
  }

  const handleChangePassword = async () => {
    if (profileData.newPassword !== profileData.confirmPassword) {
      alert("New passwords do not match")
      return
    }
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setProfileData((prev) => ({
        ...prev,
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      }))
      console.log("Password changed")
    }, 1000)
  }

  return (
    <div className="h-full w-full overflow-y-auto bg-background p-6">
      <div className="max-w-3xl mx-auto w-full">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-2">Profile Settings</h1>
          <p className="text-muted-foreground">
            Update your personal information, profile picture, and password
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-card rounded-lg border border-border p-8 shadow-sm space-y-10">
          {/* Profile Image */}
          <div className="flex flex-col items-center">
            <div className="relative">
              <div className="w-28 h-28 bg-muted rounded-full flex items-center justify-center overflow-hidden mb-3">
                <User className="w-12 h-12 text-muted-foreground" />
              </div>
              <label className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground p-2 rounded-full cursor-pointer hover:bg-primary/90 transition-colors shadow-md">
                <Camera className="w-4 h-4" />
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
            <div className="flex gap-3 mt-3">
              <Button variant="outline" size="sm" onClick={handleDeleteImage}>
                <Trash2 className="w-4 h-4 mr-1" /> Delete
              </Button>
            </div>
          </div>

          {/* Personal Info */}
          <section className="space-y-6">
            <h2 className="text-lg font-semibold text-foreground border-b pb-2">
              Personal Information
            </h2>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
              <InputField
                type="text"
                placeholder="Enter your full name"
                value={profileData.name}
                onChange={handleInputChange("name")}
                icon={User}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
              <InputField
                type="email"
                placeholder="Enter your email"
                value={profileData.email}
                onChange={handleInputChange("email")}
                icon={Mail}
              />
            </div>

            <div className="pt-4">
              <Button onClick={handleSaveProfile} isloading={isLoading} loadingText="Saving">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </section>

          {/* Change Password */}
          <section className="space-y-6">
            <h2 className="text-lg font-semibold text-foreground border-b pb-2">
              Change Password
            </h2>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Current Password</label>
              <InputField
                type="password"
                placeholder="Enter current password"
                value={profileData.currentPassword}
                onChange={handleInputChange("currentPassword")}
                icon={Key}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">New Password</label>
              <InputField
                type="password"
                placeholder="Enter new password"
                value={profileData.newPassword}
                onChange={handleInputChange("newPassword")}
                icon={Key}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Confirm New Password</label>
              <InputField
                type="password"
                placeholder="Confirm new password"
                value={profileData.confirmPassword}
                onChange={handleInputChange("confirmPassword")}
                icon={Key}
              />
            </div>

            <div className="pt-4">
              <Button onClick={handleChangePassword} isloading={isLoading} loadingText="Updating">
                <Key className="w-4 h-4 mr-2" />
                Update Password
              </Button>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
