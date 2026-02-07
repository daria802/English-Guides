import React from 'react';
import { CheckCircle } from 'lucide-react';

export const AboutUs: React.FC = () => {
    return (
        <section id="about" className="section-padding px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Image */}
                    <div className="flex justify-center order-2 lg:order-1">
                        <div className="relative">
                            <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-2xl border-8 border-white">
                                <img
                                    src="https://images.unsplash.com/photo-1758685848006-1bc450061624?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHRlYWNoZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3Njk5NjE5MDh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                                    alt="Founder"
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                            </div>
                            <div className="absolute -bottom-2 -right-2 sm:-bottom-4 sm:-right-4 bg-[#2563EB] text-white px-4 py-2 sm:px-6 sm:py-3 rounded-xl shadow-xl">
                                <span className="font-bold text-sm sm:text-base">PhD in Linguistics</span>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="order-1 lg:order-2">
                        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-6">
                            Our Story & Mission
                        </h2>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            Founded by Dr. Sarah Mitchell, a renowned linguist with over 15 years of experience, Linguist Pro was born from a simple belief: language learning should be based on science, not guesswork.
                        </p>
                        <div className="space-y-6">
                            {[
                                { title: 'Scientific Approach', text: 'Every guide is backed by the latest research in second language acquisition and cognitive psychology.' },
                                { title: 'Native Context', text: 'Learn how English is actually used by native speakers in real-world situations.' },
                                { title: 'Proven Results', text: 'Join thousands of learners who\'ve achieved their language goals with our methodology.' }
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-[#2563EB] bg-opacity-10 rounded-xl flex items-center justify-center">
                                        <CheckCircle className="text-[#2563EB]" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg sm:text-xl text-gray-900 mb-2">{item.title}</h3>
                                        <p className="text-gray-600 text-sm sm:text-base">{item.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
