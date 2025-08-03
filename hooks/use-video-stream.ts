"use client"

import { useRef, useState } from "react"

export function useVideoStream() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [streamUrl, setStreamUrl] = useState<string>("")

  const connectToStream = async (url: string) => {
    if (videoRef.current) {
      try {
        setStreamUrl(url)
        videoRef.current.src = url
        await videoRef.current.play()
        setIsConnected(true)
      } catch (error) {
        console.error("Failed to connect to stream:", error)
        setIsConnected(false)
      }
    }
  }

  const disconnectStream = () => {
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.src = ""
      setIsConnected(false)
    }
  }

  const startRecording = () => {
    setIsRecording(true)
    // Implement recording logic here
  }

  const stopRecording = () => {
    setIsRecording(false)
    // Implement stop recording logic here
  }

  const saveStream = () => {
    // Implement save functionality here
    console.log("Saving current stream...")
  }

  return {
    videoRef,
    isConnected,
    isRecording,
    streamUrl,
    connectToStream,
    disconnectStream,
    startRecording,
    stopRecording,
    saveStream,
  }
}
