'use client'

import { useState, useEffect } from 'react'
import { Play, Pause, SkipBack, SkipForward, Music, Disc3 } from 'lucide-react'
import { useMusicPlayer } from '@/hooks/use-music-player'
import { MUSIC_TRACKS } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function MusicRoom() {
  const [mounted, setMounted] = useState(false)
  const {
    currentTrack,
    currentTrackIndex,
    isPlaying,
    progress,
    duration,
    toggle,
    nextTrack,
    prevTrack,
    seek,
  } = useMusicPlayer()

  useEffect(() => {
    setMounted(true)
  }, [])

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto">
      {/* Header */}
      <div 
        className={cn(
          "text-center mb-8 transition-all duration-500",
          mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5"
        )}
      >
        <h1 className="text-3xl md:text-4xl font-serif text-foreground text-glow mb-2">
          Music Room
        </h1>
        <p className="text-muted-foreground text-sm">our love songs</p>
      </div>

      {/* Main Player Card */}
      <div
        className={cn(
          "glass rounded-3xl p-8 mb-8 transition-all duration-500 delay-100",
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
        )}
      >
        {/* Vinyl/Album Art */}
        <div className="relative w-48 h-48 mx-auto mb-8">
          <div
            className={cn(
              "absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 glow transition-transform",
              isPlaying && "animate-spin-slow"
            )}
          >
            <div className="absolute inset-4 rounded-full bg-romantic-dark flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
              <div className="absolute inset-8 rounded-full border border-primary/10" />
              <div className="absolute inset-16 rounded-full bg-primary/20" />
              <Disc3 className="w-12 h-12 text-primary absolute" />
            </div>
          </div>
        </div>

        {/* Track Info */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-serif text-foreground mb-1">
            {currentTrack.name}
          </h2>
          <p className="text-muted-foreground text-sm">Taylor Swift</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div 
            className="w-full h-1 bg-secondary rounded-full cursor-pointer overflow-hidden"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              const percent = (e.clientX - rect.left) / rect.width
              seek(percent * duration)
            }}
          >
            <div
              className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-100"
              style={{ width: `${duration ? (progress / duration) * 100 : 0}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-muted-foreground tabular-nums">
            <span>{formatTime(progress)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={prevTrack}
            className="p-3 rounded-full glass-light hover:bg-primary/20 transition-all duration-200 hover:scale-110 active:scale-95"
          >
            <SkipBack className="w-5 h-5 text-foreground" />
          </button>

          <button
            onClick={toggle}
            className="p-5 rounded-full bg-primary text-primary-foreground glow transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8" />
            ) : (
              <Play className="w-8 h-8 ml-1" />
            )}
          </button>

          <button
            onClick={nextTrack}
            className="p-3 rounded-full glass-light hover:bg-primary/20 transition-all duration-200 hover:scale-110 active:scale-95"
          >
            <SkipForward className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>

      {/* Track List */}
      <div
        className={cn(
          "transition-all duration-500 delay-200",
          mounted ? "opacity-100" : "opacity-0"
        )}
      >
        <h3 className="text-sm text-muted-foreground mb-4 flex items-center gap-2">
          <Music className="w-4 h-4" />
          Playlist
        </h3>
        
        <div className="space-y-2">
          {MUSIC_TRACKS.map((track, index) => (
            <button
              key={track.name}
              onClick={() => {
                if (index !== currentTrackIndex) {
                  const diff = index - currentTrackIndex
                  if (diff > 0) {
                    for (let i = 0; i < diff; i++) nextTrack()
                  } else {
                    for (let i = 0; i < Math.abs(diff); i++) prevTrack()
                  }
                }
              }}
              className={cn(
                "w-full flex items-center gap-4 p-4 rounded-xl transition-all duration-300",
                index === currentTrackIndex 
                  ? "glass bg-primary/10 border-primary/30" 
                  : "glass-light hover:bg-white/5",
                mounted ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-5"
              )}
              style={{ transitionDelay: `${300 + index * 50}ms` }}
            >
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center",
                index === currentTrackIndex ? "bg-primary/20" : "bg-secondary"
              )}>
                {index === currentTrackIndex && isPlaying ? (
                  <div className="flex gap-0.5">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-1 bg-primary rounded-full animate-sound-wave"
                        style={{ animationDelay: `${i * 100}ms` }}
                      />
                    ))}
                  </div>
                ) : (
                  <Music className={cn(
                    "w-4 h-4",
                    index === currentTrackIndex ? "text-primary" : "text-muted-foreground"
                  )} />
                )}
              </div>
              
              <div className="flex-1 text-left">
                <p className={cn(
                  "font-medium",
                  index === currentTrackIndex ? "text-primary" : "text-foreground"
                )}>
                  {track.name}
                </p>
                <p className="text-xs text-muted-foreground">Taylor Swift</p>
              </div>

              {index === currentTrackIndex && (
                <div className="text-primary">♫</div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
