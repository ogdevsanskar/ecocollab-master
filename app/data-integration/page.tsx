"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Database,
  Globe,
  TreePine,
  Waves,
  Cloud,
  BarChart3,
  RefreshCw,
  MapPin,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  ExternalLink,
  Download,
  Filter,
  Calendar,
  Zap
} from "lucide-react"
import {
  environmentalDataService,
  type ForestData,
  type OceanHealthData,
  type UNEPEnvironmentalData,
  type ClimateData
} from "@/lib/api-clients"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
}

export default function DataIntegrationPage() {
  const [forestData, setForestData] = useState<ForestData[]>([])
  const [oceanData, setOceanData] = useState<OceanHealthData[]>([])
  const [unepData, setUnepData] = useState<UNEPEnvironmentalData[]>([])
  const [climateData, setClimateData] = useState<ClimateData[]>([])
  const [loading, setLoading] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<string>('')
  const [selectedCountry, setSelectedCountry] = useState('global')

  const dataSources = [
    {
      name: "Global Forest Watch",
      description: "Real-time forest monitoring and deforestation alerts",
      icon: TreePine,
      url: "https://www.globalforestwatch.org/",
      status: "connected",
      dataPoints: forestData.length,
      color: "text-green-400"
    },
    {
      name: "Ocean Health Index",
      description: "Marine ecosystem health and conservation metrics",
      icon: Waves,
      url: "http://ohi-science.org/",
      status: "connected",
      dataPoints: oceanData.length,
      color: "text-blue-400"
    },
    {
      name: "UNEP Environmental Data",
      description: "Global environmental indicators and assessments",
      icon: Globe,
      url: "https://wesr.unep.org/",
      status: "connected",
      dataPoints: unepData.length,
      color: "text-purple-400"
    },
    {
      name: "NASA Climate Data",
      description: "Satellite-based climate and atmospheric monitoring",
      icon: Cloud,
      url: "https://climate.nasa.gov/",
      status: "connected",
      dataPoints: climateData.length,
      color: "text-cyan-400"
    }
  ]

  const loadAllData = async () => {
    setLoading(true)
    try {
      const comprehensiveData = await environmentalDataService.getComprehensiveData(
        { lat: 0, lng: 0 },
        100
      )
      
      setForestData(comprehensiveData.forest.data)
      setOceanData(comprehensiveData.ocean.data)
      setUnepData(comprehensiveData.environmental.data)
      setClimateData(comprehensiveData.climate.data)
      setLastUpdated(new Date().toLocaleString())
    } catch (error) {
      console.error('Failed to load environmental data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadAllData()
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="w-4 h-4 text-green-400" />
      case 'error':
        return <AlertTriangle className="w-4 h-4 text-red-400" />
      default:
        return <RefreshCw className="w-4 h-4 text-yellow-400" />
    }
  }

  const ForestDataCard = ({ data }: { data: ForestData }) => (
    <Card className="glass-card hover-glow border-green-400/30">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-semibold text-green-400">{data.country} - {data.region}</h4>
          <Badge variant="outline" className="border-green-400/40 text-green-400">
            {data.year}
          </Badge>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Forest Loss:</span>
            <span className="text-red-400 font-semibold">{data.forestLoss.toLocaleString()} ha</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Forest Gain:</span>
            <span className="text-green-400 font-semibold">{data.forestGain.toLocaleString()} ha</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Alerts:</span>
            <span className="text-yellow-400 font-semibold">{data.alertsCount}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Intact Forest:</span>
            <span className="text-blue-400 font-semibold">{data.intactForestLandscapes}%</span>
          </div>
        </div>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-700">
          <span className="text-xs text-gray-400">
            <MapPin className="w-3 h-3 inline mr-1" />
            {data.latitude.toFixed(2)}, {data.longitude.toFixed(2)}
          </span>
          <div className="flex items-center">
            {data.forestLoss > data.forestGain ? (
              <TrendingDown className="w-4 h-4 text-red-400" />
            ) : (
              <TrendingUp className="w-4 h-4 text-green-400" />
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )

  const OceanDataCard = ({ data }: { data: OceanHealthData }) => (
    <Card className="glass-card hover-glow border-blue-400/30">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-semibold text-blue-400">{data.region}</h4>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="border-blue-400/40 text-blue-400">
              {data.overallScore}/100
            </Badge>
          </div>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Biodiversity:</span>
            <span className="font-semibold">{data.biodiversityScore}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Fishing Pressure:</span>
            <span className="font-semibold">{data.fishingPressureScore}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Marine Protected:</span>
            <span className="font-semibold">{data.marineProtectedAreaScore}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Clean Waters:</span>
            <span className="font-semibold">{data.cleanWatersScore}</span>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-gray-700">
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className={`bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full transition-all duration-500 progress-${Math.round(data.overallScore / 5) * 5}`}
            />
          </div>
          <div className="flex justify-between mt-1 text-xs text-gray-400">
            <span>{data.country}</span>
            <span>{data.year}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  const UNEPDataCard = ({ data }: { data: UNEPEnvironmentalData }) => (
    <Card className="glass-card hover-glow border-purple-400/30">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-semibold text-purple-400">{data.indicator}</h4>
          <Badge variant="outline" className="border-purple-400/40 text-purple-400">
            {data.category.replace('_', ' ')}
          </Badge>
        </div>
        <div className="text-center mb-3">
          <span className="text-3xl font-bold">{data.value}</span>
          <span className="text-gray-400 ml-2">{data.unit}</span>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Country:</span>
            <span className="font-semibold">{data.country}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Region:</span>
            <span className="font-semibold">{data.region}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Year:</span>
            <span className="font-semibold">{data.year}</span>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-gray-700 text-xs text-gray-400">
          Source: {data.source}
        </div>
      </CardContent>
    </Card>
  )

  const ClimateDataCard = ({ data }: { data: ClimateData }) => (
    <Card className="glass-card hover-glow border-cyan-400/30">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-semibold text-cyan-400">{data.location}</h4>
          <Badge variant="outline" className="border-cyan-400/40 text-cyan-400">
            Live Data
          </Badge>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-400">{data.temperature}°C</div>
            <div className="text-gray-400">Temperature</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">{data.humidity}%</div>
            <div className="text-gray-400">Humidity</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">{data.precipitation}mm</div>
            <div className="text-gray-400">Precipitation</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-400">{data.co2Level}ppm</div>
            <div className="text-gray-400">CO₂ Level</div>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-gray-700">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>
              <MapPin className="w-3 h-3 inline mr-1" />
              {data.coordinates.lat.toFixed(2)}, {data.coordinates.lng.toFixed(2)}
            </span>
            <span>AQI: {data.airQualityIndex}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="page-background simple-grid-pattern min-h-screen">
      <div className="relative z-10 min-h-screen text-white">
        <main className="container mx-auto px-4 py-20">
          {/* Header */}
          <motion.div 
            className="text-center mb-16"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            <motion.div 
              className="flex items-center justify-center space-x-4 mb-8"
              variants={fadeInUp}
            >
              <Badge className="glass-card hover-glow px-4 py-2 text-sm">
                <Database className="w-4 h-4 mr-2" />
                Global Data Integration
              </Badge>
              <Badge className="glass-card hover-glow px-4 py-2 text-sm">
                <Zap className="w-4 h-4 mr-2" />
                Real-time APIs
              </Badge>
            </motion.div>

            <motion.h1 
              className="text-6xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-blue-400 via-green-400 to-cyan-400 bg-clip-text text-transparent"
              variants={fadeInUp}
            >
              Environmental Data Hub
            </motion.h1>

            <motion.p 
              className="text-xl text-gray-300 mb-12 max-w-4xl mx-auto"
              variants={fadeInUp}
            >
              Connecting with global environmental databases including UNEP, Global Forest Watch, 
              Ocean Health Index, and NASA Climate Data for comprehensive analysis and insights.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
              variants={fadeInUp}
            >
              <Button
                onClick={loadAllData}
                disabled={loading}
                size="lg"
                className="magnetic-btn glass-card hover-glow px-8 py-4 text-lg font-semibold bg-gradient-to-r from-blue-500 to-green-500 border-0"
              >
                <RefreshCw className={`w-5 h-5 mr-2 ${loading ? 'animate-spin' : ''}`} />
                {loading ? "Loading Data..." : "Refresh All Data"}
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className="glass-card hover-lift px-8 py-4 text-lg font-semibold border-white/20 text-white hover:bg-white/10"
              >
                <Download className="w-5 h-5 mr-2" />
                Export Dataset
              </Button>
            </motion.div>
          </motion.div>

          {/* Data Sources Overview */}
          <motion.section 
            className="mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold mb-8 text-center">Connected Data Sources</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {dataSources.map((source, index) => {
                const IconComponent = source.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="glass-card hover-glow border-white/10 h-full">
                      <CardContent className="p-6 text-center">
                        <div className="flex items-center justify-between mb-4">
                          <IconComponent className={`w-8 h-8 ${source.color}`} />
                          {getStatusIcon(source.status)}
                        </div>
                        <h3 className="font-semibold mb-2">{source.name}</h3>
                        <p className="text-sm text-gray-300 mb-4">{source.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-400">{source.dataPoints} records</span>
                          <Button size="sm" variant="ghost" className="p-1">
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </motion.section>

          {/* Data Visualization Tabs */}
          <motion.section 
            className="mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Tabs defaultValue="forest" className="w-full">
              <div className="flex items-center justify-between mb-8">
                <TabsList className="glass-card">
                  <TabsTrigger value="forest" className="flex items-center space-x-2">
                    <TreePine className="w-4 h-4" />
                    <span>Forest Data</span>
                  </TabsTrigger>
                  <TabsTrigger value="ocean" className="flex items-center space-x-2">
                    <Waves className="w-4 h-4" />
                    <span>Ocean Health</span>
                  </TabsTrigger>
                  <TabsTrigger value="unep" className="flex items-center space-x-2">
                    <Globe className="w-4 h-4" />
                    <span>UNEP Data</span>
                  </TabsTrigger>
                  <TabsTrigger value="climate" className="flex items-center space-x-2">
                    <Cloud className="w-4 h-4" />
                    <span>Climate Data</span>
                  </TabsTrigger>
                </TabsList>
                
                <div className="flex items-center space-x-4">
                  <Button variant="outline" size="sm" className="glass-card">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm" className="glass-card">
                    <Calendar className="w-4 h-4 mr-2" />
                    Date Range
                  </Button>
                </div>
              </div>

              <TabsContent value="forest">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {forestData.map((data, index) => (
                    <motion.div
                      key={data.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <ForestDataCard data={data} />
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="ocean">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {oceanData.map((data, index) => (
                    <motion.div
                      key={data.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <OceanDataCard data={data} />
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="unep">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {unepData.map((data, index) => (
                    <motion.div
                      key={data.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <UNEPDataCard data={data} />
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="climate">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {climateData.map((data, index) => (
                    <motion.div
                      key={data.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <ClimateDataCard data={data} />
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </motion.section>

          {/* Statistics Summary */}
          <motion.section 
            className="mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Card className="glass-card border-white/20">
              <CardHeader>
                <CardTitle className="text-center text-2xl mb-4">
                  Global Environmental Data Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold text-green-400 mb-2">
                      {forestData.reduce((sum, item) => sum + item.forestLoss, 0).toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-300">Total Forest Loss (ha)</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-blue-400 mb-2">
                      {oceanData.length > 0 ? 
                        (oceanData.reduce((sum, item) => sum + item.overallScore, 0) / oceanData.length).toFixed(1)
                        : '0'
                      }
                    </div>
                    <div className="text-sm text-gray-300">Avg Ocean Health Score</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-purple-400 mb-2">
                      {unepData.length}
                    </div>
                    <div className="text-sm text-gray-300">Environmental Indicators</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-cyan-400 mb-2">
                      {climateData.length > 0 ? 
                        (climateData.reduce((sum, item) => sum + item.co2Level, 0) / climateData.length).toFixed(1)
                        : '0'
                      }
                    </div>
                    <div className="text-sm text-gray-300">Avg CO₂ Level (ppm)</div>
                  </div>
                </div>
                {lastUpdated && (
                  <div className="text-center text-sm text-gray-400 mt-6">
                    Last updated: {lastUpdated}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.section>

          {/* API Integration Information */}
          <motion.section 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Card className="glass-card border-white/20">
              <CardHeader>
                <CardTitle className="text-center text-2xl mb-4">
                  API Integration Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center">
                    <BarChart3 className="w-12 h-12 text-blue-400 mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">Real-time Analytics</h4>
                    <p className="text-sm text-gray-300">Live data processing and visualization</p>
                  </div>
                  <div className="text-center">
                    <Database className="w-12 h-12 text-green-400 mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">Data Aggregation</h4>
                    <p className="text-sm text-gray-300">Multiple sources unified in one platform</p>
                  </div>
                  <div className="text-center">
                    <RefreshCw className="w-12 h-12 text-purple-400 mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">Auto-sync</h4>
                    <p className="text-sm text-gray-300">Automatic data synchronization</p>
                  </div>
                  <div className="text-center">
                    <ExternalLink className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">API Access</h4>
                    <p className="text-sm text-gray-300">RESTful API for external integration</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.section>
        </main>
      </div>
    </div>
  )
}
