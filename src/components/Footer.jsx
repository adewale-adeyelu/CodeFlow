import { Github, Twitter, Linkedin, Mail } from "lucide-react";

const footerLinks = {
    Product: ["Features", "Pricing", "Security", "Roadmap", "Changelog"],
    Company: ["About", "Blog", "Careers", "Press", "Partners"],
    Resources: [
        "Documentation",
        "Help Center",
        "Community",
        "API Reference",
        "Status",
    ],
    Legal: ["Privacy", "Terms", "Cookie Policy", "Licenses", "Compliance"],
};

export default function Footer() {
    return (
        <footer className="bg-slate-950 text-gray-300 py-16 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12">

                {/* LOGO + DESCRIPTION + SOCIALS */}
                <div className="space-y-4 col-span-2">
                    <div className="flex items-center space-x-1 group cursor-pointer"> 
                         <div>
                            <img src="/logo2.png" alt="Codeflow" className="w-6 h-6 sm:w-8 sm:h-8" />
                        </div>
                        <span className="text-lg sm:text-xl md:text-2xl font-medium">
                            <span className="text-white">Code</span>
                            <span className="text-blue-400">Flow</span>
                        </span>
                    </div>

                    <p className="text-sm leading-relaxed max-w-sm">
                        Transform your workflow with AI-powered tools and automation.
                        Built for modern teams.
                    </p>

                    <div className="flex items-center gap-4 pt-2">
                        <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700">
                            <Twitter size={18} />
                        </a>
                        <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700">
                            <Github size={18} />
                        </a>
                        <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700">
                            <Linkedin size={18} />
                        </a>
                        <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700">
                            <Mail size={18} />
                        </a>
                    </div>
                </div>

                {/* AUTO-GENERATED LINK SECTIONS */}
                {Object.entries(footerLinks).map(([section, links]) => (
                    <div key={section} className="space-y-3">
                        <h3 className="font-semibold text-white">{section}</h3>

                        <ul className="space-y-2 text-sm">
                            {links.map((item) => (
                                <li key={item}>
                                    <a href="#" className="hover:text-white">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}

            </div>

            {/* BOTTOM AREA */}
            <div className="max-w-7xl mx-auto mt-12 border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between text-sm">
                <p>© 2025 CodeFlow. All rights reserved.</p>

                <div className="flex items-center gap-6 mt-4 md:mt-0">
                    <a href="#" className="hover:text-white">Privacy Policy</a>
                    <a href="#" className="hover:text-white">Terms of Service</a>
                    <a href="#" className="hover:text-white">Cookie Settings</a>
                </div>
            </div>
        </footer>
    );
}
