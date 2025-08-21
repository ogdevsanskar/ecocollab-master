"use client";

import type React from "react";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Send, X, Bot, Sparkles, Mic, MicOff, Volume2, VolumeX } from "lucide-react";

interface VoiceSettings {
  isListening: boolean;
  isSupported: boolean;
  isSpeaking: boolean;
  speechEnabled: boolean;
}

export default function AIVoiceAssistant() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [textInput, setTextInput] = useState("");
  const [conversationHistory, setConversationHistory] = useState<
    Array<{ role: string; content: string }>
  >([]);
  const [showVoiceHelp, setShowVoiceHelp] = useState(false);
  
  // Voice functionality state
  const [voiceSettings, setVoiceSettings] = useState<VoiceSettings>({
    isListening: false,
    isSupported: false,
    isSpeaking: false,
    speechEnabled: true
  });

  const recognitionRef = useRef<any>(null);
  const speechSynthesisRef = useRef<SpeechSynthesis | null>(null);

  // Initialize speech recognition and synthesis
  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') return;
    
    // Check for speech recognition support
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onstart = () => {
        setVoiceSettings(prev => ({ ...prev, isListening: true }));
      };

      recognitionRef.current.onresult = (event: any) => {
        const speechResult = event.results[0][0].transcript;
        setTextInput(speechResult);
        handleTextMessage(speechResult);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setVoiceSettings(prev => ({ ...prev, isListening: false }));
      };

      recognitionRef.current.onend = () => {
        setVoiceSettings(prev => ({ ...prev, isListening: false }));
      };

      setVoiceSettings(prev => ({ ...prev, isSupported: true }));
    }

    // Check for speech synthesis support
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      speechSynthesisRef.current = window.speechSynthesis;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (speechSynthesisRef.current) {
        speechSynthesisRef.current.cancel();
      }
    };
  }, []);

  // Voice recognition functions
  const startListening = () => {
    if (recognitionRef.current && !voiceSettings.isListening) {
      try {
        recognitionRef.current.start();
      } catch (error) {
        console.error('Error starting speech recognition:', error);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && voiceSettings.isListening) {
      recognitionRef.current.stop();
    }
  };

  // Text-to-speech function
  const speakResponse = (text: string) => {
    if (speechSynthesisRef.current && voiceSettings.speechEnabled && text) {
      // Cancel any ongoing speech
      speechSynthesisRef.current.cancel();
      
      // Clean text for better speech (remove emojis and markdown)
      const cleanText = text.replace(/[🌍🌱📊💰🗺️👥🎯🌡️🌳🌊🤖⚡🔥✨]/g, '')
                           .replace(/\*\*/g, '')
                           .replace(/\*/g, '');
      
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      
      // Try to use a more natural voice
      const voices = speechSynthesisRef.current.getVoices();
      const preferredVoice = voices.find(voice => 
        voice.name.includes('Google') || 
        voice.name.includes('Microsoft') ||
        voice.lang.includes('en-US')
      );
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.onstart = () => {
        setVoiceSettings(prev => ({ ...prev, isSpeaking: true }));
      };

      utterance.onend = () => {
        setVoiceSettings(prev => ({ ...prev, isSpeaking: false }));
      };

      utterance.onerror = () => {
        setVoiceSettings(prev => ({ ...prev, isSpeaking: false }));
      };

      speechSynthesisRef.current.speak(utterance);
    }
  };

  const toggleSpeech = () => {
    if (voiceSettings.isSpeaking && speechSynthesisRef.current) {
      speechSynthesisRef.current.cancel();
      setVoiceSettings(prev => ({ ...prev, isSpeaking: false }));
    } else {
      setVoiceSettings(prev => ({ ...prev, speechEnabled: !prev.speechEnabled }));
    }
  };

  const handleTextMessage = async (message: string) => {
    if (!message.trim()) return;

    setTranscript(message);
    setTextInput("");
    setIsProcessing(true);

    try {
      // Try the improved backend API with better error handling
      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: message,
          history: conversationHistory.slice(-4), // Keep last 4 exchanges for context
        }),
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }

      const data = await response.json();
      let aiResponse = data.response;

      // Check if this was a fallback response
      if (data.fallback) {
        console.log("Using backend fallback response");
      }

      setResponse(aiResponse);

      // Speak the response if voice is enabled
      if (voiceSettings.speechEnabled) {
        speakResponse(aiResponse);
      }

      // Update conversation history
      setConversationHistory((prev) => [
        ...prev.slice(-4), // Keep last 4 exchanges for context
        { role: "user", content: message },
        { role: "assistant", content: aiResponse },
      ]);
    } catch (error) {
      console.error("AI API Error:", error);

      // Enhanced fallback system with more contextual responses
      let aiResponse = "";
      const lowerCommand = message.toLowerCase();

      if (
        lowerCommand.includes("dashboard") ||
        lowerCommand.includes("main") ||
        lowerCommand.includes("home")
      ) {
        aiResponse =
          "Your dashboard shows real-time climate metrics with 3 active alerts. Current global temperature is 1.2°C above baseline with improving air quality trends in monitored regions.";
      } else if (
        lowerCommand.includes("project") ||
        lowerCommand.includes("initiative")
      ) {
        aiResponse =
          "Found 12 active climate projects: Coral reef restoration funded at $125,000, Amazon reforestation at $89,000, Ocean cleanup initiative needs $75,000 more. Which interests you?";
      } else if (
        lowerCommand.includes("data") ||
        lowerCommand.includes("analytics") ||
        lowerCommand.includes("metrics")
      ) {
        aiResponse =
          "Environmental insights: Deforestation decreased 15% this month, ocean pH stable at 8.1, air quality improved in 8 cities. Check the Data Hub for satellite imagery and IoT readings.";
      } else if (
        lowerCommand.includes("funding") ||
        lowerCommand.includes("blockchain") ||
        lowerCommand.includes("money") ||
        lowerCommand.includes("invest")
      ) {
        aiResponse =
          "Funding pool: $12.4 million across 32 projects. Smart contracts ensure milestone-based transparency. Connect your wallet to participate in funding decisions and earn rewards.";
      } else if (
        lowerCommand.includes("map") ||
        lowerCommand.includes("satellite") ||
        lowerCommand.includes("location")
      ) {
        aiResponse =
          "Satellite monitoring shows 3 deforestation hotspots requiring attention. Marine pollution detected in 2 coastal zones. Real-time monitoring active across 15 global regions.";
      } else if (
        lowerCommand.includes("community") ||
        lowerCommand.includes("collaborate") ||
        lowerCommand.includes("people")
      ) {
        aiResponse =
          "Community: 2,847 active participants. Trending discussions: Marine conservation with 45 posts, renewable energy with 32 posts. Join challenges to earn sustainability badges!";
      } else if (
        lowerCommand.includes("voice") ||
        lowerCommand.includes("speak") ||
        lowerCommand.includes("talk")
      ) {
        aiResponse =
          "Voice features are now active! You can speak to me using the microphone button and I'll respond with voice. Try asking me about your projects or environmental data!";
      } else if (
        lowerCommand.includes("help") ||
        lowerCommand.includes("assist") ||
        lowerCommand.includes("support")
      ) {
        aiResponse =
          "I'm your EcoChain AI assistant with voice capabilities! I can help with: climate data analysis, project funding guidance, environmental monitoring, platform navigation, and sustainability insights. Try using voice commands!";
      } else {
        aiResponse = `I understand you're asking about: "${message}". I can provide insights on climate data, project funding, environmental monitoring, or platform features. Try using voice commands or ask about "dashboard overview", "active projects", or "funding opportunities".`;
      }

      setResponse(aiResponse);
      
      // Speak the response if voice is enabled
      if (voiceSettings.speechEnabled) {
        speakResponse(aiResponse);
      }
    }

    setIsProcessing(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleTextMessage(textInput);
    }
  };

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
    if (!isExpanded) {
      setTranscript("");
      setResponse("");
      setTextInput("");
      setConversationHistory([]);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isExpanded && (
        <Card className="mb-4 w-80 p-4 bg-black/80 backdrop-blur-md border-[#328CC1]/30">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Bot className="w-5 h-5 text-[#328CC1]" />
                <Sparkles className="w-3 h-3 text-[#145214] absolute -top-1 -right-1 animate-pulse" />
              </div>
              <span className="text-sm font-medium text-[#F6F6F6]">
                EcoChain AI Assistant
              </span>
              <div className="px-2 py-1 bg-gradient-to-r from-[#328CC1]/20 to-[#145214]/20 rounded-full">
                <span className="text-xs text-[#328CC1]">AI-Powered</span>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={toggleExpanded}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="mb-3">
            {/* Voice Controls Header */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="text-xs text-[#F6F6F6]/70">Voice Assistant</span>
                {voiceSettings.isSupported && (
                  <div className="flex items-center space-x-1">
                    <div className={`w-2 h-2 rounded-full ${voiceSettings.isListening ? 'bg-red-500 animate-pulse' : 'bg-gray-500'}`}></div>
                    <span className="text-xs text-[#F6F6F6]/50">
                      {voiceSettings.isListening ? 'Listening...' : 'Ready'}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex items-center space-x-1">
                {/* Voice help button */}
                {voiceSettings.isSupported && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowVoiceHelp(!showVoiceHelp)}
                    className="w-8 h-8 p-0 text-[#328CC1] hover:text-[#328CC1]/80"
                    title="Voice command examples"
                  >
                    <Sparkles className="w-3 h-3" />
                  </Button>
                )}
                
                {/* Speech toggle button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleSpeech}
                  className={`w-8 h-8 p-0 ${voiceSettings.speechEnabled ? 'text-[#328CC1]' : 'text-gray-500'}`}
                  title={voiceSettings.speechEnabled ? 'Voice responses enabled' : 'Voice responses disabled'}
                >
                  {voiceSettings.isSpeaking ? <Volume2 className="w-4 h-4 animate-pulse" /> : 
                   voiceSettings.speechEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            {/* Input and Voice Controls */}
            <div className="flex space-x-2">
              <Input
                placeholder={voiceSettings.isListening ? "Listening..." : "Type or speak your message..."}
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 bg-[#0B3C5D]/30 border-[#328CC1]/30 text-[#F6F6F6] placeholder-[#F6F6F6]/50"
                disabled={isProcessing || voiceSettings.isListening}
              />
              
              {/* Voice input button */}
              {voiceSettings.isSupported && (
                <Button
                  onClick={voiceSettings.isListening ? stopListening : startListening}
                  size="sm"
                  className={`${voiceSettings.isListening 
                    ? 'bg-red-500 hover:bg-red-600' 
                    : 'bg-[#145214] hover:bg-[#145214]/80'} text-white`}
                  disabled={isProcessing}
                  title={voiceSettings.isListening ? 'Stop listening' : 'Start voice input'}
                >
                  {voiceSettings.isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </Button>
              )}
              
              {/* Send button */}
              <Button
                onClick={() => handleTextMessage(textInput)}
                size="sm"
                className="bg-[#328CC1] hover:bg-[#328CC1]/80 text-white"
                disabled={isProcessing || !textInput.trim()}
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>

            {/* Voice status messages */}
            {voiceSettings.isListening && (
              <div className="mt-2 p-2 bg-red-500/20 rounded-lg border border-red-500/30">
                <div className="flex items-center space-x-2">
                  <Mic className="w-4 h-4 text-red-400 animate-pulse" />
                  <span className="text-sm text-red-200">Listening... Speak now or click to stop</span>
                </div>
              </div>
            )}

            {voiceSettings.isSpeaking && (
              <div className="mt-2 p-2 bg-[#328CC1]/20 rounded-lg border border-[#328CC1]/30">
                <div className="flex items-center space-x-2">
                  <Volume2 className="w-4 h-4 text-[#328CC1] animate-pulse" />
                  <span className="text-sm text-[#328CC1]">Speaking response...</span>
                </div>
              </div>
            )}
          </div>

          {/* Voice Help Panel */}
          {showVoiceHelp && voiceSettings.isSupported && (
            <div className="mb-3 p-3 bg-[#328CC1]/10 rounded-lg border border-[#328CC1]/30">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium text-[#328CC1]">Voice Commands</h4>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowVoiceHelp(false)}
                  className="w-6 h-6 p-0 text-[#F6F6F6]/50 hover:text-[#F6F6F6]"
                >
                  <X className="w-3 h-3" />
                </Button>
              </div>
              <div className="space-y-1 text-xs text-[#F6F6F6]/80">
                <p>• "Show me the dashboard"</p>
                <p>• "What projects are active?"</p>
                <p>• "Tell me about funding"</p>
                <p>• "Show environmental data"</p>
                <p>• "How is the community doing?"</p>
                <p>• "What's the latest on climate?"</p>
              </div>
            </div>
          )}

          {transcript && (
            <div className="mb-3 p-2 bg-[#0B3C5D]/30 rounded-lg">
              <p className="text-xs text-[#328CC1] mb-1">You said:</p>
              <p className="text-sm text-[#F6F6F6]">{transcript}</p>
            </div>
          )}

          {isProcessing && (
            <div className="mb-3 p-2 bg-[#145214]/30 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-[#328CC1] rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-[#328CC1] rounded-full animate-bounce animate-delay-100"></div>
                <div className="w-2 h-2 bg-[#328CC1] rounded-full animate-bounce animate-delay-200"></div>
                <span className="text-xs text-[#F6F6F6]">Processing...</span>
              </div>
            </div>
          )}

          {response && (
            <div className="mb-3 p-2 bg-[#145214]/30 rounded-lg">
              <div className="flex items-center justify-between mb-1">
                <p className="text-xs text-[#145214]">AI Response:</p>
              </div>
              <p className="text-sm text-[#F6F6F6]">{response}</p>
            </div>
          )}

          <p className="text-xs text-[#F6F6F6]/60 mt-2 text-center">
            {voiceSettings.isSupported 
              ? "🎤 Voice-enabled AI! Speak or type about climate data, projects, funding, or say 'Show me the dashboard'"
              : "Ask about climate data, projects, funding, or type 'Show me the dashboard'"}
          </p>
        </Card>
      )}

      <Button
        onClick={toggleExpanded}
        className={`w-14 h-14 rounded-full shadow-lg transition-all duration-300 ${
          isExpanded
            ? "bg-[#0B3C5D] hover:bg-[#0B3C5D]/80"
            : "bg-gradient-to-r from-[#328CC1] to-[#145214] hover:scale-110 shadow-[#328CC1]/25"
        } text-white relative overflow-hidden`}
      >
        {isExpanded ? (
          <X className="w-6 h-6" />
        ) : (
          <div className="relative">
            <Bot className="w-6 h-6" />
            <Sparkles className="w-3 h-3 absolute -top-1 -right-1 animate-pulse" />
          </div>
        )}
        {!isExpanded && (
          <div className="absolute inset-0 bg-gradient-to-r from-[#328CC1]/20 to-[#145214]/20 animate-pulse rounded-full" />
        )}
      </Button>
    </div>
  );
}
