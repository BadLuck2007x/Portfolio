import { GlassCard } from "../UI/Components/Cards";

export default function Error404({ component, text }) {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center px-4">
      <GlassCard
        title={"404 Error"}
        subtitle={text || "The page you are looking for does not exist."}
      >
        <div className="text-6xl font-bold mb-4">
          {component || "PAGE NOT FOUND"}
        </div>
      </GlassCard>
    </div>
  );
}
