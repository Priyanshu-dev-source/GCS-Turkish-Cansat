"use client"

import { Play, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function Component() {
  const [errorCode, setErrorCode] = useState(803143)

  const bitParameters = [
    { id: 1, name: "Descent Rate C", status: "IN RANGE", color: "bg-green-500" },
    { id: 2, name: "Descent Rate SP", status: "O.F.RANGE", color: "bg-orange-500" },
    { id: 3, name: "Pressure Data C", status: "NORMAL", color: "bg-green-500" },
    { id: 4, name: "Orientation Data SP", status: "STABLE", color: "bg-green-500" },
    { id: 5, name: "Separation Activation", status: "FAILED", color: "bg-red-500" },
    { id: 6, name: "Filtering Mechanism", status: "ACTIVE", color: "bg-green-500" },
  ]

  return (
    <div className="bg-gray-900 text-cyan-400 p-6 font-mono text-sm w-full h-full mx-auto">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-cyan-400 text-base font-normal mb-2">Interface Alarm Status Console - IAS</h1>
        <div className="flex items-center gap-2">
          <span className="text-gray-400">⚠</span>
          <span className="text-gray-400">Error Code:</span>
          <span className="text-red-500 font-bold">{errorCode}</span>
        </div>
      </div>

      {/* Main Console Box */}
      <div className="border-2 border-cyan-400 p-4 mb-4">
        {/* Table Header */}
        <div className="grid grid-cols-2 gap-4 mb-3">
          <div className="text-cyan-400 font-bold">BIT PARAMETERS</div>
          <div className="text-cyan-400 font-bold">STATUS</div>
        </div>

        {/* Table Rows */}
        <div className="space-y-1">
          {bitParameters.map((param, index) => (
            <div key={index} className="grid grid-cols-2 gap-4 text-xs">
              <div className="text-gray-300">
                <span className="text-cyan-400 mr-2">{param.id}</span>
                {param.name}
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${param.color}`}></div>
                <span className="text-gray-300">{param.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Status Section */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-gray-400">Status:</span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500"></div>
            <span className="text-red-500 font-bold">Critical</span>
          </div>
          <Button className="ml-auto bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 text-xs h-auto" size="sm">
            <Download className="w-3 h-3 mr-1" />
            View Alert Log
          </Button>
        </div>
      </div>

      {/* Alarm Diagnostic Section */}
      <div>
        <div className="text-gray-400 mb-2">Alarm Diagnostic</div>
        <Button className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-1 text-xs h-auto" size="sm">
          <Play className="w-3 h-3 mr-1 fill-current" />
          RUN
        </Button>
      </div>
    </div>
  )
}
