'use client'
import Link from 'next/link';
import { HelpCircle, Play, User } from 'lucide-react';
import Image from 'next/image';



export default function StoryResultPage() {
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
      <main className="max-w-4xl mx-auto px-6 py-8">
        <h2 className="text-3xl font-bold text-black mb-8">Your Story is Ready!</h2>
        
        {/* Story Content */}
        <div className="flex gap-8 mb-8">
          <div className="flex-shrink-0">
            <div className="w-80 h-64 relative rounded-lg overflow-hidden">
              <Image 
              src="/treehouse.png"
              alt="treehouse-image" fill 
              />
            </div>
          </div>

          {/* Story Text */}
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-black mb-4">The Magical Treehouse Adventure</h3>
            <div className="text-gray-700 leading-relaxed space-y-4">
              <p>
              Once upon a time, in a lush green forest, lived a curious little boy named Leo. One sunny afternoon, while exploring near his home, Leo stumbled upon a hidden treehouse nestled high up in an ancient oak tree. 
              </p>
              <p>
              Wow, what&apos;s this? Leo exclaimed, his eyes wide with wonder. As he climbed the rope ladder, he noticed a friendly dinosaur figurine sitting on a shelf inside. 
              </p>
              <p>
              &ldquo;Hello there!&rdquo; Leo said to the figurine. Suddenly, a voice replied, &quot;Welcome to my treehouse!&quot; It was the dinosaur, now magically alive! 
              </p>
              <p>
              &ldquo;I&apos;m Rex,&rdquo; the dinosaur said with a grin. &ldquo;And I&apos;m Leo,&rdquo; the boy replied, equally excited. Just then, a shimmering fairy fluttered in. &ldquo;I&apos;m Luna,&rdquo; she chimed, &quot;and this treehouse can take us on any adventure we wish!&quot;
              </p>
              <p>
With a sprinkle of fairy dust and a roar from Rex, the treehouse lifted off the ground, soaring into the sky. Their first adventure? A journey to the land of talking animals, where they met a wise old owl, a playful monkey, and a singing parrot. Each new friend added to their magical journey, teaching them valuable lessons about friendship, courage, and the power of imagination. </p>
<p>
As the sun began to set, the treehouse gently landed back in the forest. &ldquo;That was amazing!&rdquo; Leo said, hugging Rex and Luna. &ldquo;We&apos;ll have so many more adventures!&rdquo; And so, Leo, Rex, and Luna continued their magical journeys, creating stories that filled their hearts with joy and wonder.
</p>
            </div>
          </div>
        </div>

        {/* Read-Along*/}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold text-black">Read-Along Mode</h4>
            <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-300">
              <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-1"></span>
            </div>
          </div>

          {/* Audio Player */}
<div className="rounded-lg bg-[#e9f0f7]">
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3 p-3">
      <Image src="/treehouse.png" alt="treehouse-img" width={30} height={30} className='object-cover'/>
      <div className="leading-tight">
        <p className="font-semibold text-black">
          The Magical Treehouse Adventure
        </p>
        <p className="text-sm text-sky-700">StoryWeaver</p>
      </div>
    </div>
    <button
      type="button"
      className="m-2 w-9 h-9 rounded-full bg-[#ADD1EB] flex items-center justify-center"
      aria-label="Play"
    >
        <Play className="w-4 h-4 fill-black" />
    </button>
  </div>
  <div className="flex items-center justify-center p-5">
    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
        <div className="bg-[#ADD1EB] h-2 rounded-full" style={{ width: '50%' }}></div>
        <div className="flex justify-between text-sm text-gray-600">
            <span>1:17</span>
            <span>2:23</span>
        </div>
    </div>
    </div>
</div>
</div>

        {/* Buttons */}
        <div className="flex justify-center space-x-4 mb-8">
          <button className="px-6 py-3 border border-gray-300 rounded-full text-black">
            Download Audio
          </button>
          <button className="px-6 py-3 border border-gray-300 rounded-full text-black">
            Export Story
          </button>
          <Link 
            href="/create-story"
            className="px-6 py-3 bg-[#ADD1EB] text-black rounded-full"
          >
            Try Another One
          </Link>
        </div>

        {/* Copyright */}
        <div className="flex items-center justify-between text-center text-sm text-gray-500 ">
        <a href="/terms" className="text-blue-500 hover:underline">Terms of Service</a>
          <p>©2024 StoryWeaver. All rights reserved.</p>
          <a href="/privacy" className="text-blue-500 hover:underline">Privacy Policy</a>
        </div>
      </main>
    </div>
  );
} 