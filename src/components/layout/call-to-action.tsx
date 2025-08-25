// src/components/layout/call-to-action.tsx - Enhanced version
'use client'

import { Button } from '@/components/ui/button'
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronRight,
  Globe,
  Heart,
  Shield,
  Sparkles,
  Star,
  TrendingUp,
  Users
} from 'lucide-react'
import { useEffect, useState } from 'react'

export function CallToAction() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('cta-section')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const features = [
    {
      icon: BookOpen,
      title: 'Easy Publishing',
      description: 'Write and publish your research with our intuitive STEM-focused editor',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Users,
      title: 'Global Community',
      description: 'Connect with 50,000+ researchers, students, and innovators worldwide',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Award,
      title: 'Recognition & Impact',
      description: 'Get recognized for your contributions and track your scientific impact',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Shield,
      title: 'Peer Review',
      description: 'Quality assurance through our community-driven peer review system',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: TrendingUp,
      title: 'Analytics',
      description: 'Track engagement and see how your work influences the community',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      icon: Globe,
      title: 'Open Science',
      description: 'Contribute to the global movement of accessible scientific knowledge',
      color: 'from-teal-500 to-cyan-500'
    }
  ]

  const stats = [
    { value: '50K+', label: 'Active Researchers' },
    { value: '125K+', label: 'Published Articles' },
    { value: '200+', label: 'Institutions' },
    { value: '95%', label: 'Satisfaction Rate' }
  ]

  return (
    <section 
      id="cta-section"
      className="relative py-20 bg-gradient-to-br from-stem-purple via-stem-pink to-stem-blue overflow-hidden"
    >
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        {/* Primary overlay */}
        <div className="absolute inset-0 bg-black/20" />
        
        {/* Animated gradient mesh */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%),
              radial-gradient(circle at 40% 40%, rgba(255,255,255,0.05) 0%, transparent 50%)
            `
          }}
        />
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${8 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30" />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-6xl mx-auto">
          
          {/* Main CTA Content */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="flex items-center justify-center mb-6">
              <Heart className="w-12 h-12 text-white/80 mr-4 animate-pulse" />
              <Sparkles className="w-8 h-8 text-yellow-300 animate-bounce" />
              <Heart className="w-12 h-12 text-white/80 ml-4 animate-pulse" />
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Share Your{' '}
              <span className="relative">
                <span className="relative z-10">STEM Story</span>
                <div className="absolute inset-0 bg-white/20 rounded-lg blur-lg animate-pulse" />
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-4xl mx-auto leading-relaxed">
              Join the world's most passionate community of researchers, students, and innovators. 
              Every discovery starts with curiosity. Every breakthrough begins with a question.
              <br />
              <strong className="text-yellow-300">What's your story?</strong>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Button
                size="lg"
                className="group bg-white text-stem-purple hover:bg-white/95 hover:shadow-2xl transform hover:scale-110 transition-all duration-300 text-lg px-10 py-5 rounded-2xl font-bold"
              >
                <BookOpen className="mr-3 w-6 h-6 group-hover:rotate-12 transition-transform" />
                Start Writing Today
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                className="group border-2 border-white/40 text-white hover:bg-white/10 backdrop-blur-sm text-lg px-10 py-5 rounded-2xl font-bold transition-all duration-300 hover:border-white/60"
              >
                <Users className="mr-3 w-6 h-6 group-hover:scale-110 transition-transform" />
                Explore Community
                <ChevronRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="text-center transform hover:scale-105 transition-transform cursor-default"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-white/80 text-sm md:text-base">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Features Grid */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-12">
              Why Choose STEM Stories?
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const IconComponent = feature.icon
                return (
                  <div 
                    key={index}
                    className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 hover:border-white/30 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl"
                  >
                    <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="text-lg font-bold text-white mb-3 group-hover:text-yellow-300 transition-colors">
                      {feature.title}
                    </h4>
                    <p className="text-white/80 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Final CTA */}
          <div className={`mt-16 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-3xl p-8">
              <div className="flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-yellow-300 fill-current" />
                <Star className="w-8 h-8 text-yellow-300 fill-current mx-2" />
                <Star className="w-6 h-6 text-yellow-300 fill-current" />
              </div>
              <p className="text-white text-lg mb-6">
                "STEM Stories transformed how I share my research. The community feedback helped me refine my ideas and connect with collaborators worldwide."
              </p>
              <div className="text-white/80 text-sm">
                <strong>Dr. Sarah Chen</strong> • Quantum Physicist • MIT
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced CSS animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(120deg); }
          66% { transform: translateY(-20px) rotate(240deg); }
        }
        
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        
        @media (prefers-reduced-motion: reduce) {
          .animate-float {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}