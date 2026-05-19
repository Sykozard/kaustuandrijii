'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { MUSIC_TRACKS } from '@/lib/constants'

export function useMusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = new Audio(MUSIC_TRACKS[currentTrackIndex].file)
    audioRef.current = audio

    const handleTimeUpdate = () => {
      setProgress(audio.currentTime)
    }

    const handleLoadedMetadata = () => {
      setDuration(audio.duration)
    }

    const handleEnded = () => {
      nextTrack()
    }

    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.pause()
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [currentTrackIndex])

  const play = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(console.error)
      setIsPlaying(true)
    }
  }, [])

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      setIsPlaying(false)
    }
  }, [])

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause()
    } else {
      play()
    }
  }, [isPlaying, play, pause])

  const nextTrack = useCallback(() => {
    const wasPlaying = isPlaying
    if (audioRef.current) {
      audioRef.current.pause()
    }
    setCurrentTrackIndex((prev) => (prev + 1) % MUSIC_TRACKS.length)
    setIsPlaying(false)
    if (wasPlaying) {
      setTimeout(() => play(), 100)
    }
  }, [isPlaying, play])

  const prevTrack = useCallback(() => {
    const wasPlaying = isPlaying
    if (audioRef.current) {
      audioRef.current.pause()
    }
    setCurrentTrackIndex((prev) => (prev - 1 + MUSIC_TRACKS.length) % MUSIC_TRACKS.length)
    setIsPlaying(false)
    if (wasPlaying) {
      setTimeout(() => play(), 100)
    }
  }, [isPlaying, play])

  const seek = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time
      setProgress(time)
    }
  }, [])

  return {
    currentTrack: MUSIC_TRACKS[currentTrackIndex],
    currentTrackIndex,
    isPlaying,
    progress,
    duration,
    play,
    pause,
    toggle,
    nextTrack,
    prevTrack,
    seek,
  }
}
