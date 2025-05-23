
import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { 
  Bot, 
  Send, 
  User, 
  Sparkles, 
  MessageSquare,
  Lightbulb,
  TrendingUp,
  MapPin,
  Building2,
  Mic,
  Upload,
  MicOff
} from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: "Bonjour! Je suis votre assistant IA spécialisé dans l'analyse d'investissements au Maroc. Je peux vous aider à comprendre les données, expliquer les recommandations, ou répondre à vos questions sur les opportunités d'investissement régionales et sectorielles.",
      timestamp: new Date(),
      suggestions: [
        "Expliquez-moi les données de Casablanca-Settat",
        "Quels sont les meilleurs secteurs à investir?",
        "Comment interpréter le score de recommandation?",
        "Tendances du marché marocain"
      ]
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickQuestions = [
    {
      category: "Analyse Régionale",
      icon: MapPin,
      questions: [
        "Quelles sont les régions les plus attractives?",
        "Comment comparer Casablanca et Rabat?",
        "Données démographiques par région"
      ]
    },
    {
      category: "Analyse Sectorielle", 
      icon: Building2,
      questions: [
        "Quel secteur a le plus de potentiel?",
        "Risques du secteur technologique",
        "Opportunités dans l'agriculture"
      ]
    },
    {
      category: "Recommandations",
      icon: TrendingUp,
      questions: [
        "Comment améliorer mon score?",
        "Pourquoi cette recommandation?",
        "Alternatives d'investissement"
      ]
    }
  ];

  const simulateAIResponse = (userMessage: string) => {
    setIsTyping(true);
    
    setTimeout(() => {
      let response = "";
      let suggestions: string[] = [];

      if (userMessage.toLowerCase().includes("casablanca")) {
        response = "Casablanca-Settat est la région économique la plus dynamique du Maroc avec 6.86M d'habitants et un PIB de 250 milliards MAD. Elle concentre 33% du PIB national et offre d'excellentes opportunités dans les secteurs financier, industriel et logistique. Le niveau d'éducation de 75% et le taux d'emploi de 65% en font un choix privilégié pour les investisseurs.";
        suggestions = ["Secteurs porteurs à Casablanca", "Comparaison avec Rabat", "Coûts d'investissement"];
      } else if (userMessage.toLowerCase().includes("secteur")) {
        response = "Les secteurs les plus prometteurs au Maroc sont : 1) Technologies (croissance 8.5%, potentiel 95%) - émergent avec le Plan Maroc Digital, 2) Tourisme (croissance 5.2%, potentiel 90%) - soutenu par la Vision 2030, 3) Industrie (croissance 4.2%, potentiel 85%) - automobile et aéronautique en tête. Chaque secteur présente des opportunités uniques selon votre profil de risque.";
        suggestions = ["Détails secteur technologique", "Investir dans le tourisme", "Industrie automobile"];
      } else if (userMessage.toLowerCase().includes("recommandation")) {
        response = "Les recommandations sont générées par notre IA en analysant 50+ indicateurs : données démographiques, PIB régional, niveau d'éducation, taux d'emploi, potentiel sectoriel, et vos préférences personnelles. Le score global (0-10) combine performance économique, stabilité, et potentiel de croissance. Un score >8 indique une excellente opportunité.";
        suggestions = ["Améliorer mon profil", "Facteurs de scoring", "Risques à considérer"];
      } else {
        response = "Je peux vous aider avec des analyses détaillées sur les régions et secteurs du Maroc. Posez-moi une question spécifique sur les données économiques, les opportunités d'investissement, ou demandez-moi d'expliquer une recommandation particulière.";
        suggestions = ["Analyse comparative", "Tendances du marché", "Conseils d'investissement"];
      }

      const assistantMessage: Message = {
        id: Date.now().toString(),
        type: 'assistant',
        content: response,
        timestamp: new Date(),
        suggestions
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    simulateAIResponse(input);
    setInput('');
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
  };

  const handleQuickQuestion = (question: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: question,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    simulateAIResponse(question);
  };

  const handleMicToggle = () => {
    setIsRecording(!isRecording);
    // TODO: Implement voice recording logic
    console.log(isRecording ? 'Stopping recording...' : 'Starting recording...');
  };

  const handleFileUpload = () => {
    // TODO: Implement file upload logic
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.doc,.docx,.txt';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        console.log('File selected:', file.name);
        // Process the uploaded file here
      }
    };
    input.click();
  };

  return (
    <div className="p-6 space-y-6 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center">
            <Bot className="w-8 h-8 mr-3 text-cyan-400" />
            Assistant IA
          </h1>
          <p className="text-slate-400 mt-2">Votre expert en investissements régionaux du Maroc</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg border border-green-500/30">
          <Sparkles className="w-5 h-5 text-green-400" />
          <span className="text-green-400 font-medium">En ligne</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1">
        {/* Quick Questions Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <Card className="gradient-card border-slate-700/50">
            <CardHeader>
              <CardTitle className="text-white text-lg flex items-center">
                <Lightbulb className="w-5 h-5 mr-2 text-yellow-400" />
                Questions Rapides
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {quickQuestions.map((category, index) => {
                const Icon = category.icon;
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center text-sm font-medium text-cyan-400">
                      <Icon className="w-4 h-4 mr-2" />
                      {category.category}
                    </div>
                    <div className="space-y-1">
                      {category.questions.map((question, qIndex) => (
                        <Button
                          key={qIndex}
                          variant="ghost"
                          size="sm"
                          className="w-full text-left justify-start text-slate-300 hover:text-white hover:bg-slate-800/50 h-auto p-2"
                          onClick={() => handleQuickQuestion(question)}
                        >
                          {question}
                        </Button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* AI Tools */}
          <Card className="gradient-card border-slate-700/50">
            <CardHeader>
              <CardTitle className="text-white text-lg flex items-center">
                <Bot className="w-5 h-5 mr-2 text-cyan-400" />
                Outils IA
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                variant="outline"
                size="sm"
                className={`w-full border-slate-600 text-slate-300 hover:bg-slate-800/50 hover:border-slate-500 ${
                  isRecording ? 'bg-red-500/20 border-red-500 text-red-400' : ''
                }`}
                onClick={handleMicToggle}
              >
                {isRecording ? <MicOff className="w-4 h-4 mr-2" /> : <Mic className="w-4 h-4 mr-2" />}
                {isRecording ? 'Arrêter' : 'Message Audio'}
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full border-slate-600 text-slate-300 hover:bg-slate-800/50 hover:border-slate-500"
                onClick={handleFileUpload}
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload Documents
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Chat Interface */}
        <div className="lg:col-span-3 flex flex-col">
          <Card className="gradient-card border-slate-700/50 flex-1 flex flex-col">
            <CardHeader className="border-b border-slate-700/50">
              <CardTitle className="text-white flex items-center">
                <MessageSquare className="w-5 h-5 mr-2 text-cyan-400" />
                Conversation
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0">
              <ScrollArea className="flex-1 p-6">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`flex max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          message.type === 'user' 
                            ? 'bg-gradient-to-r from-cyan-500 to-blue-500 ml-3' 
                            : 'bg-gradient-to-r from-green-500 to-emerald-500 mr-3'
                        }`}>
                          {message.type === 'user' ? 
                            <User className="w-4 h-4 text-white" /> : 
                            <Bot className="w-4 h-4 text-white" />
                          }
                        </div>
                        <div className={`rounded-lg p-3 ${
                          message.type === 'user' 
                            ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white' 
                            : 'ai-chat-bubble text-white'
                        }`}>
                          <p>{message.content}</p>
                          <p className="text-xs opacity-70 mt-2">
                            {message.timestamp.toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="flex">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mr-3">
                          <Bot className="w-4 h-4 text-white" />
                        </div>
                        <div className="ai-chat-bubble rounded-lg p-3">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {messages.length > 0 && messages[messages.length - 1].suggestions && (
                    <div className="flex justify-start">
                      <div className="max-w-[80%] ml-11">
                        <div className="flex flex-wrap gap-2">
                          {messages[messages.length - 1].suggestions?.map((suggestion, index) => (
                            <Badge
                              key={index}
                              variant="outline"
                              className="cursor-pointer hover:bg-cyan-500/20 hover:border-cyan-500 border-slate-600 text-slate-300"
                              onClick={() => handleSuggestionClick(suggestion)}
                            >
                              {suggestion}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <div ref={messagesEndRef} />
              </ScrollArea>
              
              {/* Input Area */}
              <div className="border-t border-slate-700/50 p-4">
                <div className="flex space-x-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Posez votre question sur les investissements au Maroc..."
                    className="flex-1 bg-slate-800 border-slate-700 text-white placeholder-slate-400"
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  />
                  <Button
                    onClick={handleSend}
                    disabled={!input.trim() || isTyping}
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
