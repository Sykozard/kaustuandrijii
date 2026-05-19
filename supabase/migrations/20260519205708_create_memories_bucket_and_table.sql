/*
  # Create Memories Storage Bucket and Metadata Table

  ## Summary
  Sets up the storage bucket for photo uploads and a database table to store
  memory metadata (uploader, caption, timestamps) so data is persistent across
  devices and sessions instead of relying on localStorage.

  ## New Tables
  - `memories`
    - `id` (text, primary key) - the storage file name, used as the key to link to the storage object
    - `image_url` (text) - public URL of the uploaded image in Supabase storage
    - `uploader` (text) - either 'Kaustu' or 'Riji'
    - `caption` (text, nullable) - optional caption for the memory
    - `created_at` (timestamptz) - when the memory was uploaded

  ## Storage
  - Creates a public `memories` bucket for photo storage

  ## Security
  - RLS enabled on `memories` table
  - Public SELECT policy so both users can view all memories
  - Public INSERT policy so either user can upload memories (the app uses a shared password for auth)
  - Public DELETE policy so either user can delete memories (guarded by app-level password)

  ## Notes
  - This is a shared couple's space - both users share access, guarded by app-level passwords
  - No Supabase Auth is used; access is controlled at the application level via passwords
*/

-- Create the memories metadata table
CREATE TABLE IF NOT EXISTS memories (
  id text PRIMARY KEY,
  image_url text NOT NULL,
  uploader text NOT NULL CHECK (uploader IN ('Kaustu', 'Riji')),
  caption text,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- Enable RLS
ALTER TABLE memories ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read memories (public shared space, app-level password protection)
CREATE POLICY "Anyone can view memories"
  ON memories FOR SELECT
  TO anon, authenticated
  USING (true);

-- Allow anyone to insert memories (app-level password protects this)
CREATE POLICY "Anyone can insert memories"
  ON memories FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Allow anyone to delete memories (app-level password protects this)
CREATE POLICY "Anyone can delete memories"
  ON memories FOR DELETE
  TO anon, authenticated
  USING (true);

-- Create the storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('memories', 'memories', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for the memories bucket
CREATE POLICY "Public can read memories storage"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'memories');

CREATE POLICY "Public can upload to memories storage"
  ON storage.objects FOR INSERT
  TO anon, authenticated
  WITH CHECK (bucket_id = 'memories');

CREATE POLICY "Public can delete from memories storage"
  ON storage.objects FOR DELETE
  TO anon, authenticated
  USING (bucket_id = 'memories');
