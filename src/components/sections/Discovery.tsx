import React, { useState } from 'react';
import { Button } from '../ui/LegacyButton';
import { levels, goals } from '../../constants/data';

export const Discovery: React.FC = () => {
    const [selectedLevel, setSelectedLevel] = useState('B1');
    const [selectedGoal, setSelectedGoal] = useState('speaking');

    return (
        <section className="section-padding px-6 lg:px-8 bg-gradient-to-br from-[#2563EB] to-[#1e40af]">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 lg:p-12">
                    <div className="text-center mb-8">
                        <h2 className="font-display text-3xl sm:text-4xl text-gray-900 mb-4">Find Your Perfect Guide</h2>
                        <p className="text-lg sm:text-xl text-gray-600">Tell us about your level and goals, and we'll recommend the right materials for you.</p>
                    </div>

                    {/* Level Selector */}
                    <div className="mb-8">
                        <label className="block text-lg font-semibold text-gray-900 mb-4">Your Current Level</label>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                            {levels.map((level) => (
                                <button
                                    key={level}
                                    onClick={() => setSelectedLevel(level)}
                                    className={`py-3 px-2 sm:px-4 rounded-xl font-semibold transition-all text-sm sm:text-base ${selectedLevel === level
                                        ? 'bg-[#2563EB] text-white shadow-lg scale-105'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                >
                                    {level}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Goal Selector */}
                    <div className="mb-8">
                        <label className="block text-lg font-semibold text-gray-900 mb-4">Your Target Goal</label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {goals.map((goal) => (
                                <button
                                    key={goal.id}
                                    onClick={() => setSelectedGoal(goal.id)}
                                    className={`py-4 px-6 rounded-xl font-semibold transition-all text-sm sm:text-base ${selectedGoal === goal.id
                                        ? 'bg-[#2563EB] text-white shadow-lg scale-105'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                >
                                    {goal.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <Button variant="primary" className="w-full text-lg py-4">
                        Get Personalized Recommendations
                    </Button>
                </div>
            </div>
        </section>
    );
};
