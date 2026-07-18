import { Button } from "./Button";

export function BottomNav() {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-4 bg-white rounded-full px-8 py-2 shadow-[0_1px_2px_0_rgba(5,26,36,0.1),0_4px_16px_rgba(0,0,0,0.08),0_20px_40px_-10px_rgba(5,26,36,0.15)]">
        <span className="font-serif-display text-2xl font-semibold text-[#051A24]">V</span>
        <Button variant="primary" href="#contact">Start a chat</Button>
      </div>
    </div>
  );
}
