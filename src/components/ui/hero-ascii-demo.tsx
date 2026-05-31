import Home from "@/components/ui/hero-ascii-one";

export default function DemoOne() {
  return (
    <div className="w-screen h-screen relative bg-black">
      <Home className="absolute inset-0" />
    </div>
  );
}
