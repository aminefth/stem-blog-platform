
'use client'

import { Button } from '@/components/ui/button'
import { FloatingParticles } from '@/components/ui/floating-particles'
import {
  Atom,
  Brain,
  Calculator,
  Clock,
  Code2,
  Eye,
  FileText,
  Image as ImageIcon,
  Maximize2,
  Minimize2,
  Save,
  Settings,
  Sparkles,
  Target,
  Users,
  Zap
} from 'lucide-react'
import { useEffect, useState } from 'react'

export function EditorClient() {
  const [content, setContent] = useState('')
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('physics')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [wordCount, setWordCount] = useState(0)
  const [readingTime, setReadingTime] = useState(0)
  const [isAutoSaving, setIsAutoSaving] = useState(false)

  // Calculate reading stats
  useEffect(() => {
    const words = content.trim().split(/\s+/).filter(word => word.length > 0).length
    setWordCount(words)
    setReadingTime(Math.ceil(words / 200)) // 200 words per minute
  }, [content])

  // Auto-save simulation
  useEffect(() => {
    if (content || title) {
      setIsAutoSaving(true)
      const timer = setTimeout(() => setIsAutoSaving(false), 1000)
      return () => clearTimeout(timer)
    }
  }, [content, title])

  const categories = [
    { id: 'physics', name: 'Physics', icon: Atom, color: 'from-blue-500 to-cyan-500' },
    { id: 'biology', name: 'Biology', icon: Brain, color: 'from-green-500 to-emerald-500' },
    { id: 'chemistry', name: 'Chemistry', icon: Sparkles, color: 'from-yellow-500 to-orange-500' },
    { id: 'mathematics', name: 'Mathematics', icon: Calculator, color: 'from-purple-500 to-indigo-500' },
    { id: 'engineering', name: 'Engineering', icon: Settings, color: 'from-red-500 to-pink-500' },
    { id: 'computer_science', name: 'Computer Science', icon: Code2, color: 'from-gray-700 to-blue-600' }
  ]

  const editorFeatures = [
    { icon: Calculator, label: 'LaTeX Math', description: 'Mathematical expressions' },
    { icon: Code2, label: 'Code Blocks', description: 'Syntax highlighting' },
    { icon: ImageIcon, label: 'Diagrams', description: 'Scientific illustrations' },
    { icon: FileText, label: 'References', description: 'Citation management' }
  ]

  return (
    <>
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-stem-pale-blue/10 via-background to-stem-pale-blue/5 dark:from-stem-dark-blue/20 dark:via-background dark:to-stem-darker-blue/10" />
        <div className="absolute inset-0 opacity-20 dark:opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 15% 85%, rgb(var(--color-stem-purple)) 0%, transparent 50%),
                              radial-gradient(circle at 85% 15%, rgb(var(--color-stem-blue)) 0%, transparent 50%),
                              radial-gradient(circle at 50% 50%, rgb(var(--color-stem-pink)) 0%, transparent 50%)`,
            filter: 'blur(80px)'
          }}
        />
      </div>

      <FloatingParticles />
    

      <main className="relative z-10 min-h-screen pt-4">
        {/* Editor Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <div className="flex items-center justify-between p-4 bg-background/60 backdrop-blur border border-border/30 rounded-2xl">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-stem-purple to-stem-pink rounded-xl flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">STEM Editor</h1>
                  <p className="text-sm text-muted-foreground">Craft your scientific story</p>
                </div>
              </div>
              
              {/* Auto-save indicator */}
              {isAutoSaving && (
                <div className="flex items-center space-x-2 text-stem-green text-sm">
                  <div className="w-2 h-2 bg-stem-green rounded-full animate-pulse"></div>
                  <span>Saving...</span>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-3">
              {/* Stats */}
              <div className="hidden md:flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <FileText className="w-4 h-4" />
                  <span>{wordCount} words</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{readingTime} min read</span>
                </div>
              </div>

              {/* Action buttons */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="hidden md:flex"
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4 mr-2" /> : <Maximize2 className="w-4 h-4 mr-2" />}
                {isFullscreen ? 'Exit Focus' : 'Focus Mode'}
              </Button>
              
              <Button variant="ghost" size="sm">
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              
              <Button className="bg-gradient-to-r from-stem-purple to-stem-pink text-white">
                <Save className="w-4 h-4 mr-2" />
                Publish
              </Button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Sidebar */}
            {!isFullscreen && (
              <div className="lg:col-span-1 space-y-6">
                
                {/* Category Selection */}
                <div className="bg-background/60 backdrop-blur border border-border/30 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                    <Target className="w-5 h-5 mr-2 text-stem-purple" />
                    Category
                  </h3>
                  <div className="space-y-2">
                    {categories.map((cat) => {
                      const IconComponent = cat.icon
                      return (
                        <button
                          key={cat.id}
                          onClick={() => setCategory(cat.id)}
                          className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-all ${
                            category === cat.id
                              ? `bg-gradient-to-r ${cat.color} text-white shadow-md`
                              : 'hover:bg-muted/50 text-foreground'
                          }`}
                        >
                          <IconComponent className="w-5 h-5" />
                          <span className="font-medium">{cat.name}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Editor Features */}
                <div className="bg-background/60 backdrop-blur border border-border/30 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                    <Zap className="w-5 h-5 mr-2 text-stem-blue" />
                    Features
                  </h3>
                  <div className="space-y-3">
                    {editorFeatures.map((feature, index) => {
                      const IconComponent = feature.icon
                      return (
                        <div key={index} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted/30 transition-colors cursor-pointer">
                          <div className="w-8 h-8 bg-gradient-to-r from-stem-purple to-stem-pink rounded-lg flex items-center justify-center">
                            <IconComponent className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <div className="font-medium text-foreground text-sm">{feature.label}</div>
                            <div className="text-muted-foreground text-xs">{feature.description}</div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Writing Tips */}
                <div className="bg-background/60 backdrop-blur border border-border/30 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                    <Users className="w-5 h-5 mr-2 text-stem-green" />
                    Writing Tips
                  </h3>
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <div className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-stem-purple rounded-full mt-2 flex-shrink-0"></div>
                      <p>Use LaTeX for mathematical expressions: <code className="bg-muted/50 px-1 rounded">$E=mc^2$</code></p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-stem-blue rounded-full mt-2 flex-shrink-0"></div>
                      <p>Add code blocks with syntax highlighting for better readability</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-stem-green rounded-full mt-2 flex-shrink-0"></div>
                      <p>Include references and citations for scientific accuracy</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-stem-pink rounded-full mt-2 flex-shrink-0"></div>
                      <p>Use clear headings and structure for better comprehension</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Editor Area */}
            <div className={isFullscreen ? 'fixed inset-0 z-50 p-6 bg-background' : 'lg:col-span-3'}>
              <div className="bg-background/60 backdrop-blur border border-border/30 rounded-2xl overflow-hidden">
                
                {/* Title Input */}
                <div className="p-6 border-b border-border/20">
                  <input
                    type="text"
                    placeholder="Enter your article title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full text-2xl md:text-3xl font-bold text-foreground placeholder-muted-foreground border-none outline-none focus:ring-0 bg-transparent"
                  />
                </div>

                {/* Content Editor */}
                <div className="p-6">
                  <div className="min-h-[600px] border border-border/20 rounded-xl bg-background/40">
                    {/* Placeholder for rich editor */}
                    <div className="p-6">
                      <textarea
                        placeholder="Start writing your STEM story... 

Use LaTeX for math: $E = mc^2$ or $$\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}$$

Add code blocks:
```python
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)
```

Create scientific content that inspires and educates!"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className="w-full h-[500px] text-foreground placeholder-muted-foreground border-none outline-none focus:ring-0 bg-transparent resize-none font-mono text-sm leading-relaxed"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Fullscreen controls */}
              {isFullscreen && (
                <div className="absolute top-6 right-6 flex items-center space-x-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsFullscreen(false)}
                    className="bg-background/80 backdrop-blur"
                  >
                    <Minimize2 className="w-4 h-4 mr-2" />
                    Exit Focus
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Floating Action Button */}
        {!isFullscreen && (
          <div className="fixed bottom-8 right-8 flex flex-col space-y-3">
            <Button
              size="lg"
              className="w-14 h-14 rounded-full bg-gradient-to-r from-stem-purple to-stem-pink text-white shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300"
            >
              <Sparkles className="w-6 h-6" />
            </Button>
          </div>
        )}
      </main>
    </>
  )
}