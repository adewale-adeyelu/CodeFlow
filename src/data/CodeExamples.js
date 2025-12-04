export const codeExamples = {
  "App.jsx": `
    import Navbar from "./Navbar";
    import Hero from "./Hero";

    export default function App() {
      return (
        <div className="app">
          <Navbar />
          <Hero />
        </div>
      );
    }
  `,

  "Hero.jsx": `
    export default function Hero() {
      return (
        <section className="hero">
          <h1>Build Faster with AI</h1>
          <p>CodeFlow helps you speed up development.</p>
        </section>
      );
    }
  `,

  "Navbar.jsx": `
    export default function Navbar() {
      return (
        <nav className="navbar">
          <h2>CodeFlow</h2>
          <ul>
            <li>Docs</li>
            <li>Examples</li>
            <li>Pricing</li>
          </ul>
        </nav>
      );
    }
  `,
};


export const floatingCards = {
    "App.jsx": {
        bgColor: "bg-blue-500/20",
        iconColor: "text-blur-400",
        textColor: "text-blur-200",
        contentColor: "text-blue-300",
        icon: "AI",
        title: "Smart Completion",
        content: "AI-powered code suggestions in real-time",
    },
    "Hero.jsx": {
        bgColor: "bg-purple-500/20",
        iconColor: "text-purple-400",
        textColor: "text-purple-200",
        contentColor: "text-purple-300",
        icon: "AI",
        title: "Auto Animation",
        content: "AI-powered code suggestions in real-time",
    },
    "Navbar.jsx": {
        bgColor: "bg-emerald-500/20",
        iconColor: "text-emerald-400",
        textColor: "text-emerald-200",
        contentColor: "text-emerald-300",
        icon: "AI",
        title: "Smart Search",
        content: "AI-powered code suggestions in real-time",
    },
}