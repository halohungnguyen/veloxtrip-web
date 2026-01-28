import React, { useState } from 'react';

// TypeScript interfaces
interface Activity {
    time: string;
    activity: string;
    location: string;
    estimated_cost: string;
}

interface Day {
    day_number: number;
    theme: string;
    activities: Activity[];
}

interface TravelPlan {
    destination: string;
    total_budget_estimate: string;
    days: Day[];
}

type AppState = 'input' | 'loading' | 'result' | 'error';
type BudgetLevel = 'Low' | 'Medium' | 'High';

const TravelPlanner: React.FC = () => {
    // Form state
    const [destination, setDestination] = useState('');
    const [duration, setDuration] = useState<number>(3);
    const [budget, setBudget] = useState<BudgetLevel>('Medium');
    const [interests, setInterests] = useState('');

    // App state
    const [appState, setAppState] = useState<AppState>('input');
    const [travelPlan, setTravelPlan] = useState<TravelPlan | null>(null);
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!destination.trim()) {
            setErrorMessage('Please enter a destination');
            setAppState('error');
            return;
        }

        setAppState('loading');
        setErrorMessage('');

        try {
            // Get API URL from environment or use local endpoint as fallback
            const apiBaseUrl = import.meta.env.PUBLIC_API_URL || '';
            const apiEndpoint = apiBaseUrl ? `${apiBaseUrl}/api/plan` : '/api/plan';

            const response = await fetch(apiEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    destination,
                    duration,
                    budget,
                    interests,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                // Handle error from API (both old and new format)
                throw new Error(data.error || 'Failed to generate travel plan');
            }

            // Handle response format (support both old direct format and new wrapper format)
            const travelPlanData = data.success !== undefined ? data.data : data;

            if (!travelPlanData) {
                throw new Error('No travel plan data received');
            }

            setTravelPlan(travelPlanData);
            setAppState('result');
        } catch (error) {
            console.error('Error:', error);
            setErrorMessage(error instanceof Error ? error.message : 'Failed to generate travel plan. Please try again.');
            setAppState('error');
        }
    };

    const handleReset = () => {
        setAppState('input');
        setTravelPlan(null);
        setErrorMessage('');
    };

    const getThemeEmoji = (theme: string): string => {
        const themeLower = theme.toLowerCase();
        if (themeLower.includes('beach')) return '🏖️';
        if (themeLower.includes('city')) return '🏙️';
        if (themeLower.includes('culture')) return '🏛️';
        if (themeLower.includes('adventure')) return '🎢';
        if (themeLower.includes('food')) return '🍜';
        if (themeLower.includes('nature')) return '🌿';
        if (themeLower.includes('shopping')) return '🛍️';
        if (themeLower.includes('relax')) return '🧘';
        return '📍';
    };

    return (
        <div className="min-h-screen bg-dark-950 text-white">
            {/* Animated background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl animate-float"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-600/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }}></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-2xl mx-auto px-4 py-12">
                {/* Header */}
                <header className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-dark-800/50 backdrop-blur-sm border border-dark-700 rounded-full text-sm text-dark-300 mb-6">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        Powered by AI
                    </div>
                    <h1 className="text-5xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent">
                            VeloxTrip
                        </span>
                    </h1>
                    <p className="text-xl text-dark-400">
                        Your AI-powered travel companion. Plan smarter, travel better.
                    </p>
                </header>

                {/* Main Card */}
                <div className="bg-dark-900/80 backdrop-blur-xl border border-dark-800 rounded-3xl p-8 shadow-2xl">

                    {/* INPUT STATE - Form */}
                    {appState === 'input' && (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Destination Input */}
                            <div className="group">
                                <label htmlFor="destination" className="block text-sm font-medium text-dark-300 mb-2 group-focus-within:text-primary-400 transition-colors">
                                    ✈️ Where do you want to go?
                                </label>
                                <input
                                    type="text"
                                    id="destination"
                                    value={destination}
                                    onChange={(e) => setDestination(e.target.value)}
                                    placeholder="e.g., Tokyo, Japan"
                                    className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all duration-300 hover:border-dark-600"
                                    required
                                />
                            </div>

                            {/* Duration Input */}
                            <div className="group">
                                <label htmlFor="duration" className="block text-sm font-medium text-dark-300 mb-2 group-focus-within:text-primary-400 transition-colors">
                                    📅 How many days?
                                </label>
                                <input
                                    type="number"
                                    id="duration"
                                    value={duration}
                                    onChange={(e) => setDuration(Math.max(1, Math.min(14, parseInt(e.target.value) || 1)))}
                                    min="1"
                                    max="14"
                                    className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all duration-300 hover:border-dark-600"
                                    required
                                />
                                <p className="mt-1 text-xs text-dark-500">Between 1 and 14 days</p>
                            </div>

                            {/* Budget Select */}
                            <div className="group">
                                <label className="block text-sm font-medium text-dark-300 mb-2 group-focus-within:text-primary-400 transition-colors">
                                    💰 What's your budget?
                                </label>
                                <div className="grid grid-cols-3 gap-3">
                                    {(['Low', 'Medium', 'High'] as BudgetLevel[]).map((level) => (
                                        <button
                                            key={level}
                                            type="button"
                                            onClick={() => setBudget(level)}
                                            className={`px-4 py-3 rounded-xl font-medium transition-all duration-300 ${budget === level
                                                ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg shadow-primary-500/25'
                                                : 'bg-dark-800/50 border border-dark-700 text-dark-300 hover:border-dark-600 hover:text-white'
                                                }`}
                                        >
                                            {level === 'Low' && '🎒'}
                                            {level === 'Medium' && '🏨'}
                                            {level === 'High' && '✨'}
                                            <span className="ml-2">{level}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Interests Textarea */}
                            <div className="group">
                                <label htmlFor="interests" className="block text-sm font-medium text-dark-300 mb-2 group-focus-within:text-primary-400 transition-colors">
                                    🎯 What are your interests?
                                </label>
                                <textarea
                                    id="interests"
                                    value={interests}
                                    onChange={(e) => setInterests(e.target.value)}
                                    placeholder="e.g., Food tours, historical sites, photography, adventure sports, nightlife..."
                                    rows={3}
                                    className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all duration-300 hover:border-dark-600 resize-none"
                                />
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="relative w-full py-4 px-6 bg-gradient-to-r from-primary-600 via-accent-600 to-primary-600 bg-300% animate-gradient rounded-xl text-white font-semibold text-lg shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] overflow-hidden group"
                            >
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                    </svg>
                                    Generate My Itinerary
                                </span>
                                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                            </button>
                        </form>
                    )}

                    {/* LOADING STATE */}
                    {appState === 'loading' && (
                        <div className="flex flex-col items-center justify-center py-20">
                            <div className="relative">
                                {/* Outer ring */}
                                <div className="w-20 h-20 border-4 border-primary-200/30 rounded-full animate-pulse-slow"></div>
                                {/* Spinning ring */}
                                <div className="absolute top-0 left-0 w-20 h-20 border-4 border-transparent border-t-primary-500 border-r-accent-500 rounded-full animate-spin"></div>
                                {/* Inner glow */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full blur-md opacity-50 animate-pulse"></div>
                                {/* Center icon */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                    </svg>
                                </div>
                            </div>
                            <p className="mt-6 text-lg font-medium text-dark-300 animate-pulse">Creating your perfect itinerary...</p>
                            <p className="mt-2 text-sm text-dark-500">This may take 10-15 seconds</p>
                        </div>
                    )}

                    {/* RESULT STATE - Timeline */}
                    {appState === 'result' && travelPlan && (
                        <div className="space-y-8">
                            {/* Header */}
                            <div className="text-center pb-6 border-b border-dark-700">
                                <h2 className="text-3xl font-bold bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent">
                                    {travelPlan.destination}
                                </h2>
                                <p className="mt-2 text-dark-400">
                                    {travelPlan.days.length} Days • Estimated Budget: <span className="text-accent-400 font-semibold">{travelPlan.total_budget_estimate}</span>
                                </p>
                            </div>

                            {/* Timeline */}
                            <div className="relative">
                                {/* Vertical line */}
                                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-primary-500"></div>

                                {travelPlan.days.map((day, dayIndex) => (
                                    <div key={dayIndex} className="relative pl-16 pb-8 last:pb-0">
                                        {/* Day marker */}
                                        <div className="absolute left-0 w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
                                            <span className="text-white font-bold">{day.day_number}</span>
                                        </div>

                                        {/* Day content */}
                                        <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700 rounded-2xl p-6 hover:border-dark-600 transition-colors duration-300">
                                            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                                                <span className="text-2xl">{getThemeEmoji(day.theme)}</span>
                                                Day {day.day_number}: {day.theme}
                                            </h3>

                                            {/* Activities */}
                                            <div className="space-y-4">
                                                {day.activities.map((activity, actIndex) => (
                                                    <div
                                                        key={actIndex}
                                                        className="group flex gap-4 p-4 bg-dark-900/50 rounded-xl border border-dark-800 hover:border-dark-700 hover:bg-dark-800/30 transition-all duration-300"
                                                    >
                                                        {/* Time badge */}
                                                        <div className="flex-shrink-0">
                                                            <span className="inline-block px-3 py-1.5 bg-primary-500/10 border border-primary-500/20 rounded-lg text-primary-400 text-sm font-medium group-hover:bg-primary-500/20 transition-colors">
                                                                {activity.time}
                                                            </span>
                                                        </div>

                                                        {/* Activity details */}
                                                        <div className="flex-grow">
                                                            <h4 className="text-white font-medium group-hover:text-primary-300 transition-colors">
                                                                {activity.activity}
                                                            </h4>
                                                            <p className="mt-1 text-sm text-dark-400 flex items-center gap-1">
                                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                                </svg>
                                                                {activity.location}
                                                            </p>
                                                        </div>

                                                        {/* Cost badge */}
                                                        <div className="flex-shrink-0 self-center">
                                                            <span className={`inline-block px-3 py-1.5 rounded-lg text-sm font-medium ${activity.estimated_cost.toLowerCase() === 'free'
                                                                ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                                                                : 'bg-accent-500/10 border border-accent-500/20 text-accent-400'
                                                                }`}>
                                                                {activity.estimated_cost}
                                                            </span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Plan Another Trip Button */}
                            <button
                                onClick={handleReset}
                                className="w-full py-4 px-6 bg-dark-800 border border-dark-700 rounded-xl text-dark-300 font-medium hover:bg-dark-700 hover:text-white hover:border-dark-600 transition-all duration-300 flex items-center justify-center gap-2"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                                Plan Another Trip
                            </button>
                        </div>
                    )}

                    {/* ERROR STATE */}
                    {appState === 'error' && (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 mx-auto bg-red-500/10 rounded-full flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">Oops! Something went wrong</h3>
                            <p className="text-dark-400 mb-6">{errorMessage}</p>
                            <button
                                onClick={handleReset}
                                className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 rounded-xl text-white font-medium hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300"
                            >
                                Try Again
                            </button>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <footer className="text-center mt-12 text-dark-600 text-sm">
                    <p>Made with ❤️ by VeloxTrip Team • {new Date().getFullYear()}</p>
                </footer>
            </div>
        </div>
    );
};

export default TravelPlanner;
