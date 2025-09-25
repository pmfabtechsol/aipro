import { ChevronDownIcon, SendIcon } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Textarea } from "../../../../components/ui/textarea";

interface ChatMessage {
  id: number;
  type: "ai" | "user";
  content: string | {
    intro: string;
    points: Array<{
      text: string;
      bold?: string;
      continuation?: string;
    }>;
    conclusion: string;
  };
  timestamp: string;
  avatar: string;
}

const initialMessages: ChatMessage[] = [
  {
    id: 1,
    type: "ai",
    content:
      "Hello! I'm your AI assistant. I can help you manage client conversations, analyze deals, and generate proposals. How can I assist you today?",
    timestamp: "AI Assistant • Just now",
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-15.svg",
  },
];

const aiResponses = [
  "I can help you analyze that client interaction! Let me break down the key insights from your conversation.",
  "Based on your description, here are some strategic recommendations for moving forward with this client.",
  "That's a great question! Let me provide you with some actionable insights to help close this deal.",
  "I understand the pricing concerns. Here's how you can demonstrate value to address their objections.",
  "Excellent! I can help you craft a compelling proposal that addresses their specific needs and concerns.",
  "Let me analyze the client's behavior patterns and suggest the best approach for your next interaction.",
];

export const ChatSection = (): JSX.Element => {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const formatTimestamp = (type: "ai" | "user") => {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return type === "ai" ? `AI Assistant • ${timeString}` : `You • ${timeString}`;
  };

  const generateAIResponse = (): string => {
    const responses = aiResponses;
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now(),
      type: "user",
      content: inputValue.trim(),
      timestamp: formatTimestamp("user"),
      avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-29.svg",
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: Date.now() + 1,
        type: "ai",
        content: generateAIResponse(),
        timestamp: formatTimestamp("ai"),
        avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-15.svg",
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000); // Random delay between 1-3 seconds
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
  };
  return (
    <div className="w-full h-full flex flex-col translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
      {/* Header */}
      <header className="w-full bg-white border-b border-gray-200 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms] p-4 lg:px-6 lg:py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <h1 className="text-lg lg:text-xl font-normal text-gray-900 [font-family:'Inter',Helvetica]">
              AI Chat
            </h1>

            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-sm font-normal text-gray-500 [font-family:'Inter',Helvetica]">
                AI Assistant Online
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Button className="h-9 bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 gap-2 text-sm">
              <img
                className="w-3 h-3.5"
                alt="Save icon"
                src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/svg.svg"
              />
              <span className="hidden sm:inline">Save as New Client</span>
              <span className="sm:hidden">Save Client</span>
            </Button>

            <Button
              variant="outline"
              className="h-9 bg-white border-gray-300 text-black rounded-lg px-3 gap-2 text-sm"
            >
              <span className="font-normal [font-family:'Inter',Helvetica] hidden sm:inline">
                Link to Existing Client
              </span>
              <span className="font-normal [font-family:'Inter',Helvetica] sm:hidden">
                Link Client
              </span>
              <ChevronDownIcon className="w-4 h-4 lg:w-5 lg:h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Chat Messages */}
      <main className="flex-1 overflow-hidden translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
        <div className="h-full overflow-y-auto p-4 lg:p-6 space-y-4">
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.type === "user" ? "flex-row-reverse" : ""} animate-fade-in`}
            >
              <Avatar className="w-8 h-8 flex-shrink-0">
                <AvatarImage src={message.avatar} alt="Avatar" />
                <AvatarFallback>
                  {message.type === "ai" ? "AI" : "U"}
                </AvatarFallback>
              </Avatar>

              <div
                className={`flex flex-col gap-1 max-w-full lg:max-w-[768px] ${message.type === "user" ? "items-end" : ""}`}
              >
                <Card
                  className={`${message.type === "ai" ? "bg-gray-100" : "bg-gradient-to-r from-blue-500 to-blue-700"} border-0 shadow-sm`}
                >
                  <CardContent className="p-3 lg:p-4">
                    {typeof message.content === "string" ? (
                      <p
                        className={`text-sm lg:text-base font-normal [font-family:'Inter',Helvetica] leading-6 ${
                          message.type === "ai" ? "text-gray-800" : "text-white"
                        }`}
                      >
                        {message.content}
                      </p>
                    ) : (
                      <div className="flex flex-col gap-3">
                        <p className="text-sm lg:text-base font-normal [font-family:'Inter',Helvetica] text-gray-800 leading-normal">
                          {message.content.intro}
                        </p>

                        <div className="flex flex-col gap-1">
                          {message.content.points.map((point, pointIndex) => (
                            <div
                              key={pointIndex}
                              className="flex items-start gap-1"
                            >
                              <span className="text-sm lg:text-base font-normal [font-family:'Inter',Helvetica] text-gray-700">
                                • {point.text}
                              </span>
                              {point.bold && (
                                <span className="text-sm lg:text-base font-bold [font-family:'Inter',Helvetica] text-gray-700">
                                  {point.bold}
                                </span>
                              )}
                              {point.continuation && (
                                <span className="text-sm lg:text-base font-normal [font-family:'Inter',Helvetica] text-gray-700">
                                  {point.continuation}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>

                        <p className="text-sm lg:text-base font-normal [font-family:'Inter',Helvetica] text-gray-800 leading-normal">
                          {message.content.conclusion}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <span
                  className={`text-xs font-normal [font-family:'Inter',Helvetica] text-gray-500 leading-4 px-1 ${
                    message.type === "user" ? "text-right" : ""
                  }`}
                >
                  {message.timestamp}
                </span>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-3 animate-fade-in">
              <Avatar className="w-8 h-8 flex-shrink-0">
                <AvatarImage src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-15.svg" alt="AI Avatar" />
                <AvatarFallback>AI</AvatarFallback>
              </Avatar>

              <div className="flex flex-col gap-1">
                <Card className="bg-gray-100 border-0 shadow-sm">
                  <CardContent className="p-3 lg:p-4">
                    <div className="flex items-center gap-1">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                      <span className="text-sm text-gray-500 ml-2 [font-family:'Inter',Helvetica]">AI is typing...</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Scroll anchor */}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Message Input */}
      <footer className="w-full bg-white border-t border-gray-200 p-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <Textarea
              ref={textareaRef}
              placeholder="Type your message... (Shift + Enter for new line, Enter to send)"
              className="w-full min-h-[60px] lg:min-h-[80px] max-h-32 resize-none border-gray-300 bg-white text-sm lg:text-base [font-family:'Inter',Helvetica] placeholder:text-gray-400 leading-6 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              value={inputValue}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              disabled={isTyping}
            />
          </div>

          <Button 
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            className="w-12 h-12 lg:w-14 lg:h-14 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-lg p-0 flex-shrink-0 transition-all duration-200"
          >
            <SendIcon className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2 mt-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setInputValue("Help me analyze a client conversation")}
            className="text-xs lg:text-sm h-8 px-3 border-gray-300 hover:bg-gray-50"
            disabled={isTyping}
          >
            Analyze Conversation
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setInputValue("Generate a proposal for this client")}
            className="text-xs lg:text-sm h-8 px-3 border-gray-300 hover:bg-gray-50"
            disabled={isTyping}
          >
            Generate Proposal
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setInputValue("What's the best follow-up strategy?")}
            className="text-xs lg:text-sm h-8 px-3 border-gray-300 hover:bg-gray-50"
            disabled={isTyping}
          >
            Follow-up Strategy
          </Button>
        </div>
      </footer>
    </div>
  );
};
