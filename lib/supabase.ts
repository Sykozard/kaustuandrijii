import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://crlgtbhmtagsrmxpewch.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJjcmxndGJobXRhZ3NybXhwZXdjaCIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzc5MTg5NzYxLCJleHAiOjIwOTQ3NjU3NjF9.OW7E2un_GkgldC-2tWAHPniHZj8IwIeqBJ5bHHYaRtA'
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export const MEMORIES_BUCKET = 'memories'

export interface Memory {
  id: string
  image_url: string
  uploader: 'Kaustu' | 'Riji'
  caption?: string
  created_at: string
}

export async function uploadMemory(
  file: File, 
  uploader: 'Kaustu' | 'Riji', 
  caption?: string
): Promise<{ success: boolean; error?: string; memory?: Memory }> {
  try {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
    const filePath = `${fileName}`

    const { error: uploadError } = await supabase.storage
      .from(MEMORIES_BUCKET)
      .upload(filePath, file)

    if (uploadError) {
      alert(JSON.stringify(error))
console.error('Upload error:', error)
      alert(uploadError.message)
return { success: false, error: uploadError.message }

    const { data: { publicUrl } } = supabase.storage
      .from(MEMORIES_BUCKET)
      .getPublicUrl(filePath)

    // Store metadata in localStorage for now (can be moved to Supabase table later)
    const memories = getMemoriesFromStorage()
    const newMemory: Memory = {
      id: fileName,
      image_url: publicUrl,
      uploader,
      caption,
      created_at: new Date().toISOString()
    }
    memories.push(newMemory)
    localStorage.setItem('memories_metadata', JSON.stringify(memories))

    return { success: true, memory: newMemory }
  } catch (error) {
    console.error('Upload error:', error)
    return { success: false, error: 'Failed to upload memory' }
  }
}

export function getMemoriesFromStorage(): Memory[] {
  if (typeof window === 'undefined') return []
  try {
    const stored = localStorage.getItem('memories_metadata')
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export async function deleteMemory(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase.storage
      .from(MEMORIES_BUCKET)
      .remove([id])

    if (error) {
      return { success: false, error: error.message }
    }

    // Remove from localStorage
    const memories = getMemoriesFromStorage()
    const filtered = memories.filter(m => m.id !== id)
    localStorage.setItem('memories_metadata', JSON.stringify(filtered))

    return { success: true }
  } catch (error) {
    console.error('Delete error:', error)
    return { success: false, error: 'Failed to delete memory' }
  }
}
