import { Aperture } from "lucide-react";

export default function WheelLoader() {
  return (
    <div className="h-screen overflow-hidden pointer-events-none flex justify-center items-center ">
      <div className="wheel-container">
        <Aperture
          className="w-16 h-16 transition-all"
          style={{ color: "var(--color-primary)" }}
        />
      </div>
    </div>
  );
}
