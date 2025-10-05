"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Send, Sparkles, Loader2 } from "lucide-react"
import { api } from "../lib/api"

interface Message {
  role: "user" | "assistant"
  content: string
}

export default function SagePage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! I'm S.A.G.E. (Sustainable Action Guidance Engine), your AI assistant for reducing your carbon footprint. Ask me anything about sustainable travel, emission reduction strategies, or eco-friendly alternatives!",
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMessage = input.trim()
    setInput("")
    setMessages((prev) => [...prev, { role: "user", content: userMessage }])
    setLoading(true)

    try {
      const response = await api.post("/sage/chat", {
        message: userMessage,
        conversation_history: messages,
      })

      setMessages((prev) => [...prev, { role: "assistant", content: response.data.response }])
    } catch (error) {
      console.error("Failed to get response:", error)
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I apologize, but I'm having trouble responding right now. Please try again.",
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-12rem)] flex flex-col">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-olive to-sage flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-4xl font-serif font-bold text-olive">S.A.G.E.</h2>
            <p className="text-olive-dark">Sustainable Action Guidance Engine</p>
          </div>
        </div>
      </div>

      {/* Chat Container */}
      <div className="flex-1 bg-white rounded-2xl border border-olive/10 flex flex-col overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message, index) => (
            <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.role === "user" ? "bg-olive text-cream" : "bg-cream border border-olive/10 text-olive"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-olive" />
                    <span className="text-xs font-medium text-olive">S.A.G.E.</span>
                  </div>
                )}
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="max-w-[80%] rounded-2xl px-4 py-3 bg-cream border border-olive/10">
                <div className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 text-olive animate-spin" />
                  <span className="text-sm text-olive">S.A.G.E. is thinking...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <div className="border-t border-olive/10 p-4">
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask S.A.G.E. about sustainable travel..."
              className="flex-1 px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-6 py-3 bg-terracotta text-cream rounded-lg hover:bg-terracotta-dark transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
            >
              <Send className="w-5 h-5" />
              Send
            </button>
          </form>
        </div>
      </div>

      {/* Suggested Questions */}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => setInput("What are the best ways to reduce my carbon footprint when commuting?")}
          className="px-4 py-2 bg-white border border-olive/20 text-olive rounded-lg hover:bg-olive/5 transition-colors text-sm"
        >
          Reduce commute emissions
        </button>
        <button
          onClick={() => setInput("How can I make my long-distance travel more sustainable?")}
          className="px-4 py-2 bg-white border border-olive/20 text-olive rounded-lg hover:bg-olive/5 transition-colors text-sm"
        >
          Sustainable long-distance travel
        </button>
        <button
          onClick={() => setInput("What are eco-friendly alternatives to driving?")}
          className="px-4 py-2 bg-white border border-olive/20 text-olive rounded-lg hover:bg-olive/5 transition-colors text-sm"
        >
          Alternatives to driving
        </button>
      </div>
    </div>
  )
}

import axios from "axios"

export const customApi = axios.create({
  baseURL: "https://your-api-endpoint.com",
})
