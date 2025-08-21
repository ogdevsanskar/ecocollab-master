"use client"

import { useState, useEffect, useRef, Suspense, lazy } from "react"
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Wallet,
  Globe,
  TreePine,
  MapPin,
  Users,
  BookOpen,
  DollarSign,
  BarChart3,
  Camera,
  Shield,
  ArrowRight,
  Zap,
  CheckCircle,
  Sparkles,
  Leaf,
  Star,
  TrendingUp,
  Award,
  Heart,
  Eye,
  Target,
  Lightbulb,
} from "lucide-react"
import Link from "next/link"

// Lazy load heavy components
const SplineEarthBackground = lazy(() => import("@/components/spline-earth-background"))

// Loading fallback for Spline
function SplineLoadingSkeleton() {
  return (
    <div className="fixed inset-0 z-0 bg-gradient-to-br from-slate-950 via-blue-950 to-emerald-950">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#328CC1] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#328CC1] text-sm">Loading 3D Earth...</p>
        </div>
      </div>
    </div>
  )
}

// Type declaration for ethereum
declare global {
  interface Window {
    ethereum?: any
  }
}

interface WalletState {
  isConnected: boolean
  address: string | null
  balance: string | null
  chainId: number | null
  role: string | null
  isVerified: boolean
  nftBadges: string[]
}

// Animation variants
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

