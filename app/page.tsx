"use client"

import { useState } from "react"
import { MeshGradient, DotOrbit } from "@paper-design/shaders-react"

export default function PaperShaderPage() {
  const [intensity, setIntensity] = useState(1.5)
  const [speed, setSpeed] = useState(0.75)
  const [isInteracting, setIsInteracting] = useState(false)
  const [activeEffect, setActiveEffect] = useState("mesh")
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText("pnpm i v0-cli")
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  return (
    <div className="w-full h-screen bg-black relative overflow-hidden">
      {activeEffect === "mesh" && (
        <MeshGradient
          className="w-full h-full absolute inset-0"
          colors={["#000033", "#001122", "#002244", "#003366"]}
          speed={speed}
        //backgroundColor="#000000"
        />
      )}

      {activeEffect === "dots" && (
        <div className="w-full h-full absolute inset-0 bg-black">
          <DotOrbit
            className="w-full h-full"
            //dotColor="#333333"
            //orbitColor="#1a1a1a"
            speed={speed}
          //intensity={intensity}
          />
        </div>
      )}

      {activeEffect === "combined" && (
        <>
          <MeshGradient
            className="w-full h-full absolute inset-0"
            colors={["#000033", "#001122", "#002244", "#003366"]}
            speed={speed * 0.5}
          //wireframe="true"
          //backgroundColor="#000000"
          />
          <div className="w-full h-full absolute inset-0 opacity-60">
            <DotOrbit
              className="w-full h-full"
              //dotColor="#333333"
              //orbitColor="#1a1a1a"
              speed={speed * 1.5}
            //intensity={intensity * 0.8}
            />
          </div>
        </>
      )}

      {/* UI Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Header */}
        <div className="absolute top-8 left-8 pointer-events-auto"></div>

        {/* Effect Controls */}
        <div className="absolute bottom-8 left-8 pointer-events-auto"></div>

        {/* Parameter Controls */}
        <div className="absolute bottom-8 right-8 pointer-events-auto space-y-4"></div>

        {/* Status indicator */}
        <div className="absolute top-8 right-8 pointer-events-auto"></div>
      </div>

      {/* Lighting overlay effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/3 w-32 h-32 bg-gray-800/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: `${3 / speed}s` }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-white/2 rounded-full blur-2xl animate-pulse"
          style={{ animationDuration: `${2 / speed}s`, animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-20 h-20 bg-gray-900/3 rounded-full blur-xl animate-pulse"
          style={{ animationDuration: `${4 / speed}s`, animationDelay: "0.5s" }}
        />
      </div>

      <div className="absolute top-16 sm:top-1/4 left-4 sm:left-1/4 flex flex-col items-left justify-center pointer-events-none px-4 sm:px-0">
        <div className="text-left font-mono text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-white leading-tight">
          Calmware
        </div>
        <div className="text-left font-mono text-base sm:text-lg md:text-lg text-gray-400 mt-2 sm:mt-3">
          Software solutions consultancy
        </div>
      </div>

      {/* Services Section */}
      <div className="absolute top-2/5 sm:top-3/5 left-1/2 transform -translate-x-1/2 flex flex-col items-center justify-center pointer-events-none px-4">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
          {/* AI Solutions Card */}
          <div className="group relative">
            <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-xl px-3 py-3 sm:px-6 sm:py-4 text-center font-mono hover:bg-white/10 transition-all duration-300 hover:scale-105 min-w-[180px] sm:min-w-[200px]">
              <div className="text-lg text-white mb-1">AI</div>
              <div className="text-sm text-gray-300">Machine Learning & Automation</div>
            </div>
          </div>

          {/* Blockchain Solutions Card */}
          <div className="group relative">
            <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-xl px-3 py-3 sm:px-6 sm:py-4 text-center font-mono hover:bg-white/10 transition-all duration-300 hover:scale-105 min-w-[180px] sm:min-w-[200px]">
              <div className="text-lg text-white mb-1">Blockchain</div>
              <div className="text-sm text-gray-300">Distributed Software</div>
            </div>
          </div>

          {/* Web2 Solutions Card */}
          <div className="group relative">
            <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-xl px-3 py-3 sm:px-6 sm:py-4 text-center font-mono hover:bg-white/10 transition-all duration-300 hover:scale-105 min-w-[180px] sm:min-w-[200px]">
              <div className="text-lg text-white mb-1">Web</div>
              <div className="text-sm text-gray-300">Modern Web Applications</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
