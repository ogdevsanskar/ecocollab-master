"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useRouter } from "next/navigation"
import { AlertService } from "@/lib/api-services"
import {
  ArrowLeft,
  Upload,
  MapPin,
  Calendar,
  Target,
  DollarSign,
  Users,
  Leaf,
  Waves,
  Zap,
  Recycle,
  Save,
  Eye,
  Plus,
  X,
  Info,
  CheckCircle,
} from "lucide-react"

interface ProjectFormData {
  title: string
  description: string
  category: string
  location: string
  region: string
  fundingGoal: number
  startDate: string
  endDate: string
  tags: string[]
  image: string
  objectives: string[]
  expectedImpact: {
    metric: string
    value: string
    unit: string
  }[]
}

export default function CreateProjectPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [newTag, setNewTag] = useState("")
  const [newObjective, setNewObjective] = useState("")
  const [newImpactMetric, setNewImpactMetric] = useState({ metric: "", value: "", unit: "" })
  
  const [formData, setFormData] = useState<ProjectFormData>({
    title: "",
    description: "",
    category: "",
    location: "",
    region: "",
    fundingGoal: 0,
    startDate: "",
    endDate: "",
    tags: [],
    image: "",
    objectives: [],
    expectedImpact: []
  })

  const categories = [
    { id: "reforestation", label: "Reforestation", icon: Leaf },
    { id: "ocean", label: "Ocean Cleanup", icon: Waves },
    { id: "renewable", label: "Renewable Energy", icon: Zap },
    { id: "waste", label: "Waste Management", icon: Recycle },
  ]

  const regions = [
    { id: "africa", label: "Africa" },
    { id: "asia", label: "Asia" },
    { id: "europe", label: "Europe" },
    { id: "americas", label: "Americas" },
    { id: "oceania", label: "Oceania" },
  ]

  const steps = [
    { id: 1, title: "Basic Information", description: "Project title, description, and category" },
    { id: 2, title: "Location & Timeline", description: "Where and when your project will happen" },
    { id: 3, title: "Goals & Impact", description: "Funding goals and expected environmental impact" },
    { id: 4, title: "Additional Details", description: "Tags, objectives, and final review" },
  ]

  const handleInputChange = (field: keyof ProjectFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      handleInputChange("tags", [...formData.tags, newTag.trim()])
      setNewTag("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    handleInputChange("tags", formData.tags.filter(tag => tag !== tagToRemove))
  }

  const addObjective = () => {
    if (newObjective.trim()) {
      handleInputChange("objectives", [...formData.objectives, newObjective.trim()])
      setNewObjective("")
    }
  }

  const removeObjective = (index: number) => {
    handleInputChange("objectives", formData.objectives.filter((_, i) => i !== index))
  }

  const addImpactMetric = () => {
    if (newImpactMetric.metric && newImpactMetric.value && newImpactMetric.unit) {
      handleInputChange("expectedImpact", [...formData.expectedImpact, newImpactMetric])
      setNewImpactMetric({ metric: "", value: "", unit: "" })
    }
  }

  const removeImpactMetric = (index: number) => {
    handleInputChange("expectedImpact", formData.expectedImpact.filter((_, i) => i !== index))
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      await AlertService.sendProjectAlert(
        "New Project Created",
        `Project "${formData.title}" has been successfully created and is pending review.`,
        "medium"
      )
      
      alert("Project created successfully! Redirecting to projects page...")
      router.push("/projects")
    } catch (error) {
      console.error("Error creating project:", error)
      alert("Error creating project. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const isStepValid = (step: number): boolean => {
    switch (step) {
      case 1:
        return formData.title.length >= 3 && formData.description.length >= 20 && formData.category !== ""
      case 2:
        return formData.location !== "" && formData.region !== "" && formData.startDate !== "" && formData.endDate !== ""
      case 3:
        return formData.fundingGoal > 0 && formData.expectedImpact.length > 0
      case 4:
        return formData.tags.length > 0 && formData.objectives.length > 0
      default:
        return false
    }
  }

  const getCategoryIcon = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId)
    return category ? category.icon : Target
  }

  return (
    <div className="page-background simple-grid-pattern min-h-screen text-[#F6F6F6] pt-8">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-6">
            <Button
              variant="outline"
              className="border-[#328CC1]/30 text-[#328CC1] hover:bg-[#328CC1] hover:text-white bg-transparent"
              onClick={() => router.back()}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Projects
            </Button>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-[#328CC1] to-[#145214] bg-clip-text text-transparent">
                Create Environmental Project
              </h1>
              <p className="text-[#328CC1] text-lg">
                Start a new initiative to make a positive environmental impact
              </p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`p-4 rounded-lg border transition-all ${
                  currentStep === step.id
                    ? "bg-[#328CC1]/20 border-[#328CC1]"
                    : currentStep > step.id
                    ? "bg-[#145214]/20 border-[#145214]"
                    : "bg-black/20 border-[#328CC1]/20"
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold ${
                      currentStep > step.id
                        ? "bg-[#145214] text-white"
                        : currentStep === step.id
                        ? "bg-[#328CC1] text-white"
                        : "bg-gray-600 text-gray-300"
                    }`}
                  >
                    {currentStep > step.id ? <CheckCircle className="w-4 h-4" /> : step.id}
                  </div>
                  <h3 className="font-semibold text-sm">{step.title}</h3>
                </div>
                <p className="text-xs text-[#F6F6F6]/70">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <Card className="bg-black/40 border-[#328CC1]/20">
          <CardHeader>
            <CardTitle className="text-xl text-[#328CC1]">
              Step {currentStep}: {steps[currentStep - 1].title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Basic Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <Label htmlFor="title" className="text-sm font-medium text-[#F6F6F6] mb-2 block">
                    Project Title *
                  </Label>
                  <Input
                    id="title"
                    placeholder="Enter a compelling project title..."
                    value={formData.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                    className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] focus:border-[#328CC1]"
                  />
                  <p className="text-xs text-[#F6F6F6]/50 mt-1">
                    {formData.title.length}/100 characters (minimum 3)
                  </p>
                </div>

                <div>
                  <Label htmlFor="description" className="text-sm font-medium text-[#F6F6F6] mb-2 block">
                    Project Description *
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your project's goals, methods, and expected impact..."
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] focus:border-[#328CC1] min-h-32"
                  />
                  <p className="text-xs text-[#F6F6F6]/50 mt-1">
                    {formData.description.length}/1000 characters (minimum 20)
                  </p>
                </div>

                <div>
                  <Label className="text-sm font-medium text-[#F6F6F6] mb-2 block">
                    Project Category *
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                    {categories.map((category) => {
                      const IconComponent = category.icon
                      return (
                        <button
                          key={category.id}
                          type="button"
                          onClick={() => handleInputChange("category", category.id)}
                          className={`p-4 rounded-lg border transition-all flex items-center gap-3 ${
                            formData.category === category.id
                              ? "bg-[#328CC1]/20 border-[#328CC1] text-[#328CC1]"
                              : "bg-black/20 border-[#328CC1]/20 text-[#F6F6F6] hover:border-[#328CC1]/40"
                          }`}
                        >
                          <IconComponent className="w-5 h-5" />
                          <span className="font-medium">{category.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Location & Timeline */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="location" className="text-sm font-medium text-[#F6F6F6] mb-2 block">
                      Project Location *
                    </Label>
                    <Input
                      id="location"
                      placeholder="e.g., Amazon Rainforest, Brazil"
                      value={formData.location}
                      onChange={(e) => handleInputChange("location", e.target.value)}
                      className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] focus:border-[#328CC1]"
                    />
                  </div>

                  <div>
                    <Label htmlFor="region" className="text-sm font-medium text-[#F6F6F6] mb-2 block">
                      Region *
                    </Label>
                    <select
                      id="region"
                      value={formData.region}
                      onChange={(e) => handleInputChange("region", e.target.value)}
                      className="w-full px-3 py-2 bg-black/40 border border-[#328CC1]/20 rounded-md text-[#F6F6F6] focus:border-[#328CC1]"
                      aria-label="Select project region"
                      title="Select project region"
                    >
                      <option value="">Select a region</option>
                      {regions.map((region) => (
                        <option key={region.id} value={region.id}>
                          {region.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="startDate" className="text-sm font-medium text-[#F6F6F6] mb-2 block">
                      Start Date *
                    </Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => handleInputChange("startDate", e.target.value)}
                      className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] focus:border-[#328CC1]"
                    />
                  </div>

                  <div>
                    <Label htmlFor="endDate" className="text-sm font-medium text-[#F6F6F6] mb-2 block">
                      Expected End Date *
                    </Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => handleInputChange("endDate", e.target.value)}
                      className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] focus:border-[#328CC1]"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="image" className="text-sm font-medium text-[#F6F6F6] mb-2 block">
                    Project Image URL (Optional)
                  </Label>
                  <Input
                    id="image"
                    placeholder="https://example.com/your-project-image.jpg"
                    value={formData.image}
                    onChange={(e) => handleInputChange("image", e.target.value)}
                    className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] focus:border-[#328CC1]"
                  />
                  <p className="text-xs text-[#F6F6F6]/50 mt-1">
                    Provide a URL to an image that represents your project
                  </p>
                </div>
              </div>
            )}

            {/* Step 3: Goals & Impact */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <Label htmlFor="fundingGoal" className="text-sm font-medium text-[#F6F6F6] mb-2 block">
                    Funding Goal (USD) *
                  </Label>
                  <Input
                    id="fundingGoal"
                    type="number"
                    placeholder="50000"
                    value={formData.fundingGoal || ""}
                    onChange={(e) => handleInputChange("fundingGoal", parseInt(e.target.value) || 0)}
                    className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] focus:border-[#328CC1]"
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-[#F6F6F6] mb-2 block">
                    Expected Environmental Impact *
                  </Label>
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-2">
                      <Input
                        placeholder="Trees planted"
                        value={newImpactMetric.metric}
                        onChange={(e) => setNewImpactMetric(prev => ({ ...prev, metric: e.target.value }))}
                        className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] text-sm"
                      />
                      <Input
                        placeholder="1000"
                        value={newImpactMetric.value}
                        onChange={(e) => setNewImpactMetric(prev => ({ ...prev, value: e.target.value }))}
                        className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] text-sm"
                      />
                      <div className="flex gap-1">
                        <Input
                          placeholder="trees"
                          value={newImpactMetric.unit}
                          onChange={(e) => setNewImpactMetric(prev => ({ ...prev, unit: e.target.value }))}
                          className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] text-sm"
                        />
                        <Button
                          type="button"
                          size="sm"
                          onClick={addImpactMetric}
                          className="bg-[#145214] hover:bg-[#145214]/80 text-white"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {formData.expectedImpact.length > 0 && (
                      <div className="space-y-2">
                        {formData.expectedImpact.map((impact, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-black/20 rounded-lg">
                            <span className="text-sm">
                              <strong>{impact.value}</strong> {impact.unit} of <em>{impact.metric}</em>
                            </span>
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              onClick={() => removeImpactMetric(index)}
                              className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Additional Details */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div>
                  <Label className="text-sm font-medium text-[#F6F6F6] mb-2 block">
                    Project Tags *
                  </Label>
                  <div className="flex gap-2 mb-3">
                    <Input
                      placeholder="Add a tag..."
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addTag()}
                      className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] focus:border-[#328CC1]"
                    />
                    <Button
                      type="button"
                      onClick={addTag}
                      className="bg-[#145214] hover:bg-[#145214]/80 text-white"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.tags.map((tag, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="border-[#328CC1]/30 text-[#328CC1] flex items-center gap-1"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="hover:text-white"
                          aria-label={`Remove tag ${tag}`}
                          title={`Remove tag ${tag}`}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-[#F6F6F6] mb-2 block">
                    Project Objectives *
                  </Label>
                  <div className="flex gap-2 mb-3">
                    <Input
                      placeholder="Add an objective..."
                      value={newObjective}
                      onChange={(e) => setNewObjective(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addObjective()}
                      className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] focus:border-[#328CC1]"
                    />
                    <Button
                      type="button"
                      onClick={addObjective}
                      className="bg-[#145214] hover:bg-[#145214]/80 text-white"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {formData.objectives.map((objective, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-black/20 rounded-lg">
                        <span className="text-sm">{objective}</span>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => removeObjective(index)}
                          className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Project Preview */}
                <div className="mt-8 p-4 bg-black/20 rounded-lg border border-[#328CC1]/20">
                  <h3 className="text-lg font-semibold text-[#328CC1] mb-4">Project Preview</h3>
                  <div className="space-y-3 text-sm">
                    <div><strong>Title:</strong> {formData.title}</div>
                    <div><strong>Category:</strong> {categories.find(c => c.id === formData.category)?.label}</div>
                    <div><strong>Location:</strong> {formData.location}</div>
                    <div><strong>Funding Goal:</strong> ${formData.fundingGoal?.toLocaleString()}</div>
                    <div><strong>Duration:</strong> {formData.startDate} to {formData.endDate}</div>
                    <div><strong>Tags:</strong> {formData.tags.join(", ")}</div>
                    <div><strong>Objectives:</strong> {formData.objectives.length} defined</div>
                    <div><strong>Impact Metrics:</strong> {formData.expectedImpact.length} defined</div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
            className="border-[#328CC1]/30 text-[#328CC1] hover:bg-[#328CC1] hover:text-white bg-transparent"
          >
            Previous
          </Button>

          <div className="flex gap-3">
            {currentStep < 4 ? (
              <Button
                onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}
                disabled={!isStepValid(currentStep)}
                className="bg-[#328CC1] hover:bg-[#328CC1]/80 text-white"
              >
                Next Step
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={!isStepValid(currentStep) || isSubmitting}
                className="bg-[#145214] hover:bg-[#145214]/80 text-white"
              >
                {isSubmitting ? (
                  <>Creating Project...</>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Create Project
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
