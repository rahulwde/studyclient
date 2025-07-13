import React from "react";
import Carousel3D from "@component2/ui/carousel-3d"; // প্রয়োজন অনুযায়ী ঠিক করো
import {
  Code,
  Bug,
  BookOpen,
  Atom,
  GitBranch,
  Rocket,
  Palette,
  Database,
  Globe,
  Zap,
} from "lucide-react";

const Carousel3DDemo = () => {
  const memoryCards = [
    {
      id: "t1",
      category: "DESTINATION: Paris, France",
      title: "The City of Lights",
      icon: <Globe />,
      preview: "Experience the timeless romance and grandeur of Paris.",
      content:
        "From the Eiffel Tower to quaint cafés along the Seine, Paris offers a magical mix of history, fashion, and food. Wander through Montmartre, admire masterpieces at the Louvre, and end your day with a view from the top of the Arc de Triomphe.",
      imageUrl:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2070&auto=format&fit=crop",
    },
    // ... baki কার্ড গুলো একইভাবে থাকবে
  ];

  const portfolioCards = [
    {
      id: "t1",
      category: "TOUR: Paris, France",
      title: "Romance in the City of Lights",
      icon: <Palette />,
      preview: "Stroll through art, culture, and timeless elegance in Paris.",
      content:
        "Experience the magic of Paris — from the Eiffel Tower to cozy cafes in Montmartre. Whether you’re exploring the Louvre, enjoying a Seine River cruise, or shopping in Champs-Élysées, Paris offers romance and refinement at every turn.",
      imageUrl:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2070&auto=format&fit=crop",
    },
    // ... baki কার্ড গুলো একইভাবে থাকবে
  ];

  return (
    <div className="space-y-40 p-6">
      <div className="space-y-6 ">
        <div className="space-y-2 mb-20">
          <h3 className="text-2xl font-semibold">Default Carousel</h3>
        </div>

        <div className="border rounded-lg p-8 bg-gradient-to-br from-background to-muted/20">
          <Carousel3D
            cards={memoryCards}
            cardWidth={300}
            cardHeight={400}
            radius={400}
            enableGlitchEffect={true}
            enableGlowEffect={true}
            showControls={true}
            showThemeToggle={true}
            onCardClick={(card, index) =>
              console.log("Card clicked:", card.title, index)
            }
            onCardFlip={(card, index, isFlipped) =>
              console.log("Card flipped:", card.title, isFlipped)
            }
            onRotate={(currentIndex) =>
              console.log("Rotated to index:", currentIndex)
            }
          />
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <h3 className="text-2xl font-semibold">Square Carousel</h3>
          <p className="text-muted-foreground">
            Auto-rotating Square carousel with pause on hover.
          </p>
        </div>

        <div className="border rounded-lg p-8 bg-gradient-to-br from-background to-primary/5">
          <Carousel3D
            cards={portfolioCards}
            cardWidth={280}
            cardHeight={380}
            radius={350}
            autoRotate={true}
            autoRotateInterval={4000}
            pauseOnHover={true}
            enableGlitchEffect={false}
            enableGlowEffect={true}
            showThemeToggle={false}
          />
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <h3 className="text-2xl font-semibold">Compact Version</h3>
          <p className="text-muted-foreground">
            Smaller cards with reduced drag sensitivity for mobile-friendly
            experience.
          </p>
        </div>

        <div className="border rounded-lg p-6 bg-gradient-to-br from-background to-secondary/10">
          <Carousel3D
            cards={portfolioCards.slice(0, 4)}
            cardWidth={240}
            cardHeight={320}
            radius={280}
            dragSensitivity={0.15}
            transitionDuration={0.3}
            enableGlowEffect={false}
            showControls={false}
          />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Key Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 border rounded-lg">
            <h4 className="font-semibold mb-2">🎠 3D Circular Layout</h4>
            <p className="text-sm text-muted-foreground">
              Cards arranged in a perfect circle with smooth 3D rotations
            </p>
          </div>
          <div className="p-4 border rounded-lg">
            <h4 className="font-semibold mb-2">🔄 Flippable Cards</h4>
            <p className="text-sm text-muted-foreground">
              Click cards to reveal detailed content on the back
            </p>
          </div>
          <div className="p-4 border rounded-lg">
            <h4 className="font-semibold mb-2">🖱️ Multiple Navigation</h4>
            <p className="text-sm text-muted-foreground">
              Drag, touch, keyboard arrows, and control buttons
            </p>
          </div>
          <div className="p-4 border rounded-lg">
            <h4 className="font-semibold mb-2">⚡ Auto-rotation</h4>
            <p className="text-sm text-muted-foreground">
              Optional automatic rotation with hover pause
            </p>
          </div>
          <div className="p-4 border rounded-lg">
            <h4 className="font-semibold mb-2">🎨 Theme Support</h4>
            <p className="text-sm text-muted-foreground">
              Built-in dark/light mode with system preference detection
            </p>
          </div>
          <div className="p-4 border rounded-lg">
            <h4 className="font-semibold mb-2">📱 Responsive</h4>
            <p className="text-sm text-muted-foreground">
              Adapts to different screen sizes automatically
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carousel3DDemo;
