'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('data collection');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedSensor, setSelectedSensor] = useState('');
  const [isCollecting, setIsCollecting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleCollectData = async () => {
    if (!selectedSensor) {
      alert('Please select a sensor first!');
      return;
    }

    setIsCollecting(true);
    
    try {
      const response = await fetch('/api/collect-data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sensor: selectedSensor,
          timestamp: new Date().toISOString()
        })
      });

      const result = await response.json();
      
      if (result.success) {
        alert(`Data collection started for: ${selectedSensor}\n\nResponse: ${result.message}`);
      } else {
        alert(`Error: ${result.message}`);
      }
    } catch (error) {
      console.error('Error calling API:', error);
      alert('Failed to connect to API. Please check the console for details.');
    } finally {
      setIsCollecting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(to_bottom_right,black,#111827,#1e3a8a)]">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full  bg-linear-to-br from-gray-900 via-black to-dark to-blue-950 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-[linear-gradient(to_left,rgb(79_70_229/0.2),rgb(6_182_212/0.1))] rounded-full blur-3xl "></div>
      </div>

      {/* Header */}
      <header className={`relative z-10 transition-all duration-1000 ${mounted ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}>
        <div className="backdrop-blur-xl bg-white/5 border-b border-white/10 shadow-2xl">
          <div className="container mx-auto px-6 py-6">
            <div className="flex items-center justify-center">
              <div className="relative">
                {/* Main title */}
                <h1 className="relative text-2xl md:text-3xl lg:text-5xl font-bold bg-[linear-gradient(to_right,white,#dbeafe,#a5f3fc)] bg-clip-text text-transparent drop-shadow-2xl tracking-tight">
                  Data Acquisition App
                </h1>
                
                {/* Animated underline */}
                <div className="mt-4 h-1 bg-[linear-gradient(to_right,transparent,#60a5fa,transparent)] rounded-full animate-pulse"></div>
              </div>
            </div>
            

          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 container mx-auto px-6 py-12">
        <div className={`transition-all duration-1000 delay-500 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          {/* Single Glassmorphism card with tabs */}
          <div className="max-w-7xl mx-auto backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
            <div className="flex flex-col lg:flex-row min-h-[600px]">
              
              {/* Side Navigation Tabs */}
              <div className="w-full lg:w-80 bg-white/5 border-b lg:border-b-0 lg:border-r border-white/10">
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-6"></h3>
                  <nav className="space-y-2">
                    <button
                      onClick={() => setActiveTab('data collection')}
                      className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                        activeTab === 'data collection'
                          ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                          : 'text-gray-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                      Data Acquisition
                    </button>
                    

                  </nav>
                </div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 p-8">
                {/* data collection Tab Content */}
                {activeTab === 'data collection' && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
                        Data Acquisition
                      </h2>
                      <p className="text-gray-300 text-lg leading-relaxed mb-8">
                        Select your sensor and start collecting data.
                      </p>
                    </div>
                    
                    {/* Data Source Selection */}

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Select Sensor
                        </label>
                        <div className="relative">
                          <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="w-full pl-4 pr-16 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left hover:bg-white/15 transition-all duration-200"
                          >
                            {selectedSensor || 'Choose a sensor...'}
                          </button>
                          <div className="absolute inset-y-0 right-6 flex items-center pointer-events-none">
                            <svg 
                              className={`w-4 h-4 text-gray-300 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} 
                              fill="none" 
                              stroke="currentColor" 
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                          
                          {/* Custom Dropdown Menu */}
                          {isDropdownOpen && (
                            <div className="absolute z-10 w-full mt-2 backdrop-blur-xl bg-white/10 border border-white/20 rounded-lg shadow-2xl overflow-hidden">
                              <div
                                onClick={() => {
                                  setSelectedSensor('');
                                  setIsDropdownOpen(false);
                                }}
                                className="px-4 py-3 text-gray-400 hover:bg-white/20 hover:text-white cursor-pointer transition-all duration-200"
                              >
                                Choose a sensor...
                              </div>
                              <div
                                onClick={() => {
                                  setSelectedSensor('SICK Vibration Sensor');
                                  setIsDropdownOpen(false);
                                }}
                                className="px-4 py-3 text-white hover:bg-white/20 cursor-pointer transition-all duration-200 border-t border-white/10"
                              >
                                SICK Vibration Sensor
                              </div>
                              <div
                                onClick={() => {
                                  setSelectedSensor('Acoustic Emission Sensor');
                                  setIsDropdownOpen(false);
                                }}
                                className="px-4 py-3 text-white hover:bg-white/20 cursor-pointer transition-all duration-200 border-t border-white/10"
                              >
                                Acoustic Emission Sensor
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

            
                    {/* Advanced Options */}

                    
                    {/* Dynamic spacing when dropdown is open */}
                    <div className={`transition-all duration-300 ${isDropdownOpen ? 'h-32' : 'h-0'}`}></div>
                    
                    {/* Action Button */}
                    <div className={`flex justify-center pt-6 transition-all duration-300 ${isDropdownOpen ? 'mt-4' : ''}`}>
                      <button 
                        onClick={handleCollectData}
                        disabled={isCollecting}
                        className={`px-16 py-4 bg-[linear-gradient(to_right,#3b82f6,#06b6d4)] hover:bg-[linear-gradient(to_right,#2563eb,#0891b2)] text-white font-semibold rounded-full transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center ${isCollecting ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        {isCollecting ? (
                          <svg className="w-5 h-5 mr-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        ) : (
                          <svg className="w-5 h-5 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                          </svg>
                        )}
                        {isCollecting ? 'Collecting...' : 'Collect Data'}
                      </button>
                    </div>
                  </div>
                )}


              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
