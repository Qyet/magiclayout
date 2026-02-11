"use client"

import { useState } from "react"
import { 
  Breadcrumb, 
  BreadcrumbItem, 
  BreadcrumbLink, 
  BreadcrumbList, 
  BreadcrumbPage, 
  BreadcrumbSeparator 
} from "@/components/ui/breadcrumb";
import PageHeader from "@/components/business/PageHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { 
  Moon, Sun, Bell, Globe, Palette, Layout, LucideIcon, 
  Monitor, Smartphone, Shield, Users, Database, Clock, 
  Volume2, Mail, MessageSquare, Calendar, MapPin, 
  Key, Eye, EyeOff, Save, RotateCcw, Zap
} from "lucide-react";

type SettingsType = {
  darkMode: boolean;
  notifications: boolean;
  language: string;
  theme: string;
  sidebarCollapsed: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
  soundEnabled: boolean;
  autoSave: boolean;
  showPreview: boolean;
  compactMode: boolean;
  animations: boolean;
  privacyMode: boolean;
  twoFactorAuth: boolean;
  loginAlerts: boolean;
  dataCollection: boolean;
  timezone: string;
  dateFormat: string;
  startOfWeek: string;
  displayName: string;
  bio: string;
};

const settingSections = [
  {
    title: "Appearance",
    description: "Customize the appearance of the application.",
    icon: Palette,
    items: [
      { id: "darkMode", label: "Dark Mode", icon: Sun, type: "switch" as const },
      { id: "theme", label: "Theme", icon: Palette, type: "select" as const, options: [
        { value: "default", label: "Default" },
        { value: "blue", label: "Blue" },
        { value: "green", label: "Green" },
        { value: "purple", label: "Purple" },
        { value: "orange", label: "Orange" },
      ]},
      { id: "compactMode", label: "Compact Mode", icon: Layout, type: "switch" as const },
      { id: "animations", label: "Enable Animations", icon: Zap, type: "switch" as const },
    ],
  },
  {
    title: "Notifications",
    description: "Configure how you receive notifications.",
    icon: Bell,
    items: [
      { id: "notifications", label: "Desktop Notifications", icon: Monitor, type: "switch" as const },
      { id: "emailNotifications", label: "Email Notifications", icon: Mail, type: "switch" as const },
      { id: "pushNotifications", label: "Push Notifications", icon: Smartphone, type: "switch" as const },
      { id: "soundEnabled", label: "Sound Effects", icon: Volume2, type: "switch" as const },
    ],
  },
  {
    title: "Privacy",
    description: "Manage your privacy and security settings.",
    icon: Shield,
    items: [
      { id: "privacyMode", label: "Privacy Mode", icon: EyeOff, type: "switch" as const },
      { id: "showPreview", label: "Show Message Preview", icon: Eye, type: "switch" as const },
      { id: "twoFactorAuth", label: "Two-Factor Authentication", icon: Key, type: "switch" as const },
      { id: "loginAlerts", label: "Login Alerts", icon: Shield, type: "switch" as const },
      { id: "dataCollection", label: "Allow Data Collection", icon: Database, type: "switch" as const },
    ],
  },
  {
    title: "Localization",
    description: "Set your preferred language and region.",
    icon: Globe,
    items: [
      { id: "language", label: "Language", icon: Globe, type: "select" as const, options: [
        { value: "zh-CN", label: "简体中文" },
        { value: "en-US", label: "English (US)" },
        { value: "en-GB", label: "English (UK)" },
        { value: "ja-JP", label: "日本語" },
        { value: "ko-KR", label: "한국어" },
        { value: "fr-FR", label: "Français" },
      ]},
      { id: "timezone", label: "Timezone", icon: Clock, type: "select" as const, options: [
        { value: "UTC", label: "UTC" },
        { value: "Asia/Shanghai", label: "Asia/Shanghai" },
        { value: "America/New_York", label: "America/New_York" },
        { value: "Europe/London", label: "Europe/London" },
        { value: "Asia/Tokyo", label: "Asia/Tokyo" },
      ]},
      { id: "dateFormat", label: "Date Format", icon: Calendar, type: "select" as const, options: [
        { value: "YYYY-MM-DD", label: "YYYY-MM-DD" },
        { value: "MM/DD/YYYY", label: "MM/DD/YYYY" },
        { value: "DD/MM/YYYY", label: "DD/MM/YYYY" },
      ]},
      { id: "startOfWeek", label: "Start of Week", icon: Calendar, type: "select" as const, options: [
        { value: "sunday", label: "Sunday" },
        { value: "monday", label: "Monday" },
      ]},
    ],
  },
  {
    title: "Layout",
    description: "Adjust the application layout.",
    icon: Layout,
    items: [
      { id: "sidebarCollapsed", label: "Auto Collapse Sidebar", icon: Layout, type: "switch" as const },
      { id: "autoSave", label: "Auto Save", icon: Save, type: "switch" as const },
    ],
  },
  {
    title: "Profile",
    description: "Update your profile information.",
    icon: Users,
    type: "profile" as const,
  },
];

