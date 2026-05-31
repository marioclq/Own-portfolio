import NeuralBackground from "@/components/ui/flow-field-background";

export default function NeuralHeroDemo() {
  // Container must have a defined height, or use h-screen.
  return (
    <div className="relative w-full h-screen">
      <NeuralBackground
        color="#E3C16F" // Theme champagne gold
        trailOpacity={0.1} // Lower = longer trails
        speed={0.8}
      />
    </div>
  );
}
