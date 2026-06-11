'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'

interface ContentItem {
  id: string
  section: string
  title: string
  description: string
  lastEdited: string
}

export default function ContentManagementPage() {
  const [contents, setContents] = useState<ContentItem[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({ title: '', description: '' })

  useEffect(() => {
    const defaultContent: ContentItem[] = [
      {
        id: '1',
        section: 'Hero',
        title: 'OptiTravel - Tourism Strategy Consultancy',
        description: 'Data-driven tourism consultancy for strategic growth and resilience',
        lastEdited: new Date().toLocaleDateString(),
      },
      {
        id: '2',
        section: 'Services',
        title: 'Our Services',
        description: 'Strategic Planning, Market Analysis, Operations Optimization, Digital Transformation',
        lastEdited: new Date().toLocaleDateString(),
      },
      {
        id: '3',
        section: 'Case Studies',
        title: 'Success Stories',
        description: 'Real-world examples of how we helped tourism destinations grow',
        lastEdited: new Date().toLocaleDateString(),
      },
      {
        id: '4',
        section: 'Team',
        title: 'Leadership Team',
        description: 'Meet the experts behind OptiTravel',
        lastEdited: new Date().toLocaleDateString(),
      },
    ]
    setContents(defaultContent)
  }, [])

  const handleEdit = (item: ContentItem) => {
    setEditingId(item.id)
    setFormData({ title: item.title, description: item.description })
  }

  const handleSave = () => {
    setContents(
      contents.map((item) =>
        item.id === editingId
          ? {
              ...item,
              title: formData.title,
              description: formData.description,
              lastEdited: new Date().toLocaleDateString(),
            }
          : item
      )
    )
    setEditingId(null)
    setFormData({ title: '', description: '' })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-jakarta font-bold text-primary">Content Management</h1>
        <p className="text-muted-foreground mt-1">Edit website sections and content</p>
      </div>

      {/* Content Sections */}
      <div className="space-y-4">
        {contents.map((item) => (
          <div
            key={item.id}
            className="bg-card border border-border rounded-xl p-6 hover:border-accent/50 transition"
          >
            {editingId === item.id ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground h-24 resize-none"
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={handleSave}
                    className="bg-accent hover:bg-accent/90 text-white"
                  >
                    Save Changes
                  </Button>
                  <Button
                    onClick={() => setEditingId(null)}
                    className="bg-muted hover:bg-muted text-foreground"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                      {item.section}
                    </span>
                    <p className="text-xs text-muted-foreground">
                      Last edited: {item.lastEdited}
                    </p>
                  </div>
                  <h3 className="text-lg font-jakarta font-bold text-primary mb-1">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
                <Button
                  onClick={() => handleEdit(item)}
                  className="ml-4 bg-primary hover:bg-primary/90 text-white"
                >
                  Edit
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Info */}
      <div className="bg-accent/10 border border-accent/20 rounded-xl p-6">
        <h3 className="font-jakarta font-bold text-primary mb-2">Content Management Tips</h3>
        <ul className="text-sm text-foreground space-y-1 list-disc list-inside">
          <li>Keep titles concise and descriptive</li>
          <li>Use clear, engaging language for descriptions</li>
          <li>Update content regularly to keep information current</li>
          <li>All changes are saved instantly</li>
        </ul>
      </div>
    </div>
  )
}