export default function EnhancedLandingPage() {
  const [wallet, setWallet] = useState<WalletState>({
    isConnected: false,
    address: null,
    balance: null,
    chainId: null,
    role: null,
    isVerified: false,
    nftBadges: [],
  })
  const [isConnecting, setIsConnecting] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, -50])

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const connectWallet = async () => {
    setIsConnecting(true)
    try {
      if (typeof window !== "undefined" && window.ethereum) {
        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" })
        const chainId = await window.ethereum.request({ method: "eth_chainId" })
        const balance = await window.ethereum.request({
          method: "eth_getBalance",
          params: [accounts[0], "latest"],
        })

        const mockRoles = ["Government", "NGO", "Researcher", "Community Leader", "Student"]
        const selectedRole = mockRoles[Math.floor(Math.random() * mockRoles.length)]
        const mockBadges = ["Climate Advocate", "Data Contributor", "Project Funder"]

        setWallet({
          isConnected: true,
          address: accounts[0],
          balance: (Number.parseInt(balance, 16) / 1e18).toFixed(4),
          chainId: Number.parseInt(chainId, 16),
          role: selectedRole,
          isVerified: true,
          nftBadges: mockBadges,
        })
      } else {
        alert("Please install MetaMask or another Web3 wallet")
      }
    } catch (error) {
      console.error("Failed to connect wallet:", error)
    } finally {
      setIsConnecting(false)
    }
  }

  const disconnectWallet = () => {
    setWallet({
      isConnected: false,
      address: null,
      balance: null,
      chainId: null,
      role: null,
      isVerified: false,
      nftBadges: [],
    })
  }

  const features = [
    {
      icon: Users,
      title: "Multi-Stakeholder Collaboration",
      description: "Unite governments, academics, NGOs, and communities for environmental action",
      color: "#328CC1",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Camera,
      title: "Crowdsourced Data Collection",
      description: "Collect real-time environmental data from citizen scientists worldwide",
      color: "#145214",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: DollarSign,
      title: "Blockchain Funding",
      description: "Transparent, secure funding for environmental projects using cryptocurrency",
      color: "#0B3C5D",
      gradient: "from-indigo-500 to-blue-500",
    },
    {
      icon: BarChart3,
      title: "AI-Powered Analytics",
      description: "Advanced insights and predictions from environmental data",
      color: "#328CC1",
      gradient: "from-purple-500 to-blue-500",
    },
    {
      icon: MapPin,
      title: "Interactive Maps",
      description: "Visualize environmental changes and project locations globally",
      color: "#145214",
      gradient: "from-green-500 to-teal-500",
    },
    {
      icon: BookOpen,
      title: "Climate Education",
      description: "Learn about climate science and conservation strategies",
      color: "#0B3C5D",
      gradient: "from-orange-500 to-red-500",
    },
  ]

  const stats = [
    { label: "Active Projects", value: "156", icon: TreePine, color: "text-green-400" },
    { label: "Total Funded", value: "$2.4M", icon: DollarSign, color: "text-blue-400" },
    { label: "Contributors", value: "12.8K", icon: Users, color: "text-purple-400" },
    { label: "Data Points", value: "45.2K", icon: BarChart3, color: "text-cyan-400" },
  ]

  const achievements = [
    { icon: Award, label: "Climate Innovation Award 2024", color: "text-yellow-400" },
    { icon: TrendingUp, label: "50% Reduction in Project Time", color: "text-green-400" },
    { icon: Heart, label: "10M+ Lives Impacted", color: "text-red-400" },
    { icon: Target, label: "95% Project Success Rate", color: "text-blue-400" },
  ]

  const AnimatedCounter = ({ end, duration = 2 }: { end: number; duration?: number }) => {
    const [count, setCount] = useState(0)
    const countRef = useRef(null)
    const isInView = useInView(countRef)

    useEffect(() => {
      if (isInView) {
        let startTime: number
        const animate = (currentTime: number) => {
          if (!startTime) startTime = currentTime
          const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
          setCount(Math.floor(progress * end))
          if (progress < 1) {
            requestAnimationFrame(animate)
          }
        }
        requestAnimationFrame(animate)
      }
    }, [isInView, end, duration])

    return <span ref={countRef}>{count}</span>
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Spline 3D Earth Background - Only on Landing Page */}
      <Suspense fallback={<SplineLoadingSkeleton />}>
        <SplineEarthBackground fullscreen />
      </Suspense>
      
      {/* Clean Background - Spline 3D background will be handled by layout */}
      <motion.div 
        className="fixed inset-0 w-full h-full z-0"
        style={{ y }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/30 via-blue-950/30 to-emerald-950/30" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
      </motion.div>

      <div className="relative z-10 min-h-screen text-white">
        <main>
          {/* Hero Section */}
          <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-4">
            <motion.div 
              className="container mx-auto text-center max-w-6xl"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {/* Badges */}
              <motion.div 
                className="flex items-center justify-center space-x-4 mb-8"
                variants={fadeInUp}
              >
                <Badge className="glass-card hover-glow px-4 py-2 text-sm">
                  <Zap className="w-4 h-4 mr-2" />
                  Web3 Powered
                </Badge>
                <Badge className="glass-card hover-glow px-4 py-2 text-sm">
                  <Globe className="w-4 h-4 mr-2" />
                  Global Impact
                </Badge>
                {wallet.isConnected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <Badge className="bg-green-500/20 text-green-300 border-green-400/40 px-4 py-2">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Wallet Connected
                    </Badge>
                  </motion.div>
                )}
              </motion.div>

              {/* Main Headline */}
              <motion.h1 
                className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-blue-400 via-cyan-300 to-green-400 bg-clip-text text-transparent leading-tight"
                variants={fadeInUp}
              >
                Climate Action Through
                <motion.span 
                  className="block"
                  animate={{
                    y: [0, -20, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: [0.4, 0.0, 0.2, 1]
                  }}
                >
                  Collaboration
                </motion.span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p 
                className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed max-w-4xl mx-auto"
                variants={fadeInUp}
              >
                Unite stakeholders worldwide to monitor, fund, and protect our environment using 
                <span className="text-blue-400 font-semibold"> blockchain technology</span>, 
                <span className="text-green-400 font-semibold"> AI-powered insights</span>, and 
                <span className="text-cyan-400 font-semibold"> crowdsourced data collection</span>.
              </motion.p>

              {/* Action Buttons */}
              <motion.div 
                className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
                variants={fadeInUp}
              >
                {!wallet.isConnected ? (
                  <Button
                    onClick={connectWallet}
                    disabled={isConnecting}
                    size="lg"
                    className="magnetic-btn glass-card hover-glow px-8 py-4 text-lg font-semibold bg-gradient-to-r from-blue-500 to-cyan-500 border-0"
                  >
                    <Wallet className="w-5 h-5 mr-2" />
                    {isConnecting ? "Connecting..." : "Connect Wallet"}
                  </Button>
                ) : (
                  <Link href="/dashboard">
                    <Button
                      size="lg"
                      className="magnetic-btn glass-card hover-glow px-8 py-4 text-lg font-semibold bg-gradient-to-r from-green-500 to-emerald-500 border-0"
                    >
                      <Globe className="w-5 h-5 mr-2" />
                      Explore Platform
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                )}
                
                <Link href="/projects">
                  <Button
                    size="lg"
                    variant="outline"
                    className="glass-card hover-lift px-8 py-4 text-lg font-semibold border-white/20 text-white hover:bg-white/10"
                  >
                    <TreePine className="w-5 h-5 mr-2" />
                    View Projects
                  </Button>
                </Link>
              </motion.div>

              {/* Achievement Badges */}
              <motion.div 
                className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
                variants={staggerContainer}
              >
                {achievements.map((achievement, index) => {
                  const IconComponent = achievement.icon
                  return (
                    <motion.div
                      key={index}
                      className="glass-card hover-scale p-4 rounded-lg text-center"
                      variants={fadeInUp}
                      whileHover={{ scale: 1.05 }}
                    >
                      <IconComponent className={`w-8 h-8 mx-auto mb-2 ${achievement.color}`} />
                      <p className="text-sm text-gray-300">{achievement.label}</p>
                    </motion.div>
                  )
                })}
              </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div 
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
                <motion.div 
                  className="w-1 h-3 bg-white rounded-full mt-2"
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </motion.div>
          </section>

          {/* Connected Wallet Section */}
          <AnimatePresence>
            {wallet.isConnected && (
              <motion.section 
                className="container mx-auto px-4 py-16"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="glass-card hover-glow border-blue-400/30">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                          Welcome to EcoChain, {wallet.role}!
                        </h3>
                        <p className="text-gray-300">Your verified status gives you access to exclusive features</p>
                      </div>
                      <motion.div 
                        className="flex items-center space-x-2"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Shield className="w-8 h-8 text-green-400" />
                        <span className="text-sm font-semibold text-green-400">Verified Account</span>
                      </motion.div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <motion.div 
                        className="text-center p-6 glass-card rounded-lg hover-lift"
                        whileHover={{ y: -5 }}
                      >
                        <DollarSign className="w-12 h-12 text-blue-400 mx-auto mb-3" />
                        <h4 className="font-semibold mb-2">Crypto Funding</h4>
                        <p className="text-sm text-gray-300">Fund projects with ETH, USDT, USDC, and more</p>
                      </motion.div>
                      
                      <motion.div 
                        className="text-center p-6 glass-card rounded-lg hover-lift"
                        whileHover={{ y: -5 }}
                      >
                        <Shield className="w-12 h-12 text-green-400 mx-auto mb-3" />
                        <h4 className="font-semibold mb-2">On-Chain Identity</h4>
                        <p className="text-sm text-gray-300">Your role and contributions are verified on blockchain</p>
                      </motion.div>
                      
                      <motion.div 
                        className="text-center p-6 glass-card rounded-lg hover-lift"
                        whileHover={{ y: -5 }}
                      >
                        <BarChart3 className="w-12 h-12 text-purple-400 mx-auto mb-3" />
                        <h4 className="font-semibold mb-2">DAO Governance</h4>
                        <p className="text-sm text-gray-300">Vote on project funding and platform decisions</p>
                      </motion.div>
                    </div>

                    <div className="mt-6 flex items-center justify-center">
                      <Button
                        onClick={disconnectWallet}
                        variant="outline"
                        className="border-red-500/40 text-red-400 hover:bg-red-500/10 bg-transparent"
                      >
                        Disconnect Wallet
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.section>
            )}
          </AnimatePresence>

          {/* Stats Section */}
          <section className="container mx-auto px-4 py-20">
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {stats.map((stat, index) => {
                const IconComponent = stat.icon
                return (
                  <motion.div key={index} variants={fadeInUp}>
                    <Card className="glass-card hover-glow text-center border-white/10">
                      <CardContent className="p-6">
                        <IconComponent className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} />
                        <p className="text-3xl font-bold mb-1">
                          <AnimatedCounter end={parseInt(stat.value.replace(/[^0-9]/g, ''))} />
                          {stat.value.replace(/[0-9]/g, '')}
                        </p>
                        <p className="text-sm text-gray-300">{stat.label}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </motion.div>
          </section>

          {/* Features Section */}
          <section className="container mx-auto px-4 py-20">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                Powerful Features for Climate Action
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Comprehensive tools to monitor, fund, and protect our environment through collaborative action
              </p>
            </motion.div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {features.map((feature, index) => {
                const IconComponent = feature.icon
                return (
                  <motion.div key={index} variants={fadeInUp}>
                    <Card className="glass-card hover-glow group border-white/10 h-full">
                      <CardHeader>
                        <motion.div
                          className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          <IconComponent className="w-8 h-8 text-white" />
                        </motion.div>
                        <CardTitle className="text-xl">{feature.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-300 mb-4">{feature.description}</p>
                        <Button variant="ghost" className="text-blue-400 hover:text-blue-300 p-0 group">
                          Learn more 
                          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </motion.div>
          </section>

          {/* How It Works Section */}
          <section className="container mx-auto px-4 py-20">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                How EcoChain Works
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Simple steps to make a global environmental impact
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: "1",
                  title: "Connect & Collaborate",
                  description: "Join a global network of governments, researchers, NGOs, and communities working together for environmental protection.",
                  color: "from-blue-500 to-cyan-500"
                },
                {
                  step: "2", 
                  title: "Contribute Data",
                  description: "Upload environmental observations, photos, and measurements to build the world's largest climate database.",
                  color: "from-green-500 to-emerald-500"
                },
                {
                  step: "3",
                  title: "Fund & Monitor", 
                  description: "Support environmental projects with cryptocurrency and track their real-world impact through transparent blockchain funding.",
                  color: "from-purple-500 to-pink-500"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <div className="glass-card rounded-2xl p-8 hover-lift h-full">
                    <motion.div
                      className={`w-20 h-20 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center mx-auto mb-6`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="text-3xl font-bold text-white">{item.step}</span>
                    </motion.div>
                    <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="container mx-auto px-4 py-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Card className="glass-card border-white/20 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-green-600/20" />
                <CardContent className="p-12 text-center relative z-10">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-20 h-20 mx-auto mb-6"
                  >
                    <div className="w-full h-full bg-gradient-to-r from-blue-400 to-green-400 rounded-full flex items-center justify-center">
                      <Sparkles className="w-10 h-10 text-white" />
                    </div>
                  </motion.div>
                  
                  <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                    Ready to Make an Impact?
                  </h2>
                  <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                    Join thousands of environmental advocates using blockchain technology to create real change for our planet.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                    <Link href="/dashboard">
                      <Button 
                        size="lg" 
                        className="magnetic-btn glass-card hover-glow px-10 py-4 text-lg font-semibold bg-gradient-to-r from-blue-500 to-cyan-500 border-0"
                      >
                        <Wallet className="w-5 h-5 mr-2" />
                        Get Started Now
                      </Button>
                    </Link>
                    <Link href="/learning">
                      <Button
                        size="lg"
                        variant="outline"
                        className="glass-card hover-lift px-10 py-4 text-lg font-semibold border-white/20 text-white hover:bg-white/10"
                      >
                        <BookOpen className="w-5 h-5 mr-2" />
                        Learn More
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>
        </main>

        {/* Enhanced Footer */}
        <footer className="border-t border-white/10 glass-card mt-20">
          <div className="container mx-auto px-4 py-12">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-4 gap-8"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <motion.div variants={fadeInUp}>
                <div className="flex items-center space-x-3 mb-4">
                  <motion.div 
                    className="w-10 h-10 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center"
                    whileHover={{ rotate: 180 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Globe className="w-6 h-6 text-white" />
                  </motion.div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                    EcoChain
                  </span>
                </div>
                <p className="text-gray-300 mb-4">
                  Empowering global climate action through blockchain technology and collaborative environmental monitoring.
                </p>
                <div className="flex space-x-4">
                  {[...Array(4)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-10 h-10 glass-card rounded-lg flex items-center justify-center hover-glow cursor-pointer"
                      whileHover={{ scale: 1.1, y: -2 }}
                    >
                      <Star className="w-5 h-5 text-blue-400" />
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {["Platform", "Resources", "Connect"].map((category, categoryIndex) => (
                <motion.div key={category} variants={fadeInUp}>
                  <h4 className="font-semibold mb-4 text-lg">{category}</h4>
                  <div className="space-y-3">
                    {[
                      categoryIndex === 0 ? ["Dashboard", "Projects", "Collaboration", "Data Hub"] :
                      categoryIndex === 1 ? ["Learning", "Community", "Maps", "Funding"] :
                      ["Twitter", "Discord", "GitHub", "Documentation"]
                    ][0].map((link, linkIndex) => (
                      <motion.a
                        key={linkIndex}
                        href={categoryIndex === 0 ? `/${link.toLowerCase().replace(' ', '-')}` : "#"}
                        className="block text-gray-300 hover:text-blue-400 transition-colors"
                        whileHover={{ x: 5 }}
                      >
                        {link}
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div 
              className="border-t border-white/10 mt-8 pt-8 text-center"
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <p className="text-gray-300">
                © 2024 EcoChain. All rights reserved. Building a sustainable future through technology.
              </p>
            </motion.div>
          </div>
        </footer>
      </div>
    </div>
  )
}
