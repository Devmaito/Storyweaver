'use client';

import { HelpCircle, User } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function CreateStoryPage() {
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    childAge: '',
    language: '',
    emotionGoal: '',
    tone: '',
    culturalContext: ''
  });

  const topics = ['Dinosaurs', 'Magic', 'Pets'];

  const handleTopicToggle = (topic: string) => {
    setSelectedTopics(prev => 
      prev.includes(topic) 
        ? prev.filter(t => t !== topic)
        : [...prev, topic]
    );
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-black transform rotate-45"></div>
          <h1 className="text-xl font-semibold text-black">StoryWeaver</h1>
        </div>
        
        <nav className="flex items-center space-x-10">
          <Link href="/" className="text-gray-700 hover:text-black">Home</Link>
          <a href="/library" className="text-gray-700 hover:text-black">Library</a>
          <a href="/settings" className="text-gray-700 hover:text-black">Settings</a>
          <HelpCircle className="w-5 h-5 text-gray-600" />
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-gray-600" />
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-6 py-8">
        <h2 className="text-3xl font-bold text-black mb-8">Let&apos;s Create a Story!</h2>
        
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Child&apos;s Age
            </label>
            <input
              type="text"
              value={formData.childAge}
              onChange={(e) => handleInputChange('childAge', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter child's age"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Language
            </label>
            <input
              type="text"
              value={formData.language}
              onChange={(e) => handleInputChange('language', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter language"
            />
          </div>
          <div>
            {/* <label className="block text-sm font-medium text-gray-700 mb-2">
              Topics
            </label> */}
            <div className="flex space-x-3">
              {topics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => handleTopicToggle(topic)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedTopics.includes(topic)
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-black hover:bg-gray-300'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Emotion Goal
            </label>
            <input
              type="text"
              value={formData.emotionGoal}
              onChange={(e) => handleInputChange('emotionGoal', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter emotion goal"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tone
            </label>
            <input
              type="text"
              value={formData.tone}
              onChange={(e) => handleInputChange('tone', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter tone"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cultural Context
            </label>
            <input
              type="text"
              value={formData.culturalContext}
              onChange={(e) => handleInputChange('culturalContext', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter cultural context"
            />
          </div>
          <div className="flex space-x-4 pt-6">
            <button
              type="button"
              className="px-6 py-2 bg-gray-200 text-black rounded-md hover:bg-gray-300 transition-colors"
            >
              Save as Preset
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-[#47A8EB] text-black rounded-md hover:bg-blue-600 transition-colors"
            >
              Generate Story
            </button>
          </div>
        </form>
      </main>
    </div>
  );
} 