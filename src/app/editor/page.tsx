// src/app/editor/page.tsx - Server Component
import { EditorClient } from '@/components/pages/editor-client'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'STEM Editor - Write Your Scientific Story',
  description: 'Advanced editor for STEM content with mathematical expressions, code highlighting, and scientific diagrams.',
  keywords: ['STEM editor', 'scientific writing', 'LaTeX', 'research publishing', 'academic writing'],
  robots: 'noindex', // Prevent indexing of editor interface
}

export default function EditorPage() {
  return <EditorClient />
}