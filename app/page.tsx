"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  Heart, 
  Camera, 
  MessageSquare, 
  Lightbulb, 
  BarChart3, 
  Apple, 
  Play, 
  Shield,
  ArrowRight,
  Sparkles,
  Star,
  Instagram,
  Mail
} from "lucide-react"

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-rose-900 text-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-rose-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Hero Section */}
      <section className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-3 text-sm">
              <Heart className="w-4 h-4 text-red-400" />
              <span className="text-gray-200">Your Personal Nutrition Analysis Companion</span>
              <Sparkles className="w-4 h-4 text-yellow-400" />
            </div>
            
            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent leading-tight">
                HeartHealth
                <span className="bg-gradient-to-r from-red-400 to-pink-500 bg-clip-text text-transparent">AI</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Analyze your food choices with AI-powered nutrition insights,
                personalized dietary recommendations, and intelligent food tracking.
              </p>
            </div>
            
            {/* App Store Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <a 
                href="https://apps.apple.com/us/app/hearthealthai/id6743356123" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group relative overflow-hidden bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-center space-x-3">
                  <Apple className="w-8 h-8 text-white" />
                  <div className="text-left">
                    <div className="text-xs text-gray-300">Download on the</div>
                    <div className="text-lg font-semibold text-white">App Store</div>
                  </div>
                </div>
              </a>
              
              <a 
                href="https://play.google.com/store/apps/details?id=com.reidglaze.hearthealthai&utm_source=na_Med" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group relative overflow-hidden bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-center space-x-3">
                  <Play className="w-8 h-8 text-white" />
                  <div className="text-left">
                    <div className="text-xs text-gray-300">Get it on</div>
                    <div className="text-lg font-semibold text-white">Google Play</div>
                  </div>
                </div>
              </a>
            </div>

            {/* CTA Button */}
            <div className="pt-6">
              <Button className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-8 py-6 text-lg rounded-2xl shadow-2xl hover:shadow-red-500/25 transform hover:scale-105 transition-all duration-300">
                Start Your Nutrition Journey
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Smart Food Analysis for 
              <span className="bg-gradient-to-r from-red-400 to-pink-500 bg-clip-text text-transparent"> Better Nutrition</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Advanced AI technology analyzes your food photos to provide detailed nutritional 
              insights and personalized dietary recommendations.
            </p>
          </div>
          
          {/* Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={<Camera className="h-8 w-8" />}
              title="AI Food Analysis"
              description="Instantly analyze any meal with advanced computer vision and get comprehensive nutrition scores and food insights."
              gradient="from-blue-500 to-cyan-500"
            />
            
            <FeatureCard 
              icon={<MessageSquare className="h-8 w-8" />}
              title="Smart Assistant"
              description="Get personalized dietary advice from our AI nutrition coach trained on comprehensive food and nutrition data."
              gradient="from-purple-500 to-pink-500"
            />
            
            <FeatureCard 
              icon={<Lightbulb className="h-8 w-8" />}
              title="Custom Insights"
              description="Receive tailored nutrition recommendations based on your dietary preferences, allergies, and personal goals."
              gradient="from-green-500 to-teal-500"
            />
            
            <FeatureCard 
              icon={<BarChart3 className="h-8 w-8" />}
              title="Detailed Metrics"
              description="Track comprehensive nutrition data including processed foods, healthy fats, fiber, sodium, and other key nutrients."
              gradient="from-orange-500 to-red-500"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
            {/* Brand */}
            <div className="flex flex-col items-center md:items-start space-y-4">
              <div className="flex items-center space-x-2">
                <Heart className="w-8 h-8 text-red-500" />
                <span className="text-2xl font-bold text-white">HeartHealthAI</span>
              </div>
              <p className="text-gray-400 text-center md:text-left max-w-md">
                Your AI-powered companion for better nutrition choices through smart food analysis.
              </p>
            </div>

            {/* Legal Links */}
            <div className="flex flex-col items-center space-y-4">
              <div className="flex space-x-6">
                <a href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <a href="mailto:reid@hearthealthai.app" className="text-gray-400 hover:text-white transition-colors">
                  Support
                </a>
              </div>
              <div className="flex space-x-4">
                <a href="https://www.instagram.com/hearthealthai/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="mailto:reid@hearthealthai.app" className="text-gray-400 hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <Separator className="my-8 bg-white/10" />

          <div className="text-center">
            <p className="text-gray-400 text-sm">
              © 2025 Twin Tip Solutions LLC. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description, gradient }: { 
  icon: React.ReactNode, 
  title: string, 
  description: string,
  gradient: string
}) {
  return (
    <Card className="group relative overflow-hidden bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2">
      <CardContent className="p-8 relative z-10">
        {/* Icon with gradient background */}
        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
          <div className="text-white">
            {icon}
          </div>
        </div>
        
        <h3 className="text-xl font-semibold mb-4 text-white group-hover:text-gray-100 transition-colors">
          {title}
        </h3>
        
        <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors">
          {description}
        </p>

        {/* Hover effect overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
      </CardContent>
    </Card>
  )
} 