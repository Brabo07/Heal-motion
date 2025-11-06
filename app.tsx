import { useState } from 'react';
import { motion, AnimatePresence } from "motion/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Button } from "./components/ui/button";
import { Avatar, AvatarFallback } from "./components/ui/avatar";
import { Card } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { LoginForm } from "./components/LoginForm";
import { BodyPartSelector } from "./components/BodyPartSelector";
import { MilestoneCard } from "./components/MilestoneCard";
import { ExerciseCard } from "./components/ExerciseCard";
import { PainExerciseCard } from "./components/PainExerciseCard";
import { ExerciseLogItem } from "./components/ExerciseLogItem";
import { ConsultationCard } from "./components/ConsultationCard";
import { 
  Heart, 
  Armchair,
  User2,
  TrendingUp,
  Home,
  BookOpen,
  BarChart3,
  Video,
  Bell,
  Settings,
  Crown,
  Calendar,
  Target,
  Award,
  Activity,
  Zap
} from "lucide-react";

type UserType = 'parent' | 'adult' | null;

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<UserType>(null);
  const [selectedBodyPart, setSelectedBodyPart] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("home");

  const handleLogin = (type: 'parent' | 'adult') => {
    setIsLoggedIn(true);
    setUserType(type);
  };

  const handleBodyPartSelect = (bodyPart: string) => {
    setSelectedBodyPart(bodyPart);
  };

  // If not logged in, show login form
  if (!isLoggedIn) {
    return <LoginForm onLogin={handleLogin} />;
  }

  // If adult user hasn't selected body part yet
  if (userType === 'adult' && !selectedBodyPart) {
    return <BodyPartSelector onSelectBodyPart={handleBodyPartSelect} />;
  }

  // Parent flow data
  const milestones = [
    { 
      title: "Sitting Balance", 
      progress: 65, 
      icon: Armchair, 
      iconColor: "bg-blue-500",
      description: "Working on independent sitting with minimal support",
      achieved: false
    },
    { 
      title: "Standing Support", 
      progress: 42, 
      icon: User2, 
      iconColor: "bg-green-500",
      description: "Building strength for supported standing",
      achieved: false
    },
    { 
      title: "Walking Prep", 
      progress: 28, 
      icon: TrendingUp, 
      iconColor: "bg-purple-500",
      description: "Developing leg strength and coordination",
      achieved: false
    },
    { 
      title: "Head Control", 
      progress: 85, 
      icon: Award, 
      iconColor: "bg-orange-500",
      description: "Excellent progress with head control",
      achieved: true
    },
  ];

  const cpExercises = [
    {
      title: "Supported Sitting Practice",
      duration: "10-15 min",
      goal: "Sitting",
      description: "Gentle exercises to build core strength and balance for independent sitting",
      imageUrl: "https://images.unsplash.com/photo-1685362158423-abf004b858d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZCUyMHRoZXJhcHklMjBleGVyY2lzZXxlbnwxfHx8fDE3NjIxMTQzNzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Sitting",
      completed: true
    },
    {
      title: "Standing with Support",
      duration: "8-12 min",
      goal: "Standing",
      description: "Assisted standing exercises to strengthen legs and improve balance",
      imageUrl: "https://images.unsplash.com/photo-1709880754445-8ffbd7e6ab3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWRpYXRyaWMlMjBwaHlzaW90aGVyYXB5fGVufDF8fHx8MTc2MjExNDM3OXww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Standing",
      completed: false
    },
    {
      title: "Leg Stretching Routine",
      duration: "5-10 min",
      goal: "Flexibility",
      description: "Gentle stretches to maintain flexibility and prevent muscle tightness",
      imageUrl: "https://images.unsplash.com/photo-1649008726820-d90aeb70c32e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwc3RyZXRjaGluZyUyMGV4ZXJjaXNlfGVufDF8fHx8MTc2MjExNDM3OXww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Flexibility",
      completed: false
    },
    {
      title: "Weight Shifting Practice",
      duration: "10 min",
      goal: "Walking",
      description: "Exercises to help with weight transfer and walking preparation",
      imageUrl: "https://images.unsplash.com/photo-1758748101944-e06cb5fca43b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RoZXIlMjBjaGlsZCUyMGNhcmV8ZW58MXx8fHwxNzYyMDc3NzQ3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Walking",
      completed: false
    }
  ];

  // Pain management exercises by body part
  const painExercises: Record<string, any[]> = {
    'Neck': [
      {
        title: "Neck Rotation Stretch",
        duration: "5-8 min",
        difficulty: "Easy",
        description: "Gentle rotation exercises to improve neck mobility and reduce stiffness",
        imageUrl: "https://images.unsplash.com/photo-1651135493083-1a5be445d867?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZWNrJTIwcGFpbiUyMHN0cmV0Y2hpbmd8ZW58MXx8fHwxNzYyMTE0OTYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
        benefits: "Flexibility"
      },
      {
        title: "Chin Tucks",
        duration: "3-5 min",
        difficulty: "Easy",
        description: "Strengthen neck muscles and improve posture with gentle chin tuck exercises",
        imageUrl: "https://images.unsplash.com/photo-1545463913-5083aa7359a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaHlzaWNhbCUyMHRoZXJhcHklMjByZWhhYmlsaXRhdGlvbnxlbnwxfHx8fDE3NjIwMjYyODJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
        benefits: "Strength"
      },
      {
        title: "Shoulder Shrugs",
        duration: "4-6 min",
        difficulty: "Easy",
        description: "Release tension in neck and shoulder area with controlled shrugging movements",
        imageUrl: "https://images.unsplash.com/photo-1701824429213-97fa38e76467?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwc3RyZXRjaGluZyUyMGZsZXhpYmlsaXR5fGVufDF8fHx8MTc2MjExNDk2MXww&ixlib=rb-4.1.0&q=80&w=1080",
        benefits: "Relief"
      }
    ],
    'Shoulders': [
      {
        title: "Arm Circles",
        duration: "5-7 min",
        difficulty: "Easy",
        description: "Improve shoulder mobility with gentle circular arm movements",
        imageUrl: "https://images.unsplash.com/photo-1701824429213-97fa38e76467?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwc3RyZXRjaGluZyUyMGZsZXhpYmlsaXR5fGVufDF8fHx8MTc2MjExNDk2MXww&ixlib=rb-4.1.0&q=80&w=1080",
        benefits: "Mobility"
      },
      {
        title: "Doorway Stretch",
        duration: "6-8 min",
        difficulty: "Easy",
        description: "Open up chest and shoulders with this effective doorway stretching technique",
        imageUrl: "https://images.unsplash.com/photo-1545463913-5083aa7359a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaHlzaWNhbCUyMHRoZXJhcHklMjByZWhhYmlsaXRhdGlvbnxlbnwxfHx8fDE3NjIwMjYyODJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
        benefits: "Flexibility"
      }
    ],
    'Upper Back': [
      {
        title: "Cat-Cow Stretch",
        duration: "5-8 min",
        difficulty: "Easy",
        description: "Relieve upper back tension with flowing cat-cow movements",
        imageUrl: "https://images.unsplash.com/photo-1701824429213-97fa38e76467?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwc3RyZXRjaGluZyUyMGZsZXhpYmlsaXR5fGVufDF8fHx8MTc2MjExNDk2MXww&ixlib=rb-4.1.0&q=80&w=1080",
        benefits: "Flexibility"
      },
      {
        title: "Thoracic Rotation",
        duration: "6-10 min",
        difficulty: "Medium",
        description: "Improve upper back mobility with gentle rotational exercises",
        imageUrl: "https://images.unsplash.com/photo-1540699207720-fc7868d37796?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWNrJTIwcGFpbiUyMGV4ZXJjaXNlfGVufDF8fHx8MTc2MjExNDk2MHww&ixlib=rb-4.1.0&q=80&w=1080",
        benefits: "Mobility"
      }
    ],
    'Lower Back': [
      {
        title: "Pelvic Tilts",
        duration: "5-8 min",
        difficulty: "Easy",
        description: "Strengthen core and relieve lower back pain with pelvic tilt exercises",
        imageUrl: "https://images.unsplash.com/photo-1540699207720-fc7868d37796?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWNrJTIwcGFpbiUyMGV4ZXJjaXNlfGVufDF8fHx8MTc2MjExNDk2MHww&ixlib=rb-4.1.0&q=80&w=1080",
        benefits: "Strength"
      },
      {
        title: "Child's Pose",
        duration: "4-6 min",
        difficulty: "Easy",
        description: "Gentle stretch to release lower back tension and improve flexibility",
        imageUrl: "https://images.unsplash.com/photo-1701824429213-97fa38e76467?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwc3RyZXRjaGluZyUyMGZsZXhpYmlsaXR5fGVufDF8fHx8MTc2MjExNDk2MXww&ixlib=rb-4.1.0&q=80&w=1080",
        benefits: "Relief"
      },
      {
        title: "Bridge Exercise",
        duration: "6-10 min",
        difficulty: "Medium",
        description: "Strengthen glutes and lower back muscles to reduce pain",
        imageUrl: "https://images.unsplash.com/photo-1545463913-5083aa7359a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaHlzaWNhbCUyMHRoZXJhcHklMjByZWhhYmlsaXRhdGlvbnxlbnwxfHx8fDE3NjIwMjYyODJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
        benefits: "Strength"
      }
    ],
    'Hips': [
      {
        title: "Hip Flexor Stretch",
        duration: "5-8 min",
        difficulty: "Easy",
        description: "Release tight hip flexors with this essential stretching routine",
        imageUrl: "https://images.unsplash.com/photo-1701824429213-97fa38e76467?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwc3RyZXRjaGluZyUyMGZsZXhpYmlsaXR5fGVufDF8fHx8MTc2MjExNDk2MXww&ixlib=rb-4.1.0&q=80&w=1080",
        benefits: "Flexibility"
      },
      {
        title: "Clamshell Exercise",
        duration: "6-10 min",
        difficulty: "Medium",
        description: "Strengthen hip abductors and improve hip stability",
        imageUrl: "https://images.unsplash.com/photo-1545463913-5083aa7359a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaHlzaWNhbCUyMHRoZXJhcHklMjByZWhhYmlsaXRhdGlvbnxlbnwxfHx8fDE3NjIwMjYyODJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
        benefits: "Strength"
      }
    ],
    'Knees': [
      {
        title: "Quad Stretch",
        duration: "5-7 min",
        difficulty: "Easy",
        description: "Improve knee flexibility by stretching quadriceps muscles",
        imageUrl: "https://images.unsplash.com/photo-1701824429213-97fa38e76467?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwc3RyZXRjaGluZyUyMGZsZXhpYmlsaXR5fGVufDF8fHx8MTc2MjExNDk2MXww&ixlib=rb-4.1.0&q=80&w=1080",
        benefits: "Flexibility"
      },
      {
        title: "Straight Leg Raises",
        duration: "6-10 min",
        difficulty: "Medium",
        description: "Strengthen muscles around the knee to reduce pain and improve stability",
        imageUrl: "https://images.unsplash.com/photo-1545463913-5083aa7359a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaHlzaWNhbCUyMHRoZXJhcHklMjByZWhhYmlsaXRhdGlvbnxlbnwxfHx8fDE3NjIwMjYyODJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
        benefits: "Strength"
      }
    ]
  };

  const cpExerciseLog = [
    {
      exerciseName: "Supported Sitting Practice",
      date: "Today, 9:30 AM",
      duration: "12 min",
      notes: "Great progress! Emma sat with less support today.",
      completed: true
    },
    {
      exerciseName: "Leg Stretching Routine",
      date: "Today, 10:00 AM",
      duration: "8 min",
      notes: "Completed both legs. Emma was relaxed and cooperative.",
      completed: true
    }
  ];

  const painExerciseLog = [
    {
      exerciseName: "Pelvic Tilts",
      date: "Today, 8:00 AM",
      duration: "8 min",
      notes: "Felt good, less pain than yesterday",
      completed: true
    },
    {
      exerciseName: "Child's Pose",
      date: "Today, 8:30 AM",
      duration: "5 min",
      notes: "Very relaxing, helped with morning stiffness",
      completed: true
    }
  ];

  const physiotherapists = [
    {
      name: "Dr. Sarah Mitchell",
      specialty: userType === 'parent' ? "Pediatric Physiotherapist, CP Specialist" : "Pain Management & Rehabilitation Specialist",
      rating: 4.9,
      experience: "12 years exp.",
      availability: "Next available: Tomorrow 2:00 PM"
    },
    {
      name: "Dr. James Wilson",
      specialty: userType === 'parent' ? "Pediatric Rehabilitation Specialist" : "Musculoskeletal Physiotherapist",
      rating: 4.8,
      experience: "15 years exp.",
      availability: "Next available: Nov 5, 10:00 AM"
    },
    {
      name: "Dr. Emily Chen",
      specialty: userType === 'parent' ? "Developmental Physiotherapist" : "Sports Medicine & Pain Relief Specialist",
      rating: 5.0,
      experience: "10 years exp.",
      availability: "Next available: Nov 4, 4:00 PM"
    }
  ];

  // Render parent flow
  if (userType === 'parent') {
    return (
      <motion.div 
        className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.header 
          className="bg-white/95 backdrop-blur-md border-b sticky top-0 z-10 shadow-lg"
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div 
                className="p-2.5 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-md"
                whileHover={{ scale: 1.05, rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Heart className="w-6 h-6 text-white" />
                </motion.div>
              </motion.div>
              <div>
                <h1 className="text-lg bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Heal Motion
                </h1>
                <p className="text-xs text-gray-600">Supporting your child's journey</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button variant="ghost" size="icon" className="hover:bg-blue-50 transition-colors">
                  <Bell className="w-5 h-5" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button variant="ghost" size="icon" className="hover:bg-blue-50 transition-colors">
                  <Settings className="w-5 h-5" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }}>
                <Avatar className="ring-2 ring-blue-200">
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white">SM</AvatarFallback>
                </Avatar>
              </motion.div>
            </div>
          </div>
        </motion.header>

        <main className="max-w-7xl mx-auto px-4 py-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-8 bg-white shadow-md p-1.5 rounded-xl">
              <TabsTrigger value="home" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white rounded-lg transition-all">
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Home</span>
              </TabsTrigger>
              <TabsTrigger value="exercises" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white rounded-lg transition-all">
                <BookOpen className="w-4 h-4" />
                <span className="hidden sm:inline">Exercises</span>
              </TabsTrigger>
              <TabsTrigger value="progress" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white rounded-lg transition-all">
                <BarChart3 className="w-4 h-4" />
                <span className="hidden sm:inline">Progress</span>
              </TabsTrigger>
              <TabsTrigger value="consult" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white rounded-lg transition-all">
                <Video className="w-4 h-4" />
                <span className="hidden sm:inline">Consult</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="home" className="space-y-6">
              <motion.div 
                className="bg-gradient-to-r from-blue-500 via-blue-400 to-cyan-500 text-white p-8 rounded-2xl shadow-xl relative overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"
                  animate={{
                    x: ['-100%', '100%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
                <div className="relative z-10">
                  <h2 className="mb-3">Welcome back, Sarah! 👋</h2>
                  <p className="opacity-95 text-base">You're doing an amazing job supporting Emma's development</p>
                </div>
              </motion.div>

              <motion.div 
                className="grid grid-cols-1 md:grid-cols-3 gap-5"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: { staggerChildren: 0.1 }
                  }
                }}
              >
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 }
                  }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="p-5 bg-white hover:shadow-lg transition-all duration-300 border-0">
                    <div className="flex items-center gap-3">
                      <motion.div 
                        className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <Calendar className="w-6 h-6 text-white" />
                      </motion.div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">This Week</p>
                        <p className="text-2xl font-semibold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">12 exercises</p>
                      </div>
                  </div>
                </Card>
              </motion.div>
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 }
                  }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="p-5 bg-white hover:shadow-lg transition-all duration-300 border-0">
                    <div className="flex items-center gap-3">
                      <motion.div 
                        className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-md"
                        whileHover={{ scale: 1.1, rotate: -5 }}
                      >
                        <Target className="w-6 h-6 text-white" />
                      </motion.div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Streak</p>
                        <p className="text-2xl font-semibold bg-gradient-to-r from-green-600 to-emerald-700 bg-clip-text text-transparent">7 days 🔥</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 }
                  }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="p-5 bg-white hover:shadow-lg transition-all duration-300 border-0">
                    <div className="flex items-center gap-3">
                      <motion.div 
                        className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-md"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <Award className="w-6 h-6 text-white" />
                      </motion.div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Milestones</p>
                        <p className="text-2xl font-semibold bg-gradient-to-r from-purple-600 to-purple-700 bg-clip-text text-transparent">1 achieved!</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <h3 className="mb-5 flex items-center gap-2">
                  <motion.span 
                    className="h-1 w-1 bg-blue-600 rounded-full"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  Developmental Milestones
                </h3>
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 gap-5"
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: { opacity: 0 },
                    show: {
                      opacity: 1,
                      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
                    }
                  }}
                >
                  {milestones.map((milestone, index) => (
                    <MilestoneCard key={index} {...milestone} />
                  ))}
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <div className="flex items-center justify-between mb-5">
                  <h3 className="flex items-center gap-2">
                    <motion.span 
                      className="h-1 w-1 bg-blue-600 rounded-full"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    Recent Activity
                  </h3>
                  <motion.div whileHover={{ scale: 1.05 }}>
                    <Button variant="link" className="text-blue-600 hover:text-blue-700">View All →</Button>
                  </motion.div>
                </div>
                <motion.div 
                  className="space-y-4"
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: { opacity: 0 },
                    show: {
                      opacity: 1,
                      transition: { staggerChildren: 0.1 }
                    }
                  }}
                >
                  {cpExerciseLog.map((log, index) => (
                    <ExerciseLogItem key={index} {...log} />
                  ))}
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="p-8 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 border-0 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
                  <motion.div
                    className="absolute top-0 right-0 w-32 h-32 bg-amber-200/30 rounded-full blur-2xl"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <div className="flex items-start gap-5 relative z-10">
                    <motion.div 
                      className="p-4 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl shadow-lg"
                      whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Crown className="w-8 h-8 text-white" />
                      </motion.div>
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="mb-3 flex items-center gap-2">
                        <span>Upgrade to Premium</span>
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.3, type: "spring" }}
                        >
                          <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0">Popular</Badge>
                        </motion.div>
                      </h3>
                      <p className="text-gray-700 mb-5 leading-relaxed">
                        Get unlimited video consultations with certified pediatric physiotherapists and personalized exercise plans
                      </p>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 shadow-md hover:shadow-lg transition-all duration-300">
                          Upgrade Now - $29.99/month
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="exercises" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div>
                <h2 className="mb-3 flex items-center gap-2">
                  <span className="h-1 w-1 bg-blue-600 rounded-full"></span>
                  Exercise Library
                </h2>
                <p className="text-gray-600 text-base">Browse exercises designed for children with cerebral palsy</p>
              </div>

              <div className="flex flex-wrap gap-3">
                {['All', 'Sitting', 'Standing', 'Walking', 'Flexibility'].map((category) => (
                  <Button 
                    key={category} 
                    variant={category === 'All' ? 'default' : 'outline'}
                    size="sm"
                    className={category === 'All' ? 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 shadow-sm' : 'hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 transition-all'}
                  >
                    {category}
                  </Button>
                ))}
              </div>

              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: { staggerChildren: 0.1 }
                  }
                }}
              >
                {cpExercises.map((exercise, index) => (
                  <ExerciseCard key={index} {...exercise} />
                ))}
              </motion.div>
            </TabsContent>

            <TabsContent value="progress" className="space-y-6">
              <div>
                <h2 className="mb-2">Progress Tracking</h2>
                <p className="text-gray-600">Monitor Emma's developmental journey</p>
              </div>

              <div>
                <h3 className="mb-4">All Milestones</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {milestones.map((milestone, index) => (
                    <MilestoneCard key={index} {...milestone} />
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="consult" className="space-y-6">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-6 rounded-xl">
                <div className="flex items-start gap-4">
                  <Crown className="w-8 h-8 flex-shrink-0 mt-1" />
                  <div>
                    <Badge className="bg-amber-500 text-white mb-3">Premium Feature</Badge>
                    <h2 className="mb-2">Expert Physiotherapist Consultations</h2>
                    <p className="opacity-90 mb-4">
                      Connect with certified pediatric physiotherapists who specialize in cerebral palsy
                    </p>
                    <Button className="bg-white text-blue-600 hover:bg-gray-100">
                      Unlock Premium Access
                    </Button>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-4">Available Physiotherapists</h3>
                <div className="space-y-4 opacity-60 pointer-events-none">
                  {physiotherapists.map((therapist, index) => (
                    <ConsultationCard key={index} {...therapist} />
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </motion.div>
    );
  }

  // Render adult pain management flow
  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.header 
        className="bg-white/95 backdrop-blur-md border-b sticky top-0 z-10 shadow-lg"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div 
              className="p-2.5 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-md"
              whileHover={{ scale: 1.05, rotate: [0, -5, 5, 0] }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                animate={{ 
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Activity className="w-6 h-6 text-white" />
              </motion.div>
            </motion.div>
            <div>
              <h1 className="text-lg bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Heal Motion
              </h1>
              <p className="text-xs text-gray-600">{selectedBodyPart} exercises</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setSelectedBodyPart(null)}
                className="hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                Change Area
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button variant="ghost" size="icon" className="hover:bg-blue-50 transition-colors">
                <Bell className="w-5 h-5" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button variant="ghost" size="icon" className="hover:bg-blue-50 transition-colors">
                <Settings className="w-5 h-5" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Avatar className="ring-2 ring-blue-200">
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white">JD</AvatarFallback>
              </Avatar>
            </motion.div>
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-8">
            <TabsTrigger value="home" className="flex items-center gap-2">
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </TabsTrigger>
            <TabsTrigger value="exercises" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Exercises</span>
            </TabsTrigger>
            <TabsTrigger value="progress" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Progress</span>
            </TabsTrigger>
            <TabsTrigger value="consult" className="flex items-center gap-2">
              <Video className="w-4 h-4" />
              <span className="hidden sm:inline">Consult</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="home" className="space-y-6">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-xl">
              <h2 className="mb-2">Welcome back, John! 👋</h2>
              <p className="opacity-90">Continue your {selectedBodyPart} pain relief journey</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="p-4 bg-white">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">This Week</p>
                    <p className="text-xl">8 sessions</p>
                  </div>
                </div>
              </Card>
              <Card className="p-4 bg-white">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <Zap className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Pain Level</p>
                    <p className="text-xl">Improving ↓</p>
                  </div>
                </div>
              </Card>
              <Card className="p-4 bg-white">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <Target className="w-5 h-5 text-purple-600" />
                    </div>
                  <div>
                    <p className="text-sm text-gray-600">Streak</p>
                    <p className="text-xl">5 days 🔥</p>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="p-6 bg-blue-50 border-blue-200">
              <h3 className="mb-3">Today's Focus: {selectedBodyPart}</h3>
              <p className="text-gray-700 mb-4">
                Complete 2-3 exercises from your personalized {selectedBodyPart.toLowerCase()} routine today
              </p>
              <Button>Start Today's Session</Button>
            </Card>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h3>Recent Activity</h3>
                <Button variant="link">View All</Button>
              </div>
              <div className="space-y-3">
                {painExerciseLog.map((log, index) => (
                  <ExerciseLogItem key={index} {...log} />
                ))}
              </div>
            </div>

            <Card className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-amber-500 rounded-lg">
                  <Crown className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-2">Upgrade to Premium</h3>
                  <p className="text-gray-600 mb-4">
                    Get personalized pain management plans and one-on-one consultations with expert physiotherapists
                  </p>
                  <Button className="bg-amber-500 hover:bg-amber-600">
                    Upgrade Now - $24.99/month
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="exercises" className="space-y-6">
            <div>
              <h2 className="mb-2">{selectedBodyPart} Exercises</h2>
              <p className="text-gray-600">Targeted exercises for {selectedBodyPart.toLowerCase()} pain relief</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(painExercises[selectedBodyPart!] || []).map((exercise, index) => (
                <PainExerciseCard key={index} {...exercise} />
              ))}
            </div>

            <Card className="p-6 bg-purple-50 border-purple-200">
              <h3 className="mb-3">💡 Exercise Guidelines</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Start slowly and gradually increase intensity</li>
                <li>• Stop if you experience sharp or severe pain</li>
                <li>• Breathe deeply and maintain proper form</li>
                <li>• Consistency is more important than intensity</li>
                <li>• Consider warming up before and cooling down after</li>
              </ul>
            </Card>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <div>
              <h2 className="mb-2">Your Progress</h2>
              <p className="text-gray-600">Track your pain management journey</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="p-6 text-center">
                <div className="text-3xl mb-2">24</div>
                <p className="text-gray-600">Total Sessions</p>
                <p className="text-sm text-gray-500 mt-1">This month</p>
              </Card>
              <Card className="p-6 text-center">
                <div className="text-3xl mb-2">5</div>
                <p className="text-gray-600">Day Streak</p>
                <p className="text-sm text-green-600 mt-1">Keep it up! 🎉</p>
              </Card>
              <Card className="p-6 text-center">
                <div className="text-3xl mb-2">2.8</div>
                <p className="text-gray-600">Avg. Hours/Week</p>
                <p className="text-sm text-gray-500 mt-1">Exercise time</p>
              </Card>
            </div>

            <div>
              <h3 className="mb-4">Exercise History</h3>
              <div className="space-y-3">
                {painExerciseLog.map((log, index) => (
                  <ExerciseLogItem key={index} {...log} />
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="consult" className="space-y-6">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-xl">
              <div className="flex items-start gap-4">
                <Crown className="w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <Badge className="bg-amber-500 text-white mb-3">Premium Feature</Badge>
                  <h2 className="mb-2">Expert Physiotherapist Consultations</h2>
                  <p className="opacity-90 mb-4">
                    Get personalized guidance from certified physiotherapists specializing in pain management
                  </p>
                  <Button className="bg-white text-blue-600 hover:bg-gray-100">
                    Unlock Premium Access
                  </Button>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4">Available Physiotherapists</h3>
              <div className="space-y-4 opacity-60 pointer-events-none">
                {physiotherapists.map((therapist, index) => (
                  <ConsultationCard key={index} {...therapist} />
                ))}
              </div>
              <div className="mt-6 text-center">
                <Card className="p-8 inline-block">
                  <Crown className="w-12 h-12 text-amber-500 mx-auto mb-4" />
                  <h3 className="mb-2">Upgrade to access consultations</h3>
                  <p className="text-gray-600 mb-4">
                    Get expert guidance from certified therapists
                  </p>
                  <Button className="bg-amber-500 hover:bg-amber-600">
                    Start Premium Trial - 7 Days Free
                  </Button>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </motion.div>
  );
}
