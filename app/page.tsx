"use client";

import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AuthPage from "./components/AuthPage";
import DiscoveryFlow from "./components/DiscoveryFlow";
import ProcessingScreen from "./components/ProcessingScreen";
import ResultScreen from "./components/ResultScreen";
import Dashboard from "./components/Dashboard";

export default function Home() {
  const [currentView, setCurrentView] = useState<
    "hero" | "auth" | "discovery" | "processing" | "result" | "dashboard"
  >("hero");
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [scentProfile, setScentProfile] = useState<any>(null);

  // Check if user is already logged in
  useEffect(() => {
    const storedUser = localStorage.getItem("pulse_user");
    const storedProfile = localStorage.getItem("pulse_scent_profile");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);

      if (storedProfile) {
        setScentProfile(JSON.parse(storedProfile));
        setCurrentView("dashboard");
      } else {
        setCurrentView("hero");
      }
    }
  }, []);

  const handleAuth = (userData: any) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem("pulse_user", JSON.stringify(userData));
    setCurrentView("discovery");
  };

  const handleStartDiscovery = () => {
    if (isAuthenticated) {
      setCurrentView("discovery");
    } else {
      setCurrentView("auth");
    }
  };

  const handleDiscoveryComplete = (answers: any) => {
    setCurrentView("processing");

    // Simulate processing time
    setTimeout(() => {
      const profile = generateScentProfile(answers);
      setScentProfile(profile);
      localStorage.setItem("pulse_scent_profile", JSON.stringify(profile));
      setCurrentView("result");
    }, 3000);
  };

  const handleRetakeQuiz = () => {
    setCurrentView("discovery");
    setScentProfile(null);
    localStorage.removeItem("pulse_scent_profile");
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setScentProfile(null);
    localStorage.removeItem("pulse_user");
    localStorage.removeItem("pulse_scent_profile");
    setCurrentView("hero");
  };

  const handleViewDashboard = () => {
    setCurrentView("dashboard");
  };

  return (
    <main className="min-h-screen bg-black">
      <Header
        isAuthenticated={isAuthenticated}
        user={user}
        onLogout={handleLogout}
        onViewDashboard={handleViewDashboard}
        currentView={currentView}
      />

      {currentView === "hero" && <Hero onStart={handleStartDiscovery} />}

      {currentView === "auth" && (
        <AuthPage
          mode={authMode}
          onToggleMode={() =>
            setAuthMode(authMode === "login" ? "signup" : "login")
          }
          onAuth={handleAuth}
        />
      )}

      {currentView === "discovery" && (
        <DiscoveryFlow onComplete={handleDiscoveryComplete} />
      )}

      {currentView === "processing" && <ProcessingScreen />}

      {currentView === "result" && scentProfile && (
        <ResultScreen
          profile={scentProfile}
          onViewDashboard={handleViewDashboard}
        />
      )}

      {currentView === "dashboard" && scentProfile && (
        <Dashboard
          user={user}
          profile={scentProfile}
          onRetakeQuiz={handleRetakeQuiz}
        />
      )}
    </main>
  );
}

// Scent profile generation logic
function generateScentProfile(answers: any) {
  const { mood, timeOfDay, environment, personality, memories } = answers;

  // Scoring system for scent families
  const scores = {
    fresh: 0,
    woody: 0,
    spicy: 0,
    floral: 0,
    citrus: 0,
    oriental: 0,
  };

  // Mood scoring
  if (mood === "calm") {
    scores.floral += 30;
    scores.woody += 20;
  } else if (mood === "bold") {
    scores.spicy += 30;
    scores.oriental += 20;
  } else if (mood === "sensual") {
    scores.oriental += 30;
    scores.woody += 20;
  } else if (mood === "fresh") {
    scores.fresh += 30;
    scores.citrus += 20;
  }

  // Time of day
  if (timeOfDay === "morning") {
    scores.citrus += 20;
    scores.fresh += 15;
  } else if (timeOfDay === "afternoon") {
    scores.floral += 15;
    scores.fresh += 10;
  } else if (timeOfDay === "evening") {
    scores.woody += 20;
    scores.oriental += 15;
  } else if (timeOfDay === "night") {
    scores.oriental += 25;
    scores.spicy += 15;
  }

  // Environment
  if (environment === "ocean") {
    scores.fresh += 25;
    scores.citrus += 15;
  } else if (environment === "forest") {
    scores.woody += 30;
    scores.fresh += 10;
  } else if (environment === "cafe") {
    scores.spicy += 20;
    scores.woody += 15;
  } else if (environment === "city") {
    scores.oriental += 20;
    scores.spicy += 15;
  }

  // Personality (0-100 scale, 50 is neutral)
  const introvertScore = personality.introvert;
  if (introvertScore < 30) {
    // Very extroverted
    scores.citrus += 15;
    scores.spicy += 15;
  } else if (introvertScore > 70) {
    // Very introverted
    scores.floral += 15;
    scores.woody += 15;
  }

  // Memories
  Object.entries(memories).forEach(([key, value]) => {
    if (value) {
      if (key === "rain") {
        scores.fresh += 10;
        scores.woody += 5;
      } else if (key === "coffee") {
        scores.spicy += 10;
        scores.woody += 5;
      } else if (key === "books") {
        scores.woody += 10;
        scores.oriental += 5;
      } else if (key === "flowers") {
        scores.floral += 10;
        scores.fresh += 5;
      } else if (key === "leather") {
        scores.woody += 10;
        scores.spicy += 5;
      }
    }
  });

  // Normalize scores
  const total = Object.values(scores).reduce((a, b) => a + b, 0);
  const percentages = Object.entries(scores).reduce((acc, [key, value]) => {
    acc[key] = Math.round((value / total) * 100);
    return acc;
  }, {} as any);

  // Determine dominant scent family
  const dominantFamily = Object.entries(percentages).reduce((a, b) =>
    b[1] > a[1] ? b : a,
  )[0];

  // Generate archetype based on dominant families
  const archetype = generateArchetype(percentages, dominantFamily);

  return {
    archetype,
    percentages,
    dominantFamily,
    notes: generateNotes(percentages),
    description: generateDescription(archetype),
    tagline: generateTagline(archetype),
    precision: 98,
    projection: "Adaptive",
  };
}

