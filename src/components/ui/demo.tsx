import CyberneticGridShader from "@/components/ui/cybernetic-grid-shader";

export default function DemoOne() {
  return (
    <div className="app-container">
      <CyberneticGridShader />
      <div className="overlay-content fixed inset-0 z-10 grid place-items-center text-center">
        <div>
          <h1 className="title font-display font-bold text-5xl text-white">Cybernetic Grid</h1>
          <p className="description mt-3 text-slate-300">An Interactive WebGL Shader</p>
        </div>
      </div>
    </div>
  );
}
