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

    const { error: uploadError } = await supabase.storage
      .from(MEMORIES_BUCKET)
      .upload(fileName, file)

    if (uploadError) {
      console.error('Upload error:', uploadError)
      return { success: false, error: uploadError.message }
    }

    const { data } = supabase.storage
      .from(MEMORIES_BUCKET)
      .getPublicUrl(fileName)

    const newMemory: Memory = {
      id: fileName,
      image_url: data.publicUrl,
      uploader,
      caption,
      created_at: new Date().toISOString(),
    }

    const { error: insertError } = await supabase
      .from('memories')
      .insert({
        id: fileName,
        image_url: data.publicUrl,
        uploader,
        caption: caption || null,
        created_at: newMemory.created_at,
      })

    if (insertError) {
      console.error('DB insert error:', insertError)
    }

    return { success: true, memory: newMemory }
  } catch (error) {
    console.error(error)
    return { success: false, error: 'Failed to upload memory' }
  }
}

export async function fetchMemories(): Promise<Memory[]> {
  const { data, error } = await supabase
    .from('memories')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Fetch memories error:', error)
    return []
  }

  return (data ?? []) as Memory[]
}

export async function deleteMemory(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const { error: storageError } = await supabase.storage
      .from(MEMORIES_BUCKET)
      .remove([id])

    if (storageError) {
      return { success: false, error: storageError.message }
    }

    const { error: dbError } = await supabase
      .from('memories')
      .delete()
      .eq('id', id)

    if (dbError) {
      console.error('DB delete error:', dbError)
    }

    return { success: true }
  } catch {
    return { success: false, error: 'Failed to delete memory' }
  }
}
