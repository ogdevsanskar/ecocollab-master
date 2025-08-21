"use client"

import { useState, useEffect, useMemo, useCallback, memo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { useRouter } from "next/navigation"
import { AlertService } from "@/lib/api-services"
import {
  Search,
  Plus,
  MapPin,
  Calendar,
  Users,
  Target,
  TrendingUp,
  Leaf,
  Waves,
  Zap,
  Recycle,
  Heart,
  Share2,
  Eye,
  DollarSign,
  Filter,
  Award,
  Clock,
  Globe,
  CheckCircle,
  AlertCircle,
  PlayCircle,
} from "lucide-react"

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedLocation, setSelectedLocation] = useState("all")
  const [favorites, setFavorites] = useState<number[]>([])
  const [loadMoreCount, setLoadMoreCount] = useState(9)
  const [isLoading, setIsLoading] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState("newest")
  const router = useRouter()

  // Load favorites from localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('project-favorites')
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites))
    }
  }, [])

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('project-favorites', JSON.stringify(favorites))
  }, [favorites])

  const handleCreateProject = async () => {
    setIsLoading(true)
    try {
      await AlertService.sendProjectAlert(
        "New Project Creation Request",
        "A new environmental project creation has been initiated. Multi-stakeholder collaboration setup required.",
        "medium"
      );
      router.push('/projects/create')
    } catch (error) {
      console.error("Failed to initiate project creation:", error);
      // Fallback alert for demo
      alert("Project creation initiated! Redirecting to project creation form...");
      router.push('/projects/create')
    } finally {
      setIsLoading(false)
    }
  }

  const handleViewProject = async (projectId: number) => {
    try {
      await AlertService.sendProjectAlert(
        "Project View Activity",
        `Project ${projectId} is being viewed. Detailed analytics and milestone tracking accessed.`,
        "low",
        projectId.toString()
      );
      router.push(`/projects/${projectId}`)
    } catch (error) {
      console.error("Failed to log project view:", error);
      // Fallback for demo
      router.push(`/projects/${projectId}`)
    }
  }

  const handleFavoriteProject = (projectId: number) => {
    setFavorites((prev) => {
      const newFavorites = prev.includes(projectId) 
        ? prev.filter((id) => id !== projectId) 
        : [...prev, projectId]
      return newFavorites
    })
  }

  const handleShareProject = async (projectId: number, projectTitle: string) => {
    const shareUrl = `${window.location.origin}/projects/${projectId}`
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `EcoCollab - ${projectTitle}`,
          text: `Check out this environmental project: ${projectTitle}`,
          url: shareUrl,
        })
      } catch (error) {
        // Fallback to clipboard
        await navigator.clipboard.writeText(shareUrl)
        alert("Project link copied to clipboard!")
      }
    } else {
      await navigator.clipboard.writeText(shareUrl)
      alert("Project link copied to clipboard!")
    }
  }

  const handleLoadMore = () => {
    setLoadMoreCount((prev) => prev + 9)
  }

  const categories = [
    { id: "all", label: "All Projects", icon: Target, count: 42 },
    { id: "reforestation", label: "Reforestation", icon: Leaf, count: 12 },
    { id: "ocean", label: "Ocean Cleanup", icon: Waves, count: 8 },
    { id: "renewable", label: "Renewable Energy", icon: Zap, count: 15 },
    { id: "waste", label: "Waste Management", icon: Recycle, count: 7 },
  ]

  const locations = [
    { id: "all", label: "All Locations" },
    { id: "africa", label: "Africa" },
    { id: "asia", label: "Asia" },
    { id: "europe", label: "Europe" },
    { id: "americas", label: "Americas" },
    { id: "oceania", label: "Oceania" },
  ]

  const sortOptions = [
    { id: "newest", label: "Newest First" },
    { id: "oldest", label: "Oldest First" },
    { id: "funding", label: "Most Funded" },
    { id: "progress", label: "Most Progress" },
    { id: "participants", label: "Most Participants" },
  ]

  const projects = [
    {
      id: 1,
      title: "Amazon Rainforest Restoration",
      description: "Large-scale reforestation project to restore 10,000 hectares of degraded Amazon rainforest using native species and sustainable practices.",
      category: "reforestation",
      status: "active",
      location: "Brazil",
      region: "americas",
      fundingGoal: 500000,
      fundingRaised: 342000,
      progress: 68,
      participants: 156,
      startDate: "2024-01-15",
      endDate: "2026-12-31",
      createdAt: "2024-01-10",
      priority: "high",
      verified: true,
      impact: {
        treesPlanted: 45000,
        co2Absorbed: 12500,
        biodiversityScore: 85,
        areaRestored: 6800,
      },
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop&crop=center",
      tags: ["SDG 15", "Carbon Credits", "Biodiversity", "Indigenous Communities"],
      milestones: [
        { title: "Site Preparation", completed: true, date: "2024-02-01" },
        { title: "Seedling Production", completed: true, date: "2024-03-15" },
        { title: "Planting Phase 1", completed: true, date: "2024-06-30" },
        { title: "Planting Phase 2", completed: false, date: "2024-12-31" },
        { title: "Monitoring & Maintenance", completed: false, date: "2026-12-31" },
      ],
      updates: 24,
      lastUpdate: "2024-08-15",
    },
    {
      id: 2,
      title: "Great Barrier Reef Coral Restoration",
      description: "Innovative coral farming and transplantation program to restore damaged reef ecosystems using heat-resistant coral varieties.",
      category: "ocean",
      status: "active",
      location: "Australia",
      region: "oceania",
      fundingGoal: 750000,
      fundingRaised: 425000,
      progress: 57,
      participants: 89,
      startDate: "2024-03-01",
      endDate: "2027-02-28",
      createdAt: "2024-02-20",
      priority: "high",
      verified: true,
      impact: {
        coralTransplanted: 2500,
        reefAreaRestored: 15,
        marineSpeciesProtected: 120,
        waterQualityImproved: 45,
      },
      image: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=400&h=300&fit=crop&crop=center",
      tags: ["SDG 14", "Marine Biology", "Climate Resilience", "Research"],
      milestones: [
        { title: "Coral Nursery Setup", completed: true, date: "2024-04-01" },
        { title: "Coral Propagation", completed: true, date: "2024-07-15" },
        { title: "Transplantation Phase 1", completed: false, date: "2024-11-30" },
        { title: "Monitoring & Assessment", completed: false, date: "2027-02-28" },
      ],
      updates: 18,
      lastUpdate: "2024-08-10",
    },
    {
      id: 3,
      title: "Solar Microgrid for Rural Communities",
      description: "Installing solar microgrids to provide clean energy access to remote communities while creating local employment opportunities.",
      category: "renewable",
      status: "planning",
      location: "Kenya",
      region: "africa",
      fundingGoal: 300000,
      fundingRaised: 85000,
      progress: 28,
      participants: 34,
      startDate: "2024-09-01",
      endDate: "2025-08-31",
      createdAt: "2024-07-20",
      priority: "medium",
      verified: true,
      impact: {
        householdsConnected: 0,
        co2Reduced: 0,
        energyGenerated: 0,
        jobsCreated: 25,
      },
      image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400&h=300&fit=crop&crop=center",
      tags: ["SDG 7", "Energy Access", "Community Development", "Job Creation"],
      milestones: [
        { title: "Community Engagement", completed: false, date: "2024-09-15" },
        { title: "Site Assessment", completed: false, date: "2024-10-30" },
        { title: "Equipment Procurement", completed: false, date: "2024-12-15" },
        { title: "Installation", completed: false, date: "2025-06-30" },
      ],
      updates: 8,
      lastUpdate: "2024-08-05",
    },
    {
      id: 4,
      title: "Ocean Plastic Collection Network",
      description: "Deploying advanced collection systems and establishing recycling facilities to remove plastic waste from ocean gyres.",
      category: "waste",
      status: "completed",
      location: "Pacific Ocean",
      region: "oceania",
      fundingGoal: 1200000,
      fundingRaised: 1200000,
      progress: 100,
      participants: 203,
      startDate: "2023-01-01",
      endDate: "2023-12-31",
      createdAt: "2022-11-15",
      priority: "high",
      verified: true,
      impact: {
        plasticCollected: 45000,
        oceanAreaCleaned: 500,
        recyclingRate: 92,
        productsCreated: 1200,
      },
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop&crop=center",
      tags: ["SDG 14", "Circular Economy", "Innovation", "Technology"],
      milestones: [
        { title: "System Deployment", completed: true, date: "2023-03-01" },
        { title: "Collection Operations", completed: true, date: "2023-06-30" },
        { title: "Plastic Processing", completed: true, date: "2023-10-31" },
        { title: "Impact Assessment", completed: true, date: "2023-12-31" },
      ],
      updates: 52,
      lastUpdate: "2024-01-15",
    },
    {
      id: 5,
      title: "Mangrove Forest Conservation",
      description: "Protecting and restoring critical mangrove ecosystems along coastal regions to enhance coastal protection and biodiversity.",
      category: "reforestation",
      status: "active",
      location: "Philippines",
      region: "asia",
      fundingGoal: 450000,
      fundingRaised: 278000,
      progress: 62,
      participants: 127,
      startDate: "2024-02-01",
      endDate: "2026-01-31",
      createdAt: "2024-01-20",
      priority: "high",
      verified: true,
      impact: {
        treesPlanted: 32000,
        co2Absorbed: 8500,
        biodiversityScore: 78,
        coastlineProtected: 12,
      },
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop&crop=center",
      tags: ["SDG 15", "Coastal Protection", "Blue Carbon", "Community"],
      milestones: [
        { title: "Community Training", completed: true, date: "2024-03-01" },
        { title: "Seedling Preparation", completed: true, date: "2024-04-15" },
        { title: "Planting Campaign", completed: false, date: "2024-10-31" },
        { title: "Monitoring Program", completed: false, date: "2026-01-31" },
      ],
      updates: 16,
      lastUpdate: "2024-08-12",
    },
    {
      id: 6,
      title: "Wind Farm Development",
      description: "Establishing offshore wind turbines to generate clean renewable energy and reduce dependence on fossil fuels.",
      category: "renewable",
      status: "active",
      location: "Denmark",
      region: "europe",
      fundingGoal: 2500000,
      fundingRaised: 1875000,
      progress: 75,
      participants: 312,
      startDate: "2023-06-01",
      endDate: "2025-12-31",
      createdAt: "2023-05-10",
      priority: "high",
      verified: true,
      impact: {
        householdsConnected: 15000,
        co2Reduced: 25000,
        energyGenerated: 180,
        jobsCreated: 120,
      },
      image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=400&h=300&fit=crop&crop=center",
      tags: ["SDG 7", "Clean Energy", "Carbon Neutral", "Infrastructure"],
      milestones: [
        { title: "Environmental Assessment", completed: true, date: "2023-08-01" },
        { title: "Turbine Installation", completed: true, date: "2024-06-30" },
        { title: "Grid Connection", completed: false, date: "2024-12-31" },
        { title: "Full Operation", completed: false, date: "2025-12-31" },
      ],
      updates: 35,
      lastUpdate: "2024-08-18",
    },
  ]

  // Advanced filtering and sorting logic
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === "all" || project.category === selectedCategory
    const matchesStatus = selectedStatus === "all" || project.status === selectedStatus
    const matchesLocation = selectedLocation === "all" || project.region === selectedLocation

    return matchesSearch && matchesCategory && matchesStatus && matchesLocation
  }).sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      case "oldest":
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      case "funding":
        return b.fundingRaised - a.fundingRaised
      case "progress":
        return b.progress - a.progress
      case "participants":
        return b.participants - a.participants
      default:
        return 0
    }
  })

  const displayedProjects = filteredProjects.slice(0, loadMoreCount)
  const hasMoreProjects = filteredProjects.length > loadMoreCount

  // Statistics calculations
  const totalProjects = projects.length
  const activeProjects = projects.filter(p => p.status === 'active').length
  const totalFunding = projects.reduce((sum, p) => sum + p.fundingRaised, 0)
  const totalParticipants = projects.reduce((sum, p) => sum + p.participants, 0)
  const totalCO2Reduced = projects.reduce((sum, p) => sum + (p.impact.co2Reduced || p.impact.co2Absorbed || 0), 0)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-[#145214] text-white"
      case "planning":
        return "bg-[#328CC1] text-white"
      case "completed":
        return "bg-[#0B3C5D] text-white"
      default:
        return "bg-gray-500 text-white"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return PlayCircle
      case "planning":
        return Clock
      case "completed":
        return CheckCircle
      default:
        return AlertCircle
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-400"
      case "medium":
        return "text-yellow-400"
      case "low":
        return "text-green-400"
      default:
        return "text-gray-400"
    }
  }

  const getCategoryIcon = (category: string) => {
    const categoryData = categories.find((cat) => cat.id === category)
    return categoryData ? categoryData.icon : Target
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M'
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K'
    }
    return num.toString()
  }

  return (
    <div className="page-background simple-grid-pattern min-h-screen text-[#F6F6F6] pt-8">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-[#328CC1] to-[#145214] bg-clip-text text-transparent">
                Environmental Projects
              </h1>
              <p className="text-[#328CC1] text-lg">
                Discover, fund, and collaborate on climate action initiatives worldwide
              </p>
              <div className="flex items-center gap-4 mt-2 text-sm text-[#F6F6F6]/70">
                <span className="flex items-center gap-1">
                  <Globe className="w-4 h-4" />
                  {totalProjects} Projects
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {formatNumber(totalParticipants)} Participants
                </span>
                <span className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  {formatNumber(totalCO2Reduced)} tons CO₂ reduced
                </span>
              </div>
            </div>
            <Button 
              className="bg-[#145214] hover:bg-[#145214]/80 text-white shadow-lg" 
              onClick={handleCreateProject}
              disabled={isLoading}
            >
              <Plus className="w-4 h-4 mr-2" />
              {isLoading ? "Creating..." : "Create Project"}
            </Button>
          </div>

          {/* Enhanced Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="bg-black/40 border-[#328CC1]/20 hover:border-[#328CC1]/40 transition-all">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#328CC1]">Active Projects</p>
                    <p className="text-2xl font-bold">{activeProjects}</p>
                    <p className="text-xs text-[#F6F6F6]/50">of {totalProjects} total</p>
                  </div>
                  <div className="relative">
                    <Target className="w-8 h-8 text-[#328CC1]" />
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-[#145214] text-xs p-0 flex items-center justify-center">
                      {activeProjects}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-black/40 border-[#328CC1]/20 hover:border-[#328CC1]/40 transition-all">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#145214]">Total Funding</p>
                    <p className="text-2xl font-bold">{formatCurrency(totalFunding)}</p>
                    <p className="text-xs text-[#F6F6F6]/50">across all projects</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-[#145214]" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-black/40 border-[#328CC1]/20 hover:border-[#328CC1]/40 transition-all">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#328CC1]">Participants</p>
                    <p className="text-2xl font-bold">{formatNumber(totalParticipants)}</p>
                    <p className="text-xs text-[#F6F6F6]/50">global collaborators</p>
                  </div>
                  <Users className="w-8 h-8 text-[#328CC1]" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-black/40 border-[#328CC1]/20 hover:border-[#328CC1]/40 transition-all">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#145214]">CO₂ Impact</p>
                    <p className="text-2xl font-bold">{formatNumber(totalCO2Reduced)}</p>
                    <p className="text-xs text-[#F6F6F6]/50">tons reduced</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-[#145214]" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Search and Filters */}
          <div className="space-y-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#328CC1]" />
                <Input
                  placeholder="Search projects, tags, or locations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-black/40 border border-[#328CC1]/20 text-[#F6F6F6] focus:border-[#328CC1] transition-colors"
                />
              </div>
              <Button
                variant="outline"
                className="border-[#328CC1]/30 text-[#328CC1] hover:bg-[#328CC1] hover:text-white bg-transparent"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
                {(selectedCategory !== "all" || selectedStatus !== "all" || selectedLocation !== "all") && (
                  <Badge className="ml-2 h-5 w-5 rounded-full bg-[#145214] text-xs p-0 flex items-center justify-center">
                    {[selectedCategory, selectedStatus, selectedLocation].filter(f => f !== "all").length}
                  </Badge>
                )}
              </Button>
            </div>

            {/* Expandable Filter Panel */}
            {showFilters && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-black/20 rounded-lg border border-[#328CC1]/20">
                <div>
                  <label className="block text-sm font-medium text-[#F6F6F6] mb-2">Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-black/40 border border-[#328CC1]/20 rounded-md text-[#F6F6F6] focus:border-[#328CC1] transition-colors"
                    aria-label="Filter projects by category"
                    title="Filter projects by category"
                  >
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.label} ({category.count})
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-[#F6F6F6] mb-2">Status</label>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full px-3 py-2 bg-black/40 border border-[#328CC1]/20 rounded-md text-[#F6F6F6] focus:border-[#328CC1] transition-colors"
                    aria-label="Filter projects by status"
                    title="Filter projects by status"
                  >
                    <option value="all">All Status</option>
                    <option value="planning">Planning</option>
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-[#F6F6F6] mb-2">Region</label>
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-black/40 border border-[#328CC1]/20 rounded-md text-[#F6F6F6] focus:border-[#328CC1] transition-colors"
                    aria-label="Filter projects by region"
                    title="Filter projects by region"
                  >
                    {locations.map((location) => (
                      <option key={location.id} value={location.id}>
                        {location.label}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-[#F6F6F6] mb-2">Sort By</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 bg-black/40 border border-[#328CC1]/20 rounded-md text-[#F6F6F6] focus:border-[#328CC1] transition-colors"
                    aria-label="Sort projects"
                    title="Sort projects"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Active Filters Display */}
            {(selectedCategory !== "all" || selectedStatus !== "all" || selectedLocation !== "all") && (
              <div className="flex flex-wrap gap-2">
                <span className="text-sm text-[#F6F6F6]/70">Active filters:</span>
                {selectedCategory !== "all" && (
                  <Badge variant="outline" className="border-[#328CC1]/30 text-[#328CC1]">
                    {categories.find(c => c.id === selectedCategory)?.label}
                    <button 
                      onClick={() => setSelectedCategory("all")}
                      className="ml-1 hover:text-white"
                    >
                      ×
                    </button>
                  </Badge>
                )}
                {selectedStatus !== "all" && (
                  <Badge variant="outline" className="border-[#328CC1]/30 text-[#328CC1]">
                    {selectedStatus.charAt(0).toUpperCase() + selectedStatus.slice(1)}
                    <button 
                      onClick={() => setSelectedStatus("all")}
                      className="ml-1 hover:text-white"
                    >
                      ×
                    </button>
                  </Badge>
                )}
                {selectedLocation !== "all" && (
                  <Badge variant="outline" className="border-[#328CC1]/30 text-[#328CC1]">
                    {locations.find(l => l.id === selectedLocation)?.label}
                    <button 
                      onClick={() => setSelectedLocation("all")}
                      className="ml-1 hover:text-white"
                    >
                      ×
                    </button>
                  </Badge>
                )}
              </div>
            )}
          </div>

          {/* Results Summary */}
          <div className="flex items-center justify-between mt-4 text-sm text-[#F6F6F6]/70">
            <span>
              Showing {displayedProjects.length} of {filteredProjects.length} projects
            </span>
            {filteredProjects.length !== totalProjects && (
              <span>
                ({totalProjects - filteredProjects.length} filtered out)
              </span>
            )}
          </div>
        </div>

        {/* Enhanced Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-8">
          {displayedProjects.map((project) => {
            const CategoryIcon = getCategoryIcon(project.category)
            const StatusIcon = getStatusIcon(project.status)
            const isFavorited = favorites.includes(project.id)
            
            return (
              <Card
                key={project.id}
                className="bg-black/40 border-[#328CC1]/20 hover:border-[#328CC1]/40 transition-all duration-300 group hover:shadow-lg hover:shadow-[#328CC1]/10 flex flex-col h-full"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover rounded-t-lg group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Status and Priority Overlay */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge className={`${getStatusColor(project.status)} text-xs`}>
                      <StatusIcon className="w-3 h-3 mr-1" />
                      {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                    </Badge>
                    {project.verified && (
                      <Badge className="bg-blue-600 text-white text-xs">
                        <Award className="w-3 h-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  
                  <div className="absolute top-3 right-3">
                    <div className="bg-black/60 backdrop-blur-sm rounded-full p-2">
                      <CategoryIcon className="w-4 h-4 text-[#328CC1]" />
                    </div>
                  </div>
                  
                  {/* Progress overlay for active projects */}
                  {project.status === 'active' && (
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                      <div className="flex justify-between text-xs text-white mb-1">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-1.5" />
                    </div>
                  )}
                </div>

                <div className="flex flex-col flex-grow">
                  <CardHeader className="pb-3 flex-shrink-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <CardTitle className="text-lg group-hover:text-[#328CC1] transition-colors leading-tight line-clamp-2 flex-grow">
                        {project.title}
                      </CardTitle>
                      <div className={`text-xs ${getPriorityColor(project.priority)} flex-shrink-0`}>
                        {project.priority?.toUpperCase()}
                      </div>
                    </div>
                    <p className="text-sm text-[#F6F6F6]/70 line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>
                  </CardHeader>

                  <CardContent className="flex flex-col flex-grow space-y-4">
                    {/* Location, Timeline, and Updates */}
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center text-[#328CC1]">
                        <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
                        <span className="truncate">{project.location}</span>
                      </div>
                      <div className="flex items-center text-[#F6F6F6]/70">
                        <Calendar className="w-4 h-4 mr-1 flex-shrink-0" />
                        <span>{new Date(project.endDate).getFullYear()}</span>
                      </div>
                    </div>

                    {/* Funding Progress */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-[#F6F6F6]/70">Funding</span>
                        <span className="text-[#145214] font-medium text-xs">
                          {formatCurrency(project.fundingRaised)}
                        </span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                      <div className="flex justify-between text-xs">
                        <span className="text-[#328CC1]">{project.progress}% funded</span>
                        <span className="text-[#F6F6F6]/50">
                          Goal: {formatCurrency(project.fundingGoal)}
                        </span>
                      </div>
                    </div>

                    {/* Enhanced Impact Metrics */}
                    <div className="grid grid-cols-2 gap-3 py-3 border-t border-[#328CC1]/20">
                      <div className="text-center">
                        <div className="text-lg font-bold text-[#145214]">
                          {formatNumber(
                            project.impact.treesPlanted ||
                            project.impact.coralTransplanted ||
                            project.impact.plasticCollected ||
                            project.impact.householdsConnected ||
                            0
                          )}
                        </div>
                        <div className="text-xs text-[#F6F6F6]/70 leading-tight">
                          {project.category === "reforestation"
                            ? "Trees Planted"
                            : project.category === "ocean"
                              ? "Area Restored"
                              : project.category === "waste"
                                ? "Waste Processed"
                                : project.category === "renewable"
                                  ? "Households"
                                  : "Impact Units"}
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-[#328CC1]">
                          {formatNumber(project.participants)}
                        </div>
                        <div className="text-xs text-[#F6F6F6]/70 leading-tight">
                          Participants
                        </div>
                      </div>
                    </div>

                    {/* Enhanced Tags */}
                    <div className="flex flex-wrap gap-1 min-h-[24px]">
                      {project.tags.slice(0, 2).map((tag, index) => (
                        <Badge 
                          key={index} 
                          variant="outline" 
                          className="text-xs border-[#328CC1]/30 text-[#328CC1] hover:bg-[#328CC1]/10"
                        >
                          {tag}
                        </Badge>
                      ))}
                      {project.tags.length > 2 && (
                        <Badge 
                          variant="outline" 
                          className="text-xs border-[#328CC1]/30 text-[#328CC1]/70"
                        >
                          +{project.tags.length - 2}
                        </Badge>
                      )}
                    </div>

                    {/* Spacer to push content to bottom */}
                    <div className="flex-grow"></div>

                    {/* Updates and Last Activity */}
                    <div className="flex items-center justify-between text-xs text-[#F6F6F6]/50 pt-2 border-t border-[#328CC1]/10">
                      <span>{project.updates} updates</span>
                      <span>Last: {new Date(project.lastUpdate).toLocaleDateString()}</span>
                    </div>

                    {/* Enhanced Action Buttons */}
                    <div className="flex gap-2 pt-3">
                      <Button
                        size="sm"
                        className="flex-1 bg-[#328CC1] hover:bg-[#328CC1]/80 text-white transition-all"
                        onClick={() => handleViewProject(project.id)}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className={`border-[#145214] hover:bg-[#145214] hover:text-white bg-transparent transition-all ${
                          isFavorited ? "bg-[#145214] text-white" : "text-[#145214]"
                        }`}
                        onClick={() => handleFavoriteProject(project.id)}
                      >
                        <Heart className={`w-4 h-4 ${isFavorited ? "fill-current" : ""}`} />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-[#328CC1]/30 text-[#328CC1] hover:bg-[#328CC1] hover:text-white bg-transparent transition-all"
                        onClick={() => handleShareProject(project.id, project.title)}
                      >
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Load More Button */}
        {hasMoreProjects && (
          <div className="text-center">
            <Button
              variant="outline"
              className="border-[#328CC1]/30 text-[#328CC1] hover:bg-[#328CC1] hover:text-white bg-transparent px-8 py-3"
              onClick={handleLoadMore}
            >
              Load More Projects ({filteredProjects.length - loadMoreCount} remaining)
            </Button>
          </div>
        )}

        {/* Enhanced Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <div className="mb-6">
              <Target className="w-20 h-20 text-[#328CC1]/50 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-2">No projects found</h3>
              <p className="text-[#F6F6F6]/70 mb-6 max-w-md mx-auto">
                {searchTerm || selectedCategory !== "all" || selectedStatus !== "all" || selectedLocation !== "all"
                  ? "Try adjusting your search criteria or filters to find more projects"
                  : "Be the first to create an environmental project in your area"}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                className="bg-[#145214] hover:bg-[#145214]/80 text-white px-6 py-3" 
                onClick={handleCreateProject}
                disabled={isLoading}
              >
                <Plus className="w-4 h-4 mr-2" />
                {isLoading ? "Creating..." : "Create New Project"}
              </Button>
              
              {(searchTerm || selectedCategory !== "all" || selectedStatus !== "all" || selectedLocation !== "all") && (
                <Button
                  variant="outline"
                  className="border-[#328CC1]/30 text-[#328CC1] hover:bg-[#328CC1] hover:text-white bg-transparent px-6 py-3"
                  onClick={() => {
                    setSearchTerm("")
                    setSelectedCategory("all")
                    setSelectedStatus("all")
                    setSelectedLocation("all")
                  }}
                >
                  Clear All Filters
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Quick Stats for Filtered Results */}
        {filteredProjects.length > 0 && (
          <div className="mt-12 p-6 bg-black/20 rounded-lg border border-[#328CC1]/20">
            <h3 className="text-lg font-semibold mb-4 text-center">
              {filteredProjects.length === totalProjects ? "Global" : "Filtered"} Project Impact
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-[#145214]">
                  {formatCurrency(filteredProjects.reduce((sum, p) => sum + p.fundingRaised, 0))}
                </div>
                <div className="text-sm text-[#F6F6F6]/70">Total Funding</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#328CC1]">
                  {formatNumber(filteredProjects.reduce((sum, p) => sum + p.participants, 0))}
                </div>
                <div className="text-sm text-[#F6F6F6]/70">Participants</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#145214]">
                  {filteredProjects.filter(p => p.status === 'active').length}
                </div>
                <div className="text-sm text-[#F6F6F6]/70">Active Projects</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#328CC1]">
                  {Math.round(filteredProjects.reduce((sum, p) => sum + p.progress, 0) / filteredProjects.length)}%
                </div>
                <div className="text-sm text-[#F6F6F6]/70">Avg Progress</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
