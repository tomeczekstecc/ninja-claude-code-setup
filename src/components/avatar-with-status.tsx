"use client"

import * as React from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

type AvatarSize = "sm" | "md" | "lg" | "xl"
type StatusType = "online" | "offline" | "busy" | "away"

interface AvatarWithStatusProps {
  src?: string
  alt?: string
  name?: string
  status?: StatusType
  size?: AvatarSize
  className?: string
  showStatus?: boolean
}

const sizeClasses: Record<AvatarSize, string> = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-16 w-16 text-lg",
  xl: "h-24 w-24 text-2xl",
}

const statusClasses: Record<StatusType, string> = {
  online: "bg-green-500",
  offline: "bg-stone-400",
  busy: "bg-red-500",
  away: "bg-yellow-500",
}

const statusSizeClasses: Record<AvatarSize, string> = {
  sm: "h-2 w-2 border",
  md: "h-2.5 w-2.5 border-2",
  lg: "h-4 w-4 border-2",
  xl: "h-5 w-5 border-[3px]",
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase()
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export function AvatarWithStatus({
  src,
  alt,
  name = "User",
  status = "offline",
  size = "md",
  className,
  showStatus = true,
}: AvatarWithStatusProps) {
  const initials = getInitials(name)

  return (
    <div className="relative inline-block">
      <Avatar className={cn(sizeClasses[size], className)}>
        <AvatarImage src={src} alt={alt || name} />
        <AvatarFallback className="font-medium text-stone-700 dark:text-stone-300">
          {initials}
        </AvatarFallback>
      </Avatar>
      {showStatus && (
        <span
          className={cn(
            "absolute bottom-0 right-0 block rounded-full border-white dark:border-stone-950",
            statusClasses[status],
            statusSizeClasses[size]
          )}
          aria-label={`Status: ${status}`}
        />
      )}
    </div>
  )
}
