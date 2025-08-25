// src/components/ui/font-loader.tsx
'use client'

import { useEffect, useState } from 'react'

interface FontLoaderProps {
  children: React.ReactNode
}

export function FontLoader({ children }: FontLoaderProps) {
  const [fontsLoaded, setFontsLoaded] = useState(false)
  const [useSystemFonts, setUseSystemFonts] = useState(false)

  useEffect(() => {
    // Check if Google Fonts are available
    const checkGoogleFonts = async () => {
      try {
        // Test if Inter is loaded from Google Fonts
        const testElement = document.createElement('div')
        testElement.style.fontFamily = 'Inter, sans-serif'
        testElement.style.position = 'absolute'
        testElement.style.visibility = 'hidden'
        testElement.style.fontSize = '16px'
        testElement.textContent = 'Test Inter Font Loading'
        document.body.appendChild(testElement)
        
        // Wait a bit for font to load
        await new Promise(resolve => setTimeout(resolve, 50))
        
        const computedStyle = window.getComputedStyle(testElement)
        const actualFont = computedStyle.fontFamily.toLowerCase()
        
        document.body.removeChild(testElement)

        // Check if Inter is actually loaded (not falling back to system fonts)
        const isInterLoaded = actualFont.includes('inter') && 
                             !actualFont.includes('system-ui') && 
                             !actualFont.includes('arial')

        if (!isInterLoaded) {
          console.log('Inter font not loaded, using system fonts')
          setUseSystemFonts(true)
          document.documentElement.classList.add('use-system-fonts')
        } else {
          console.log('Inter font loaded successfully')
        }
        
        setFontsLoaded(true)
      } catch (error) {
        console.warn('Font loading check failed, using system fonts:', error)
        setUseSystemFonts(true)
        setFontsLoaded(true)
        document.documentElement.classList.add('use-system-fonts')
      }
    }

    // Use document.fonts.ready if available for better detection
    const initializeFonts = async () => {
      try {
        if ('fonts' in document) {
          await document.fonts.ready
          // Additional check after fonts.ready
          setTimeout(checkGoogleFonts, 100)
        } else {
          // Fallback for browsers without document.fonts
          setTimeout(checkGoogleFonts, 200)
        }
      } catch {
        // Fallback if document.fonts fails
        setTimeout(checkGoogleFonts, 200)
      }
    }

    initializeFonts()

    // Safety fallback timer - always resolve after 3 seconds
    const fallbackTimer = setTimeout(() => {
      if (!fontsLoaded) {
        console.log('Font loading timeout, using system fonts')
        setFontsLoaded(true)
        setUseSystemFonts(true)
        document.documentElement.classList.add('use-system-fonts')
      }
    }, 3000)

    return () => {
      clearTimeout(fallbackTimer)
    }
  }, [fontsLoaded])

  // Add performance monitoring
  useEffect(() => {
    if (fontsLoaded && typeof window !== 'undefined' && 'performance' in window) {
      const fontLoadTime = performance.now()
      console.log(`Fonts loaded in ${Math.round(fontLoadTime)}ms${useSystemFonts ? ' (system fonts)' : ' (web fonts)'}`)
    }
  }, [fontsLoaded, useSystemFonts])

  return (
    <div 
      className={`font-transition ${fontsLoaded ? 'fonts-loaded' : 'fonts-loading'} ${useSystemFonts ? 'font-system' : ''}`}
      style={{
        // Ensure smooth transition
        transition: 'opacity 0.3s ease-in-out',
        opacity: fontsLoaded ? 1 : 0.95,
      }}
    >
      {children}
      
      {/* Optional: Show loading indicator for slow connections */}
      {!fontsLoaded && (
        <div className="fixed top-2 right-2 z-50 opacity-50">
          <div className="bg-stem-purple text-white px-2 py-1 rounded text-xs">
            Loading fonts...
          </div>
        </div>
      )}
    </div>
  )
}

// Alternative lightweight version if you want minimal overhead
export function SimpleFontLoader({ children }: FontLoaderProps) {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className={loaded ? 'fonts-loaded' : 'fonts-loading'}>
      {children}
    </div>
  )
}