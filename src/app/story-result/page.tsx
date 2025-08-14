'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Play, Pause, User, HelpCircle, X, Menu } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

export default function StoryResultPage() {
  const [isReadAlongEnabled, setIsReadAlongEnabled] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [speechRate, setSpeechRate] = useState(1);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const storyText = `Once upon a time, in a lush green forest filled with towering trees and singing birds, there lived a curious young boy named Alex. Every day, Alex would explore the forest, looking for new adventures and magical discoveries.

One sunny morning, as Alex was walking through the forest, he stumbled upon the most amazing sight he had ever seen - a magnificent treehouse nestled high in the branches of an ancient oak tree. The treehouse sparkled with golden light and seemed to whisper stories of magical creatures and faraway lands.

"Hello there!" Leo said to the figurine. Suddenly, a voice replied, "Welcome to my treehouse!" It was the dinosaur, now magically alive! Alex couldn't believe his eyes as the friendly green dinosaur with kind eyes began to speak.

With excitement bubbling in his heart, Alex began climbing the rope ladder that led to the treehouse. Each step brought him closer to an adventure beyond his wildest dreams. The dinosaur and fairy cheered him on, their friendship and the promise of magical stories filling their hearts with joy and wonder.`;

  useEffect(() => {
    // Initialize speech synthesis
    if ('speechSynthesis' in window) {
      utteranceRef.current = new SpeechSynthesisUtterance(storyText);
      utteranceRef.current.rate = speechRate;
      utteranceRef.current.pitch = 1;
      utteranceRef.current.volume = 1;

      utteranceRef.current.onstart = () => {
        setIsPlaying(true);
        setCurrentTime(0);
      };

      utteranceRef.current.onend = () => {
        setIsPlaying(false);
        setCurrentTime(0);
      };

      utteranceRef.current.onpause = () => setIsPlaying(false);
      utteranceRef.current.onresume = () => setIsPlaying(true);

      // Calculate approximate duration (rough estimate)
      const wordsPerMinute = 150 * speechRate;
      const wordCount = storyText.split(' ').length;
      const durationInSeconds = (wordCount / wordsPerMinute) * 60;
      setTotalTime(Math.round(durationInSeconds));
    }

    return () => {
      if (utteranceRef.current) {
        window.speechSynthesis.cancel();
      }
    };
  }, [storyText, speechRate]);

  const handlePlayPause = () => {
    if (!utteranceRef.current) return;

    if (isPlaying) {
      window.speechSynthesis.pause();
    } else {
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.resume();
      } else {
        window.speechSynthesis.speak(utteranceRef.current);
      }
    }
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Update current time periodically
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentTime(prev => {
        if (prev >= totalTime) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, totalTime]);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-black transform rotate-45"></div>
          <h1 className="text-xl font-semibold text-black">StoryWeaver</h1>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/" className="text-gray-700 hover:text-black">Home</Link>
          <a href="/library" className="text-gray-700 hover:text-black">Library</a>
          <a href="/settings" className="text-gray-700 hover:text-black">Settings</a>
          <HelpCircle className="w-5 h-5 text-gray-600" />
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-gray-600" />
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden p-2 rounded-md text-gray-600 hover:text-black hover:bg-gray-100 transition-colors"
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </header>

       {/* Mobile Navigation Dropdown */}
       {isMobileMenuOpen && (
        <div className="md:hidden border-b border-gray-200 bg-white">
          <nav className="px-4 py-4 space-y-4">
            <Link 
              href="/" 
              className="block text-gray-700 hover:text-black py-2 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <a 
              href="/library" 
              className="block text-gray-700 hover:text-black py-2 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Library
            </a>
            <a 
              href="/settings" 
              className="block text-gray-700 hover:text-black py-2 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Settings
            </a>
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-2">
                <HelpCircle className="w-5 h-5 text-gray-600" />
                <span className="text-gray-700">Help</span>
              </div>
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-gray-600" />
              </div>
            </div>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-black text-start mb-6 sm:mb-8">Your Story is Ready!</h2>
        
        {/* Story Content - Responsive Layout */}
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Illustration - Full width on mobile, fixed width on desktop */}
          <div className="w-full lg:w-80 lg:flex-shrink-0">
            <div className="w-full h-48 sm:h-64 lg:h-64 relative rounded-lg overflow-hidden bg-gradient-to-br from-green-100 to-yellow-100">
              <Image
                src="/treehouse.png"
                alt="Magical treehouse in a green forest with a boy climbing a rope ladder, a friendly dinosaur, and a fairy"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Story Text - Full width on mobile, flex-1 on desktop */}
          <div className="w-full lg:flex-1">
            <h3 className="text-xl sm:text-2xl font-bold text-black mb-3 sm:mb-4">The Magical Treehouse Adventure</h3>
            <div className="text-gray-700 leading-relaxed space-y-3 sm:space-y-4 text-sm sm:text-base">
              <p>
                Once upon a time, in a lush green forest, lived a curious little boy named Leo. One sunny
                 afternoon, while exploring near his home, Leo stumbled upon a hidden treehouse 
                 nestled high up in an ancient oak tree.
              </p>
              <p>&ldquo;Wow, what&apos;s this?&rdquo; Leo exclaimed, his eyes wide with wonder. As he climbed the rope
                ladder, he noticed a friendly dinosaur figurine sitting on a shelf inside.
              </p>
              <p>
                &ldquo;Hello there!&rdquo; Leo said to the figurine. Suddenly, a voice replied, &ldquo;Welcome to my treehouse!&rdquo; It was 
                the dinosaur, now magically alive! 
              </p>
              <p>
                &ldquo;I&apos;m Rex,&ldquo; the dinosaur said with a grin. &ldquo;And I&apos;m Leo,&rdquo; the boy replied, equally excited. Just then, a shimmering fairy 
                fluttered in. &ldquo;I&apos;m Luna,&rdquo; she chimed, &ldquo;and this treehouse can take us on any adventure we wish!&rdquo; 
              </p>
              <p>
                With a sprinkle of fairy dust and a roar from Rex, the treehouse lifted off the ground, soaring into the sky. Their first adventure? A journey to the land of 
                talking animals, where they met a wise old owl, a playful monkey, and a singing parrot. Each new friend added to their magical journey, teaching them valuable
                lessons about friendship, courage, and the power of imagination.
              </p>
              <p>
                As the sun began to set, the treehouse gently landed back in the forest. &ldquo;That was amazing!&rdquo; Leo said, hugging Rex and Luna. &ldquo;We&apos;ll have so many more adventures!&ldquo; 
                And so, Leo, Rex, and Luna continued their magical journeys, creating stories that filled their hearts with joy and wonder
              </p>
            </div>
          </div>
        </div>

        {/* Read-Along Mode */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-base sm:text-lg font-semibold text-black">Read-Along Mode</h4>
            <button
              onClick={() => setIsReadAlongEnabled(!isReadAlongEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isReadAlongEnabled ? 'bg-blue-500' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isReadAlongEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Audio Player */}
          <div className="rounded-lg bg-[#e9f0f7] p-3 sm:p-4">
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
              {/* Thumbnail */}
              <div className="w-12 h-12 rounded-full relative overflow-hidden bg-green-200 flex-shrink-0">
                <Image
                  src="/treehouse.png"
                  alt="Treehouse thumbnail"
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Story Info */}
              <div className="flex-1 text-center sm:text-left">
                <h5 className="font-semibold text-black text-sm sm:text-base">The Magical Treehouse Adventure</h5>
                <p className="text-xs sm:text-sm text-sky-700">StoryWeaver</p>
              </div>

              {/* Progress Bar */}
              <div className="w-full sm:flex-1">
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300" 
                    style={{ width: `${totalTime > 0 ? (currentTime / totalTime) * 100 : 0}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs sm:text-sm text-gray-600">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(totalTime)}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePlayPause}
                  className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
                <button
                  onClick={handleStop}
                  className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-400 transition-colors"
                >
                  <div className="w-2 h-2 bg-gray-600 rounded-sm"></div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/*Buttons */}
        <div className="flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-4 mb-6 sm:mb-8">
          <button className="px-4 sm:px-6 py-2 sm:py-3 border border-gray-300 rounded-full text-black text-sm sm:text-base">
            Download Audio
          </button>
          <button className="px-4 sm:px-6 py-2 sm:py-3 border border-gray-300 rounded-full text-black text-sm sm:text-base">
            Export Story
          </button>
          <Link 
            href="/create-story"
            className="px-4 sm:px-6 py-2 sm:py-3 bg-blue-500 text-white rounded-full text-center text-sm sm:text-base"
          >
            Try Another One
          </Link>
        </div>

        {/* Copyright */}
        <div className="flex text-center text-xs sm:text-sm text-gray-500 justify-between">
        <a href="/terms" className="text-blue-600 hover:underline">Terms of Service</a>
          <p>©2024 StoryWeaver. All rights reserved.</p>
          <a href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</a>  
        </div>
      </main>
    </div>
  );
} 