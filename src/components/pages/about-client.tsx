
'use client'

import { Button } from '@/components/ui/button'
import { FloatingParticles } from '@/components/ui/floating-particles'
import {
  Award,
  BookOpen,
  Eye,
  Github,
  Globe,
  Heart,
  Lightbulb,
  Linkedin,
  Mail,
  MessageSquare,
  Quote,
  Rocket,
  Shield,
  Star,
  Target,
  Twitter,
  Users
} from 'lucide-react'
import { useEffect, useState } from 'react'

const teamMembers = [
  {
    name: 'Dr. Sarah Chen',
    role: 'Founder & Chief Scientific Officer',
    bio: 'Quantum physicist turned science communicator, passionate about making complex concepts accessible.',
    image: '/team/sarah.jpg',
    expertise: ['Quantum Computing', 'Science Communication', 'Education'],
    social: { twitter: '@sarahchen', linkedin: 'sarahchen-phd' }
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Head of Engineering',
    bio: 'Full-stack engineer with a background in sustainable technologies and green computing.',
    image: '/team/marcus.jpg',
    expertise: ['Software Engineering', 'Green Tech', 'Platform Architecture'],
    social: { github: 'marcusrdev', twitter: '@marcustech' }
  },
  {
    name: 'Dr. Elena Vasquez',
    role: 'Community Director',
    bio: 'Mathematics professor and advocate for diversity in STEM fields.',
    image: '/team/elena.jpg',
    expertise: ['Mathematics', 'Community Building', 'STEM Diversity'],
    social: { linkedin: 'elena-vasquez-phd', twitter: '@elenavmath' }
  },
  {
    name: 'Prof. James Park',
    role: 'Research Partnerships Lead',
    bio: 'Biomedical engineer fostering collaborations between academia and industry.',
    image: '/team/james.jpg',
    expertise: ['Biomedical Engineering', 'Research Collaboration', 'Innovation'],
    social: { linkedin: 'james-park-prof' }
  }
]

const values = [
  {
    icon: Eye,
    title: 'Transparency',
    description: 'Open science, peer review, and honest communication about research processes and findings.'
  },
  {
    icon: Users,
    title: 'Inclusivity',
    description: 'Welcoming voices from all backgrounds, disciplines, and levels of expertise in the STEM community.'
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Encouraging creative thinking, interdisciplinary collaboration, and breakthrough discoveries.'
  },
  {
    icon: Shield,
    title: 'Quality',
    description: 'Maintaining high standards for content accuracy, scientific rigor, and educational value.'
  },
  {
    icon: Globe,
    title: 'Accessibility',
    description: 'Making scientific knowledge accessible to everyone, regardless of background or location.'
  },
  {
    icon: MessageSquare,
    title: 'Collaboration',
    description: 'Fostering meaningful connections and productive discussions within the scientific community.'
  }
]

const stats = [
  { value: '50K+', label: 'Active Researchers', icon: Users },
  { value: '125K+', label: 'Published Articles', icon: BookOpen },
  { value: '200+', label: 'Institutions', icon: Award },
  { value: '95%', label: 'Satisfaction Rate', icon: Star },
]

const milestones = [
  { year: '2019', title: 'Founded', description: 'STEM Stories launched with a vision to revolutionize scientific communication' },
  { year: '2020', title: 'Community Growth', description: 'Reached 10,000 active members and launched peer review system' },
  { year: '2021', title: 'Partnership Expansion', description: 'Partnered with 50+ universities and research institutions worldwide' },
  { year: '2022', title: 'AI Integration', description: 'Introduced AI-powered research matching and content recommendations' },
  { year: '2023', title: 'Global Recognition', description: 'Received the Digital Innovation in Science Communication Award' },
  { year: '2024', title: 'Platform 2.0', description: 'Launched next-generation platform with enhanced collaboration tools' },
]

