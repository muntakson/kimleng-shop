'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { Save, Eye } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

export default function ContentPage() {
  const queryClient = useQueryClient()
  const supabase = createClient()
  const [selectedContent, setSelectedContent] = useState<string>('hero')

  // Fetch site content
  const { data: content, isLoading } = useQuery({
    queryKey: ['admin', 'site-content'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('site_content')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      return data
    },
  })

  const currentContent = content?.find((c) => c.key === selectedContent)

  const [formData, setFormData] = useState({
    title: currentContent?.title || '',
    subtitle: currentContent?.subtitle || '',
    content: currentContent?.content || '',
    image_url: currentContent?.image_url || '',
    cta_text: currentContent?.cta_text || '',
    cta_link: currentContent?.cta_link || '',
    is_active: currentContent?.is_active ?? true,
  })

  // Update form when selected content changes
  useState(() => {
    if (currentContent) {
      setFormData({
        title: currentContent.title || '',
        subtitle: currentContent.subtitle || '',
        content: currentContent.content || '',
        image_url: currentContent.image_url || '',
        cta_text: currentContent.cta_text || '',
        cta_link: currentContent.cta_link || '',
        is_active: currentContent.is_active ?? true,
      })
    }
  })

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key: selectedContent,
          ...data,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to update content')
      }

      return response.json()
    },
    onSuccess: () => {
      toast.success('Content updated successfully')
      queryClient.invalidateQueries({ queryKey: ['admin', 'site-content'] })
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to update content')
    },
  })

  const handleSave = () => {
    updateMutation.mutate(formData)
  }

  const handlePreview = () => {
    window.open('/', '_blank')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-brown">Site Content</h1>
          <p className="text-brown/70 mt-1">
            Manage your site's text, images, and banners
          </p>
        </div>
        <Button onClick={handlePreview} variant="outline">
          <Eye className="mr-2 h-4 w-4" />
          Preview Site
        </Button>
      </div>

      {/* Content Selector */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-brown">Edit section:</span>
            <div className="flex gap-2">
              {content?.map((c) => (
                <Button
                  key={c.key}
                  variant={selectedContent === c.key ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedContent(c.key)}
                >
                  {c.key.charAt(0).toUpperCase() + c.key.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Content Editor */}
      {isLoading ? (
        <div className="text-center py-8">Loading...</div>
      ) : currentContent ? (
        <Card>
          <CardHeader>
            <CardTitle>
              Edit {selectedContent.charAt(0).toUpperCase() + selectedContent.slice(1)}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="Enter title"
              />
            </div>

            <div>
              <Label htmlFor="subtitle">Subtitle</Label>
              <Input
                id="subtitle"
                value={formData.subtitle}
                onChange={(e) =>
                  setFormData({ ...formData, subtitle: e.target.value })
                }
                placeholder="Enter subtitle"
              />
            </div>

            <div>
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                value={formData.content}
                onChange={(e) =>
                  setFormData({ ...formData, content: e.target.value })
                }
                placeholder="Enter main content"
                rows={4}
              />
            </div>

            {selectedContent === 'hero' && (
              <>
                <div>
                  <Label htmlFor="image_url">Background Image URL</Label>
                  <Input
                    id="image_url"
                    value={formData.image_url}
                    onChange={(e) =>
                      setFormData({ ...formData, image_url: e.target.value })
                    }
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="cta_text">Call-to-Action Text</Label>
                    <Input
                      id="cta_text"
                      value={formData.cta_text}
                      onChange={(e) =>
                        setFormData({ ...formData, cta_text: e.target.value })
                      }
                      placeholder="Shop Now"
                    />
                  </div>

                  <div>
                    <Label htmlFor="cta_link">Call-to-Action Link</Label>
                    <Input
                      id="cta_link"
                      value={formData.cta_link}
                      onChange={(e) =>
                        setFormData({ ...formData, cta_link: e.target.value })
                      }
                      placeholder="/products"
                    />
                  </div>
                </div>
              </>
            )}

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="is_active"
                checked={formData.is_active}
                onChange={(e) =>
                  setFormData({ ...formData, is_active: e.target.checked })
                }
                className="rounded border-brown/20 text-red-kimleng focus:ring-red-kimleng"
              />
              <Label htmlFor="is_active">Active (show on site)</Label>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button
                onClick={handleSave}
                disabled={updateMutation.isPending}
              >
                <Save className="mr-2 h-4 w-4" />
                {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="text-center py-12">
          <p className="text-brown/70">Select a section to edit</p>
        </div>
      )}

      {/* Preview */}
      {formData.title && (
        <Card>
          <CardHeader>
            <CardTitle>Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-cream p-8 rounded-md">
              {formData.title && (
                <h2 className="text-3xl font-serif font-bold text-brown mb-3">
                  {formData.title}
                </h2>
              )}
              {formData.subtitle && (
                <p className="text-xl text-brown/80 mb-4">{formData.subtitle}</p>
              )}
              {formData.content && (
                <p className="text-brown/70 mb-4">{formData.content}</p>
              )}
              {formData.cta_text && (
                <button className="bg-red-kimleng text-white px-6 py-2 rounded-md">
                  {formData.cta_text}
                </button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
