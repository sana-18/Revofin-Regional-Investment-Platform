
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
  MicOff,
  Upload,
  FileText,
  Play,
  Pause,
  Download
} from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestions?: string[];
  audioUrl?: string;
  attachment?: {
    name: string;
    type: string;
    size: number;
  };
}

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: "Bonjour! Je suis votre assistant IA spécialisé dans l'analyse d'investissements au Maroc basé sur les données socio-économiques officielles 2020-2024. Je peux analyser les tendances régionales, sectorielles, démographiques et économiques. Vous pouvez me poser des questions par écrit, audio ou en uploadant des documents.",
      timestamp: new Date(),
      suggestions: [
        "Analyse Casablanca-Settat vs Rabat-Salé-Kénitra",
        "Évolution du chômage 2020-2024",
        "Meilleurs secteurs d'investissement",
        "Tendances démographiques par région"
      ]
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState<string | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);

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
        "Comparer PIB Casablanca vs Tanger 2024",
        "Évolution démographique toutes régions",
        "Classement régional par croissance PIB"
      ]
    },
    {
      category: "Marché du Travail", 
      icon: Building2,
      questions: [
        "Évolution chômage par région 2020-2024",
        "Disparités hommes-femmes emploi",
        "Secteurs créateurs d'emplois"
      ]
    },
    {
      category: "Éducation & Démographie",
      icon: TrendingUp,
      questions: [
        "Progression alphabétisation par région",
        "Structure âge population 2024",
        "Scolarisation filles vs garçons"
      ]
    }
  ];

  const simulateAIResponse = (userMessage: string, hasAttachment = false) => {
    setIsTyping(true);
    
    setTimeout(() => {
      let response = "";
      let suggestions: string[] = [];

      if (hasAttachment) {
        response = "J'ai analysé votre document. Basé sur les données socio-économiques marocaines 2020-2024, voici mes conclusions : Les indicateurs montrent une reprise économique avec une croissance PIB de 3.4% en 2024. Les régions Casablanca-Settat, Rabat-Salé-Kénitra et Tanger-Tétouan-Al Hoceima dominent l'économie nationale avec 62.7% du PIB total.";
        suggestions = ["Détails par région", "Recommandations sectorielles", "Analyse comparative"];
      } else if (userMessage.toLowerCase().includes("casablanca") || userMessage.toLowerCase().includes("rabat")) {
        response = "**Analyse Comparative Casablanca-Settat vs Rabat-Salé-Kénitra (2024):**\n\n📊 **PIB:** Casablanca 398.5B MAD vs Rabat 245.2B MAD\n👥 **Population:** Casablanca 7.2M vs Rabat 4.85M\n💼 **Chômage:** Casablanca 9.8% vs Rabat 11.2%\n🎓 **Alphabétisation:** Casablanca 82.1% vs Rabat 84.5%\n📈 **Croissance:** Casablanca 3.8% vs Rabat 3.5%\n\n**Recommandation:** Casablanca pour l'industrie et finance, Rabat pour services publics et technologies.";
        suggestions = ["Analyse sectorielle détaillée", "Évolution 2020-2024", "Opportunités d'investissement"];
      } else if (userMessage.toLowerCase().includes("chômage") || userMessage.toLowerCase().includes("emploi")) {
        response = "**Évolution du Chômage au Maroc 2020-2024:**\n\n📈 **Tendance générale:** Amélioration progressive\n🏙️ **Urbain:** Taux plus élevé (moyenne 11.5%)\n🌾 **Rural:** Meilleur taux (moyenne 7.2%)\n👨 **Hommes:** 8.7% (2024)\n👩 **Femmes:** 13.6% (2024)\n\n**Régions les plus performantes:**\n1. Tanger-Tétouan-Al Hoceima: 8.9%\n2. Casablanca-Settat: 9.8%\n3. Rabat-Salé-Kénitra: 11.2%";
        suggestions = ["Politiques d'emploi", "Secteurs porteurs", "Formation professionnelle"];
      } else if (userMessage.toLowerCase().includes("secteur") || userMessage.toLowerCase().includes("investissement")) {
        response = "**Secteurs d'Investissement Prioritaires 2024:**\n\n🏭 **Technologies:** +12.5% croissance, 320K emplois\n🚗 **Automobile:** Exports 135.8B MAD, Tanger leader\n🏗️ **BTP:** +3.5% croissance, 1.15M emplois\n🌾 **Agriculture:** 3.25M emplois, modernisation en cours\n🏖️ **Tourisme:** Reprise forte, 95.3B MAD recettes\n\n**Recommandation par région:**\n• Casablanca: Finance, Industrie\n• Tanger: Automobile, Logistique\n• Rabat: Technologies, Services";
        suggestions = ["Analyse risques sectoriels", "Potentiel de croissance", "Partenariats publics-privés"];
      } else if (userMessage.toLowerCase().includes("démographie") || userMessage.toLowerCase().includes("population")) {
        response = "**Tendances Démographiques Maroc 2020-2024:**\n\n👥 **Population totale:** 37.8M habitants (+2.1%)\n🏠 **Ménages:** 9.2M (+1.8%)\n👶 **0-14 ans:** 25.8% (vieillissement progressif)\n💼 **15-59 ans:** 63.7% (population active)\n👴 **60+ ans:** 10.5% (augmentation constante)\n\n**Défis démographiques:**\n• Vieillissement population\n• Urbanisation croissante\n• Besoin infrastructures éducatives";
        suggestions = ["Projection 2030", "Impact économique", "Politiques démographiques"];
      } else {
        response = "Je peux vous aider avec des analyses détaillées basées sur les données officielles marocaines 2020-2024. Mes domaines d'expertise incluent :\n\n📊 **Analyses régionales** - PIB, démographie, emploi\n💼 **Marché du travail** - Chômage, activité, secteurs\n🎓 **Éducation** - Alphabétisation, scolarisation\n💰 **Économie** - Croissance, secteurs, investissements\n📈 **Tendances** - Évolutions temporelles, projections\n\nPosez-moi une question spécifique ou uploadez un document pour analyse !";
        suggestions = ["Étude comparative régions", "Analyse sectorielle", "Tendances 2020-2024"];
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
    }, 2000);
  };

  const handleSend = () => {
    if (!input.trim() && uploadedFiles.length === 0) return;

    const hasAttachment = uploadedFiles.length > 0;
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input || 'Document téléchargé pour analyse',
      timestamp: new Date(),
      attachment: hasAttachment ? {
        name: uploadedFiles[0].name,
        type: uploadedFiles[0].type,
        size: uploadedFiles[0].size
      } : undefined
    };

    setMessages(prev => [...prev, userMessage]);
    simulateAIResponse(input, hasAttachment);
    setInput('');
    setUploadedFiles([]);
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

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);
      audioChunks.current = [];

      mediaRecorder.current.ondataavailable = (event) => {
        audioChunks.current.push(event.data);
      };

      mediaRecorder.current.onstop = () => {
        const audioBlob = new Blob(audioChunks.current, { type: 'audio/wav' });
        const audioUrl = URL.createObjectURL(audioBlob);
        
        const userMessage: Message = {
          id: Date.now().toString(),
          type: 'user',
          content: 'Message audio reçu - Transcription: "Pouvez-vous analyser les tendances économiques de Casablanca?"',
          timestamp: new Date(),
          audioUrl
        };

        setMessages(prev => [...prev, userMessage]);
        simulateAIResponse('analyse économique Casablanca');
      };

      mediaRecorder.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Erreur accès microphone:', error);
      alert('Impossible d\'accéder au microphone. Veuillez vérifier les permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current && isRecording) {
      mediaRecorder.current.stop();
      setIsRecording(false);
      
      // Arrêter toutes les pistes audio
      mediaRecorder.current.stream.getTracks().forEach(track => track.stop());
    }
  };

  const handleMicToggle = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedFiles(files);
    
    if (files.length > 0) {
      setInput(`Document "${files[0].name}" prêt pour analyse`);
    }
  };

  const handlePlayAudio = (messageId: string, audioUrl: string) => {
    if (isPlaying === messageId) {
      setIsPlaying(null);
    } else {
      setIsPlaying(messageId);
      const audio = new Audio(audioUrl);
      audio.play();
      audio.onended = () => setIsPlaying(null);
    }
  };

  return (
    <div className="p-6 space-y-6 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center">
            <Bot className="w-8 h-8 mr-3 text-cyan-400" />
            Assistant IA - Données Maroc
          </h1>
          <p className="text-slate-400 mt-2">Expert en données socio-économiques marocaines 2020-2024</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg border border-green-500/30">
          <Sparkles className="w-5 h-5 text-green-400" />
          <span className="text-green-400 font-medium">Données Officielles</span>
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
                          className="w-full text-left justify-start text-slate-300 hover:text-white hover:bg-slate-800/50 h-auto p-2 text-xs"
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
              
              {uploadedFiles.length > 0 && (
                <div className="mt-3 p-2 bg-slate-800/50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <FileText className="w-4 h-4 text-blue-400" />
                    <div className="flex-1">
                      <p className="text-xs text-white">{uploadedFiles[0].name}</p>
                      <p className="text-xs text-slate-400">{(uploadedFiles[0].size / 1024).toFixed(1)} KB</p>
                    </div>
                  </div>
                </div>
              )}
              
              <input
                ref={fileInputRef}
                type="file"
                hidden
                accept=".pdf,.doc,.docx,.txt,.csv,.xlsx"
                onChange={handleFileChange}
              />
            </CardContent>
          </Card>
        </div>

        {/* Chat Interface */}
        <div className="lg:col-span-3 flex flex-col">
          <Card className="gradient-card border-slate-700/50 flex-1 flex flex-col">
            <CardHeader className="border-b border-slate-700/50">
              <CardTitle className="text-white flex items-center">
                <MessageSquare className="w-5 h-5 mr-2 text-cyan-400" />
                Conversation - Assistant Données Maroc
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0">
              <ScrollArea className="flex-1 p-6">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`flex max-w-[85%] ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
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
                          <div className="whitespace-pre-wrap">{message.content}</div>
                          
                          {message.attachment && (
                            <div className="mt-2 p-2 bg-black/20 rounded-lg border border-white/20">
                              <div className="flex items-center space-x-2">
                                <FileText className="w-4 h-4" />
                                <div className="flex-1">
                                  <p className="text-sm font-medium">{message.attachment.name}</p>
                                  <p className="text-xs opacity-70">{(message.attachment.size / 1024).toFixed(1)} KB</p>
                                </div>
                              </div>
                            </div>
                          )}
                          
                          {message.audioUrl && (
                            <div className="mt-2 flex items-center space-x-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-white hover:bg-white/20"
                                onClick={() => handlePlayAudio(message.id, message.audioUrl!)}
                              >
                                {isPlaying === message.id ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                              </Button>
                              <span className="text-xs opacity-70">Audio message</span>
                            </div>
                          )}
                          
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
                  
                  {messages.length > 0 && messages[messages.length - 1].suggestions && !isTyping && (
                    <div className="flex justify-start">
                      <div className="max-w-[85%] ml-11">
                        <div className="flex flex-wrap gap-2">
                          {messages[messages.length - 1].suggestions?.map((suggestion, index) => (
                            <Badge
                              key={index}
                              variant="outline"
                              className="cursor-pointer hover:bg-cyan-500/20 hover:border-cyan-500 border-slate-600 text-slate-300 text-xs"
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
                {isRecording && (
                  <div className="mb-3 p-2 bg-red-500/20 border border-red-500/30 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                      <span className="text-red-400 text-sm">Enregistrement en cours...</span>
                    </div>
                  </div>
                )}
                
                <div className="flex space-x-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Posez votre question sur les données socio-économiques du Maroc..."
                    className="flex-1 bg-slate-800 border-slate-700 text-white placeholder-slate-400"
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    disabled={isRecording}
                  />
                  <Button
                    onClick={handleSend}
                    disabled={(!input.trim() && uploadedFiles.length === 0) || isTyping}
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