function generateArchetype(percentages: any, dominant: string) {
  const secondaryFamilies = Object.entries(percentages)
    .filter(([key]) => key !== dominant)
    .sort(([, a]: any, [, b]: any) => b - a)
    .slice(0, 2)
    .map(([key]) => key);

  const archetypes: any = {
    "fresh-citrus": "Ocean Breeze",
    "fresh-floral": "Morning Dew",
    "fresh-woody": "Rain Forest",
    "woody-oriental": "Midnight Oak",
    "woody-spicy": "Velvet Woods",
    "spicy-oriental": "Solar Flare",
    "oriental-woody": "Silk Roads",
    "floral-fresh": "Garden of Eden",
    "floral-woody": "White Jasmine",
    "citrus-fresh": "Mediterranean Sun",
    "citrus-spicy": "Citrus Noir",
    "oriental-floral": "Royal Amber",
  };

  const key = `${dominant}-${secondaryFamilies[0]}`;
  return archetypes[key] || "The Solar Strategist";
}

function generateNotes(percentages: any) {
  const noteMap: any = {
    fresh: ["Sea Salt", "Green Tea", "Cucumber", "Mint"],
    woody: ["Sandalwood", "Cedar", "Vetiver", "Oakmoss"],
    spicy: ["Black Pepper", "Cardamom", "Cinnamon", "Ginger"],
    floral: ["Rose", "Jasmine", "Neroli", "Iris"],
    citrus: ["Bergamot", "Lemon", "Grapefruit", "Orange"],
    oriental: ["Amber", "Vanilla", "Musk", "Incense"],
  };

  const top3 = Object.entries(percentages)
    .sort(([, a]: any, [, b]: any) => b - a)
    .slice(0, 3)
    .map(([key]) => key);

  return {
    top: noteMap[top3[0]].slice(0, 2),
    heart: noteMap[top3[1]].slice(0, 2),
    base: noteMap[top3[2]].slice(0, 2),
  };
}

function generateDescription(archetype: string) {
  const descriptions: any = {
    "Ocean Breeze":
      "A crisp, invigorating essence that captures the freedom of coastal winds and sun-drenched waves.",
    "Morning Dew":
      "Delicate and refreshing, like the first light touching dew-kissed petals.",
    "Rain Forest":
      "Deep and mysterious, echoing the ancient wisdom of verdant canopies.",
    "Midnight Oak":
      "Rich and contemplative, perfect for those who find power in silence.",
    "Velvet Woods":
      "Sophisticated and warm, combining earthy depth with refined elegance.",
    "Solar Flare": "Bold and magnetic, radiating confidence and exotic allure.",
    "Silk Roads":
      "An opulent journey through spice markets and ancient temples.",
    "Garden of Eden":
      "Pure and luminous, celebrating natural beauty and grace.",
    "White Jasmine":
      "Elegant and timeless, a perfect balance of softness and strength.",
    "Mediterranean Sun":
      "Vibrant and uplifting, capturing the essence of endless summer.",
    "Citrus Noir": "Sharp and sophisticated, where brightness meets mystery.",
    "Royal Amber": "Luxurious and commanding, the scent of timeless nobility.",
    "The Solar Strategist":
      "Elevated citrus accords bonded to molecular sandalwood for maximum diffusion on hydrated skin.",
  };

  return descriptions[archetype] || descriptions["The Solar Strategist"];
}

function generateTagline(archetype: string) {
  const taglines: any = {
    "Ocean Breeze": "Breathe in freedom",
    "Morning Dew": "Gentle as dawn",
    "Rain Forest": "Deep roots, high branches",
    "Midnight Oak": "Silence speaks volumes",
    "Velvet Woods": "Refined strength",
    "Solar Flare": "Magnetic presence",
    "Silk Roads": "Ancient luxury",
    "Garden of Eden": "Natural grace",
    "White Jasmine": "Timeless elegance",
    "Mediterranean Sun": "Endless summer",
    "Citrus Noir": "Bright darkness",
    "Royal Amber": "Born to reign",
    "The Solar Strategist":
      "High-stakes professional environments and refined daytime social visibility.",
  };

  return taglines[archetype] || taglines["The Solar Strategist"];
}
