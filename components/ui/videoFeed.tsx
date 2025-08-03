"use client"

import { useEffect } from "react"
import { useVideoStream } from "@/hooks/use-video-stream"

interface VideoStreamPlayerProps {
  streamUrl?: string
  className?: string
}

export function VideoStreamPlayer({ streamUrl = "", className = "" }: VideoStreamPlayerProps) {
  const { videoRef, isConnected, connectToStream } = useVideoStream()

  useEffect(() => {
    if (streamUrl) {
      connectToStream(streamUrl)
    }
  }, [streamUrl])

  return (
    <div className={`relative bg-black rounded overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        className="w-full h-64 object-cover"
        autoPlay
        muted
        playsInline
        controls={false}
        style={{ backgroundColor: "#000" }}
      >
        Your browser does not support the video tag.
      </video>

      {/* Video Overlay Info */}
      <div className="absolute top-2 left-2 bg-black bg-opacity-50 px-2 py-1 rounded text-xs">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isConnected ? "bg-red-500 animate-pulse" : "bg-gray-500"}`}></div>
          <span className="text-white">{isConnected ? "LIVE" : "OFFLINE"}</span>
        </div>
      </div>

      {/* Video Quality Indicator */}
      <div className="absolute top-2 right-2 bg-black bg-opacity-50 px-2 py-1 rounded text-xs text-white">
        1080p • 30fps
      </div>

      {/* Connection Status */}
      <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 px-2 py-1 rounded text-xs">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-500" : "bg-red-500"}`}></div>
          <span className="text-white">{isConnected ? "Connected" : "Disconnected"}</span>
        </div>
      </div>

      {/* No Signal Placeholder */}
      {!isConnected && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
          <div className="text-center text-gray-400">
            <div className="text-2xl mb-2">📡</div>
            <div>No Signal</div>
            <div className="text-xs mt-1">Waiting for stream...</div>
          </div>
        </div>
      )}
    </div>
  )
}
