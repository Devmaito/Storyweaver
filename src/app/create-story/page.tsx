'use client';

import { HelpCircle, User, ChevronDown, X, Plus, Menu } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function CreateStoryPage() {
  const router = useRouter();
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [showAdditionalTopics, setShowAdditionalTopics] = useState(false);
  const [availableTopics, setAvailableTopics] = useState(['Dinosaurs', 'Magic', 'Pets']);
  const [formData, setFormData] = useState({
    childAge: '',
    language: '',
    emotionGoal: '',
    tone: '',
    culturalContext: ''
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Additional topics 
  const additionalTopics = [
    'Space',
    'Science',
    'Ocean',
    'Forest',
    'Mountains',
    'Robots',
    'Princesses',
    'Knights',
    'Dragons',
    'Fairy Tales',
    'Sports',
    'Art',
    'Cooking',
    'Travel',
    'Weather',
    'Seasons',
  ];

  // Dropdown options
  const ageOptions = [
    { value: '', label: 'Select age' },
    { value: '2-3', label: '2-3 years' },
    { value: '4-5', label: '4-5 years' },
    { value: '6-7', label: '6-7 years' },
    { value: '8-9', label: '8-9 years' },
    { value: '10-12', label: '10-12 years' }
  ];

  const languageOptions = [
    { value: '', label: 'Select language' },
    { value: 'english', label: 'English' },
    { value: 'spanish', label: 'Spanish' },
    { value: 'french', label: 'French' },
    { value: 'german', label: 'German' },
    { value: 'italian', label: 'Italian' },
    { value: 'portuguese', label: 'Portuguese' },
    { value: 'chinese', label: 'Chinese' },
    { value: 'japanese', label: 'Japanese' },
    { value: 'korean', label: 'Korean' }
  ];

  const emotionOptions = [
    { value: '', label: 'Select emotion goal' },
    { value: 'bravery', label: 'Bravery' },
    { value: 'kindness', label: 'Kindness' },
    { value: 'friendship', label: 'Friendship' },
    { value: 'curiosity', label: 'Curiosity' },
    { value: 'empathy', label: 'Empathy' },
    { value: 'confidence', label: 'Confidence' },
    { value: 'perseverance', label: 'Perseverance' },
    { value: 'gratitude', label: 'Gratitude' },
    { value: 'creativity', label: 'Creativity' }
  ];

  const toneOptions = [
    { value: '', label: 'Select tone' },
    { value: 'funny', label: 'Funny' },
    { value: 'adventurous', label: 'Adventurous' },
    { value: 'mysterious', label: 'Mysterious' },
    { value: 'heartwarming', label: 'Heartwarming' },
    { value: 'educational', label: 'Educational' },
    { value: 'fantastical', label: 'Fantastical' },
    { value: 'peaceful', label: 'Peaceful' },
    { value: 'exciting', label: 'Exciting' }
  ];

  const culturalOptions = [
    { value: '', label: 'Select cultural context' },
    { value: 'western', label: 'Western' },
    { value: 'asian', label: 'Asian' },
    { value: 'african', label: 'African' },
    { value: 'middle-eastern', label: 'Middle Eastern' },
    { value: 'latin-american', label: 'Latin American' },
    { value: 'indigenous', label: 'Indigenous' },
    { value: 'universal', label: 'Universal' }
  ];

  const handleTopicToggle = (topic: string) => {
    setSelectedTopics(prev => 
      prev.includes(topic) 
        ? prev.filter(t => t !== topic)
        : [...prev, topic]
    );
  };

  const handleAddTopic = (topic: string) => {
    if (!availableTopics.includes(topic)) {
      setAvailableTopics(prev => [...prev, topic]);
      setShowAdditionalTopics(false);
    }
  };

  const handleRemoveTopic = (topic: string) => {
    setAvailableTopics(prev => prev.filter(t => t !== topic));
    setSelectedTopics(prev => prev.filter(t => t !== topic));
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleGenerateStory = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/story-result');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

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
      <main className="max-w-2xl mx-auto px-6 py-8">
        <h2 className="text-3xl font-bold text-black mb-8">Let&apos;s Create a Story!</h2>
        
        <form onSubmit={handleGenerateStory} className="space-y-6">
          {/* Child's age */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Child&apos;s Age
            </label>
            <select
              value={formData.childAge}
              onChange={(e) => handleInputChange('childAge', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {ageOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Language Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Language
            </label>
            <select
              value={formData.language}
              onChange={(e) => handleInputChange('language', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {languageOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Topics */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Topics
            </label>
            <div className="flex flex-wrap gap-3">
              {availableTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => handleTopicToggle(topic)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${
                    selectedTopics.includes(topic)
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-black hover:bg-gray-300'
                  }`}
                >
                  <span>{topic}</span>
                  {selectedTopics.includes(topic) ? (
                    <X className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </button>
              ))}
              
              {/* More topics */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowAdditionalTopics(!showAdditionalTopics)}
                  className="px-4 py-2 rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 transition-colors flex items-center gap-1"
                >
                  <span className="text-sm font-medium">More</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showAdditionalTopics ? 'rotate-180' : ''}`} />
                </button>

                {/* Topics */}
                {showAdditionalTopics && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
                    <div className="p-2">
                      <div className="grid grid-cols-2 gap-1">
                        {additionalTopics
                          .filter(topic => !availableTopics.includes(topic))
                          .map((topic) => (
                            <button
                              key={topic}
                              type="button"
                              onClick={() => handleAddTopic(topic)}
                              className="px-3 py-2 text-sm text-left hover:bg-gray-100 rounded transition-colors flex items-center gap-2"
                            >
                              <Plus className="w-3 h-3" />
                              {topic}
                            </button>
                          ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Emotion goal  */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Emotion Goal
            </label>
            <select
              value={formData.emotionGoal}
              onChange={(e) => handleInputChange('emotionGoal', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {emotionOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Tone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tone
            </label>
            <select
              value={formData.tone}
              onChange={(e) => handleInputChange('tone', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {toneOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Cultural context */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cultural Context
            </label>
            <select
              value={formData.culturalContext}
              onChange={(e) => handleInputChange('culturalContext', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {culturalOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/*  Buttons */}
          <div className="flex space-x-4 pt-6">
            <button
              type="button"
              className="px-6 py-2 bg-gray-200 text-black rounded-md hover:bg-gray-300 transition-colors"
            >
              Save as Preset
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
            >
              Generate Story
            </button>
          </div>
        </form>
      </main>
    </div>
  );
} 