export default function SettingPage() {
  const [settings, setSettings] = useState<SettingsType>({
    darkMode: false,
    notifications: true,
    language: "zh-CN",
    theme: "default",
    sidebarCollapsed: false,
    emailNotifications: true,
    pushNotifications: false,
    soundEnabled: true,
    autoSave: true,
    showPreview: true,
    compactMode: false,
    animations: true,
    privacyMode: false,
    twoFactorAuth: false,
    loginAlerts: true,
    dataCollection: true,
    timezone: "Asia/Shanghai",
    dateFormat: "YYYY-MM-DD",
    startOfWeek: "monday",
    displayName: "",
    bio: "",
  })

  const updateSetting = (key: keyof SettingsType, value: boolean | string) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="flex flex-col items-center overflow-auto">
      <div className="w-full max-w-3xl">
        <Breadcrumb className="my-2">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Setting</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>      
        <PageHeader 
          title="Setting"  
          description="Application settings and preferences." 
        />
      </div>

      <Tabs defaultValue="appearance" className="w-full max-w-3xl mt-6">
        <TabsList className="grid w-full grid-cols-3 md:grid-cols-6 mb-6 h-auto md:h-9">
          {settingSections.map((section) => (
            <TabsTrigger key={section.title} value={section.title.toLowerCase().replace(/\s+/g, "-")}>
              {section.title}
            </TabsTrigger>
          ))}
        </TabsList>
        {settingSections.map((section) => (
          <TabsContent key={section.title} value={section.title.toLowerCase().replace(/\s+/g, "-")}>
            <Card className="shadow-none">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <section.icon className="w-5 h-5 text-muted-foreground" />
                  <CardTitle className="text-base">{section.title}</CardTitle>
                </div>
                <CardDescription>{section.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {"type" in section && section.type === "profile" ? (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="displayName">Display Name</Label>
                      <Input
                        id="displayName"
                        placeholder="Enter your display name"
                        value={settings.displayName}
                        onChange={(e) => updateSetting("displayName", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        placeholder="Tell us about yourself"
                        value={settings.bio}
                        onChange={(e) => updateSetting("bio", e.target.value)}
                        rows={4}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center space-x-3">
                      <Checkbox id="marketing" />
                      <Label htmlFor="marketing" className="font-normal">
                        Subscribe to marketing updates
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Checkbox id="newsletter" />
                      <Label htmlFor="newsletter" className="font-normal">
                        Subscribe to newsletter
                      </Label>
                    </div>
                  </div>
                ) : (
                  section.items?.map((item) => (
                    <div key={item.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {item.id === "darkMode" ? (
                          settings.darkMode ? (
                            <Moon className="w-4 h-4 text-muted-foreground" />
                          ) : (
                            <Sun className="w-4 h-4 text-muted-foreground" />
                          )
                        ) : (
                          <item.icon className="w-4 h-4 text-muted-foreground" />
                        )}
                        <Label htmlFor={item.id}>{item.label}</Label>
                      </div>
                      {item.type === "switch" ? (
                        <Switch
                          id={item.id}
                          checked={settings[item.id as keyof SettingsType] as boolean}
                          onCheckedChange={(checked) => updateSetting(item.id as keyof SettingsType, checked)}
                        />
                      ) : (
                        <Select
                          value={settings[item.id as keyof SettingsType] as string}
                          onValueChange={(value) => updateSetting(item.id as keyof SettingsType, value)}
                        >
                          <SelectTrigger id={item.id} className="w-40">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {item.options?.map((opt) => (
                              <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
