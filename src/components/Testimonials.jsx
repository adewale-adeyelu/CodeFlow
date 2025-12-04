const testimonials = [
    {
        name: "Sarah Chen",
        role: "Senior Developer",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
        content: "This AI -powered development platform has revolutions how we write code. The intelligence suggestions save us hours every day.",
    },
    {
        name: "Marcus Rodriguez",
        role: "Tech lead",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
        content: "This AI -powered development platform has revolutions how we write code. The intelligence suggestions save us hours every day.",
    },
    {
        name: "Emily watson",
        role: "CTO",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
        content: "This AI -powered development platform has revolutions how we write code. The intelligence suggestions save us hours every day.",
    },
]

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-16 sm:py-20 px-5 sm:px-6 lg:px-16 relative"> 
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row items-start gap-8 sm:gap-12 lg:gap-16">
                    {/* left side */}
                    <div className="lg:w-1/2 w-full text-center lg:text-left">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
                            What developers are saying about us
                        </h2>
                        <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
                            Everything you need to build, test, and deploy applications with AI-powered development tools. 
                        </p>
                    </div>

                    {/* right side */}
                    <div className="lg:w-1/2 w-full">
                        <div className="space-y-6 sm:space-y-8">
                            {testimonials.map((testimonials, key) => (
                                <div key={key} className="bg-slate-900/50 p-4  sm:p-6 backdrop-blur-sm border border-slate-800 rounded-xl sm:rounded-2xl">
                                    <div className="flex items-start space-x-3 sm:space-x-4">
                                        <div className="flex-shrink-2">
                                            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">"</div>
                                        </div>

                                        <div className="flex-grow-2">
                                            <p className="text-white text-base sm:text-lg leading-relaxed mb-3 sm:mb-4">{testimonials.content}</p>
                                            <div className="flex items-center space-x-2 sm:space-x-3">
                                                <img src={testimonials.image} alt={testimonials.name} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"/>
                                                <div>
                                                    <h4 className="font-semibold text-white text-sm sm:text-base">{testimonials.name}</h4>
                                                    <p className="text-xs sm:text-sm text-gray-400">{testimonials.role}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div> 
            </div>
        </section>
    );
  
}

