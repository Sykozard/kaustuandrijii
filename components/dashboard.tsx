'use client'

import { useState, useEffect, memo } from 'react'
import { Heart, Calendar, MapPin, Clock, Sparkles } from 'lucide-react'
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns'
import { RELATIONSHIP_START } from '@/lib/constants'

function DashboardCard({ 
  children, 
  className = "",
  delay = 0 
}: { 
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const [visible, setVisible] = useState(false)
  
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay * 1000)
    return () => clearTimeout(timer)
  }, [delay])

  return (
    <div
      className={`glass rounded-2xl p-6 transition-all duration-500 ${className} ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      {children}
    </div>
  )
}

const DaysCounter = memo(function DaysCounter() {
  const [days, setDays] = useState(0)

  useEffect(() => {
    const updateDays = () => {
      const now = new Date()
      setDays(differenceInDays(now, RELATIONSHIP_START))
    }
    updateDays()
    const interval = setInterval(updateDays, 60000)
    return () => clearInterval(interval)
  }, [])

  return (
    <DashboardCard delay={0.1}>
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-xl bg-primary/20">
          <Heart className="w-5 h-5 text-primary fill-primary" />
        </div>
        <span className="text-sm text-muted-foreground">Days Together</span>
      </div>
      <div className="text-center">
        <span className="text-5xl md:text-6xl font-serif text-foreground text-glow">
          {days.toLocaleString()}
        </span>
        <p className="text-muted-foreground text-sm mt-2">since May 10, 2026</p>
      </div>
    </DashboardCard>
  )
})

const AnniversaryCountdown = memo(function AnniversaryCountdown() {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const getNextAnniversary = () => {
      const now = new Date()
      const thisYearAnniversary = new Date(now.getFullYear(), 4, 10)
      
      if (now > thisYearAnniversary) {
        return new Date(now.getFullYear() + 1, 4, 10)
      }
      return thisYearAnniversary
    }

    const updateCountdown = () => {
      const now = new Date()
      const nextAnniversary = getNextAnniversary()
      
      setCountdown({
        days: differenceInDays(nextAnniversary, now),
        hours: differenceInHours(nextAnniversary, now) % 24,
        minutes: differenceInMinutes(nextAnniversary, now) % 60,
        seconds: differenceInSeconds(nextAnniversary, now) % 60,
      })
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <DashboardCard delay={0.2}>
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-xl bg-accent/20">
          <Calendar className="w-5 h-5 text-accent" />
        </div>
        <span className="text-sm text-muted-foreground">Until Anniversary</span>
      </div>
      <div className="grid grid-cols-4 gap-2 text-center">
        {[
          { value: countdown.days, label: 'Days' },
          { value: countdown.hours, label: 'Hrs' },
          { value: countdown.minutes, label: 'Min' },
          { value: countdown.seconds, label: 'Sec' },
        ].map((item) => (
          <div key={item.label} className="glass-light rounded-xl p-2">
            <span className="text-xl md:text-2xl font-serif text-foreground block tabular-nums">
              {item.value.toString().padStart(2, '0')}
            </span>
            <span className="text-[10px] text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>
    </DashboardCard>
  )
})

const DistanceTracker = memo(function DistanceTracker() {
  const distance = 10372

  return (
    <DashboardCard delay={0.3}>
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-xl bg-pink-soft/20">
          <MapPin className="w-5 h-5 text-pink-soft" />
        </div>
        <span className="text-sm text-muted-foreground">Distance Apart</span>
      </div>
      <div className="text-center">
        <span className="text-4xl md:text-5xl font-serif text-foreground">
          {distance.toLocaleString()}
        </span>
        <span className="text-lg text-muted-foreground ml-2">km</span>
        <div className="flex justify-center gap-4 mt-3 text-sm text-muted-foreground">
          <span>India</span>
          <Sparkles className="w-4 h-4 text-primary" />
          <span>Melbourne</span>
        </div>
      </div>
    </DashboardCard>
  )
})

const LiveTimeZones = memo(function LiveTimeZones() {
  const [times, setTimes] = useState({ kaustu: '', riji: '' })

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date()
      
      const kaustuTime = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(now)

      const rijiTime = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Australia/Melbourne',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(now)

      setTimes({ kaustu: kaustuTime, riji: rijiTime })
    }

    updateTimes()
    const interval = setInterval(updateTimes, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <DashboardCard className="col-span-full" delay={0.4}>
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-xl bg-primary/20">
          <Clock className="w-5 h-5 text-primary" />
        </div>
        <span className="text-sm text-muted-foreground">Our Time Zones</span>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center glass-light rounded-xl p-4">
          <Heart className="w-6 h-6 text-purple-400 fill-purple-400 mx-auto" />
          <p className="text-sm text-muted-foreground mt-1">Kaustu</p>
          <p className="text-xl font-mono text-foreground mt-2 tabular-nums">
            {times.kaustu || '--:--:--'}
          </p>
          <p className="text-xs text-muted-foreground">India</p>
        </div>
        <div className="text-center glass-light rounded-xl p-4">
          <Heart className="w-6 h-6 text-primary fill-primary mx-auto" />
          <p className="text-sm text-muted-foreground mt-1">Riji</p>
          <p className="text-xl font-mono text-foreground mt-2 tabular-nums">
            {times.riji || '--:--:--'}
          </p>
          <p className="text-xs text-muted-foreground">Melbourne</p>
        </div>
      </div>
    </DashboardCard>
  )
})

export function Dashboard() {
  const [visible, setVisible] = useState(false)
  
  useEffect(() => {
    setVisible(true)
  }, [])

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div 
        className={`text-center mb-8 transition-all duration-500 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'
        }`}
      >
        <h1 className="text-3xl md:text-4xl font-serif text-foreground text-glow mb-2">
          kaustuandriji
        </h1>
        <p className="text-muted-foreground text-sm">our love, our story, our forever</p>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <DaysCounter />
        <AnniversaryCountdown />
        <DistanceTracker />
        <LiveTimeZones />
      </div>
    </div>
  )
}
