"use client"

import { useState } from "react"
import { Square, Circle, Save, Send, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { VideoStreamPlayer } from "@/components/ui/videoFeed"
import { useVideoStream } from "@/hooks/use-video-stream"

export default function Component() {
  const { isRecording, startRecording, stopRecording, saveStream } = useVideoStream()
  const [isEnlarged, setIsEnlarged] = useState(false)

  const handleRecord = () => {
    if (isRecording) {
      stopRecording()
    } else {
      startRecording()
    }
  }

  const toggleEnlarge = () => {
    setIsEnlarged(!isEnlarged)
  }

  return (
    <div className="bg-gray-900 text-white p-4 font-mono text-sm max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border border-white flex items-center justify-center">
            <div className="w-2 h-2 bg-white"></div>
          </div>
          <span className="text-white text-base">Live Video Stream</span>
        </div>
        <Button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-1 text-sm h-auto">
          <Square className="w-3 h-3 mr-1 fill-current" />
          Stop
        </Button>
      </div>

      {/* Video Feed */}
      <div onClick={toggleEnlarge} className="cursor-pointer">
        <VideoStreamPlayer streamUrl="wss://your-websocket-stream-url" className="mb-4 h-[150px]" />
      </div>

      {isEnlarged && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={toggleEnlarge}
        >
          <VideoStreamPlayer streamUrl="wss://your-websocket-stream-url" className="h-[80vh] w-[80vw]" />
        </div>
      )}

      {/* Control Buttons Row */}
      <div className="flex items-center gap-2 mb-4">
        <Button
          className={`${isRecording ? "bg-red-600 hover:bg-red-700" : "bg-purple-600 hover:bg-purple-700"} text-white px-2 py-2 text-sm h-auto`}
          onClick={handleRecord}
        >
          <Circle className={`w-4 h-4 mr-2 ${isRecording ? "fill-current animate-pulse" : "fill-current"}`} />
          {isRecording ? "Stop" : "Record"}
        </Button>
        <Button className="bg-purple-600 hover:bg-purple-700 text-white px-2 py-2 text-sm h-auto" onClick={saveStream}>
          <Save className="w-4 h-4 mr-2" />
          Save
        </Button>

        {/* Filter Command Section */}
        <div className="ml-auto flex items-center gap-2">
          <span className="text-gray-300">Filter Command</span>
          <Input
            value="669R"
            className="bg-gray-800 border-gray-600 text-white w-20 h-8 text-center text-sm"
            readOnly
          />
          <Button className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 text-sm h-auto">
            <Send className="w-3 h-3 mr-1" />
            Send
          </Button>
        </div>
      </div>

      {/* Status Section */}
      <div className="grid grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-2">
          <div className="text-gray-300 mb-3">Status</div>

          <div className="border border-gray-600 p-3 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-gray-400">Filter:</span>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-white">Activated</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-400">Last Command:</span>
              <span className="text-white">669R</span>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 text-xs h-auto">
              <RotateCcw className="w-3 h-3 mr-1" />
              Reset to N
            </Button>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-1 mt-8">
          <div className="flex justify-between">
            <span className="text-gray-400">Camera:</span>
            <span className="text-green-400">ON</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Storage:</span>
            <span className="text-green-400">OK</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Camera Status:</span>
            <span className="text-cyan-400">Recording</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Battery Voltage:</span>
            <span className="text-white">8.4 V</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Filter Mechanism:</span>
            <span className="text-cyan-400">Responding</span>
          </div>
        </div>
      </div>
    </div>
  )
}