export function AboutClient() {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['mission', 'values', 'team', 'story']
      const scrollPosition = window.scrollY + window.innerHeight / 2

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-stem-pale-blue/15 via-background to-stem-pale-blue/5 dark:from-stem-dark-blue/25 dark:via-background dark:to-stem-darker-blue/15" />
        <div className="absolute inset-0 opacity-20 dark:opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 75%, rgb(var(--color-stem-pink)) 0%, transparent 50%),
                              radial-gradient(circle at 75% 25%, rgb(var(--color-stem-blue)) 0%, transparent 50%),
                              radial-gradient(circle at 50% 50%, rgb(var(--color-stem-purple)) 0%, transparent 50%)`,
            filter: 'blur(60px)'
          }}
        />
      </div>

      <FloatingParticles />
  

      <main className="relative z-10 min-h-screen">
        {/* Hero Section */}
        <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <div className="flex items-center justify-center mb-8">
              <Heart className="w-16 h-16 text-stem-pink mr-4 animate-pulse" />
              <div className="w-3 h-3 bg-stem-yellow rounded-full animate-bounce mx-2" />
              <div className="w-3 h-3 bg-stem-blue rounded-full animate-bounce mx-2" style={{ animationDelay: '0.1s' }} />
              <div className="w-3 h-3 bg-stem-green rounded-full animate-bounce mx-2" style={{ animationDelay: '0.2s' }} />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-foreground">About </span>
              <span className="bg-gradient-to-r from-stem-purple via-stem-pink to-stem-blue bg-clip-text text-transparent">
                STEM Stories
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto mb-12 leading-relaxed">
              We're on a mission to <strong>democratize scientific knowledge</strong> and foster a global community 
              where curiosity drives discovery and innovation knows no boundaries.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon
                return (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center mb-3">
                      <IconComponent className="w-6 h-6 text-stem-purple mr-2" />
                      <div className="text-3xl md:text-4xl font-bold text-foreground">{stat.value}</div>
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section id="mission" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 flex items-center">
                  <Target className="w-8 h-8 mr-4 text-stem-purple" />
                  Our Mission
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  STEM Stories exists to break down the barriers between scientific discovery and public understanding. 
                  We believe that everyone deserves access to the wonder and knowledge that drives human progress.
                </p>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  By connecting researchers, educators, students, and curious minds from around the world, 
                  we're creating a vibrant ecosystem where ideas flourish and collaboration thrives.
                </p>
                <Button className="bg-gradient-to-r from-stem-purple to-stem-pink text-white text-lg px-8 py-3">
                  <Rocket className="w-5 h-5 mr-2" />
                  Join Our Mission
                </Button>
              </div>
              
              <div className="relative">
                <div className="bg-gradient-to-br from-stem-purple/20 to-stem-pink/20 rounded-3xl p-8 backdrop-blur">
                  <Quote className="w-12 h-12 text-stem-purple mb-6" />
                  <blockquote className="text-xl font-medium text-foreground mb-6">
                    "Science is not just about facts and figures—it's about wonder, curiosity, and the endless pursuit of understanding. 
                    That's what we celebrate here."
                  </blockquote>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-stem-purple to-stem-pink rounded-full flex items-center justify-center mr-4">
                      <Heart className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">STEM Stories Team</div>
                      <div className="text-sm text-muted-foreground">Founders</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section id="values" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Our Core Values</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                These principles guide everything we do, from product development to community building.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, index) => {
                const IconComponent = value.icon
                return (
                  <div key={index} className="bg-background/60 backdrop-blur border border-border/30 rounded-2xl p-6 hover:shadow-lg transition-all transform hover:-translate-y-1">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-stem-purple to-stem-pink rounded-xl flex items-center justify-center mr-4">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">{value.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section id="team" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 flex items-center justify-center">
                <Users className="w-8 h-8 mr-4 text-stem-blue" />
                Meet Our Team
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Passionate scientists, engineers, and educators working together to transform how we share and discover knowledge.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <div key={index} className="bg-background/60 backdrop-blur border border-border/30 rounded-2xl p-6 text-center hover:shadow-lg transition-all transform hover:-translate-y-1">
                  <div className="w-24 h-24 bg-gradient-to-br from-stem-blue to-stem-purple rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-12 h-12 text-white" />
                  </div>
                  
                  <h3 className="text-lg font-semibold text-foreground mb-1">{member.name}</h3>
                  <p className="text-sm text-stem-purple font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{member.bio}</p>
                  
                  <div className="flex flex-wrap gap-1 justify-center mb-4">
                    {member.expertise.map((skill, i) => (
                      <span key={i} className="px-2 py-1 bg-muted/50 text-xs rounded-md">
                        {skill}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-center space-x-3">
                    {member.social.twitter && (
                      <Button variant="ghost" size="sm" className="p-2">
                        <Twitter className="w-4 h-4" />
                      </Button>
                    )}
                    {member.social.linkedin && (
                      <Button variant="ghost" size="sm" className="p-2">
                        <Linkedin className="w-4 h-4" />
                      </Button>
                    )}
                    {member.social.github && (
                      <Button variant="ghost" size="sm" className="p-2">
                        <Github className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story/Timeline Section */}
        <section id="story" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Our Journey</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                From a small idea to a global platform connecting the world's brightest minds.
              </p>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-stem-purple via-stem-pink to-stem-blue"></div>
              
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div key={index} className="relative flex items-start">
                    <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-stem-purple to-stem-pink rounded-full text-white font-bold text-lg z-10">
                      {milestone.year}
                    </div>
                    <div className="ml-8 bg-background/60 backdrop-blur border border-border/30 rounded-xl p-6 flex-1">
                      <h3 className="text-xl font-semibold text-foreground mb-2">{milestone.title}</h3>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-br from-stem-purple via-stem-pink to-stem-blue rounded-3xl p-12 text-white relative overflow-hidden">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
              </div>
              
              <div className="relative">
                <h3 className="text-4xl md:text-5xl font-bold mb-6">Join Our Community</h3>
                <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed">
                  Ready to be part of something bigger? Connect with curious minds, share your discoveries, 
                  and help shape the future of scientific communication.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-white text-purple-600 hover:bg-white/90 text-lg px-8 py-3">
                    <Users className="w-5 h-5 mr-2" />
                    Get Started Today
                  </Button>
                  <Button variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600 text-lg px-8 py-3">
                    <Mail className="w-5 h-5 mr-2" />
                    Contact Us
                  </Button>
                </div>
                
                <div className="mt-12 flex items-center justify-center space-x-8">
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-1">24/7</div>
                    <div className="text-sm opacity-80">Community Support</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-1">Free</div>
                    <div className="text-sm opacity-80">Forever Plan</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-1">Global</div>
                    <div className="text-sm opacity-80">Reach</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}