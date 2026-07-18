import { ArrowUpRight } from "lucide-react";
import { Button } from "./Button";

export function Footer() {
  return (
    <footer id="contact" className="max-w-[1200px] mx-auto w-full py-12 px-6">
      <div className="flex flex-col md:flex-row md:justify-between gap-10">
        <Button variant="primary" href="#contact">Start a chat</Button>
        <div className="flex items-start gap-8">
          <ArrowUpRight className="w-5 h-5 text-[#051A24] mt-1" />
          <div className="flex gap-12">
            <ul className="space-y-2 text-base text-[#051A24]">
              <li><a href="#services" className="hover:opacity-70 transition">Services</a></li>
              <li><a href="#projects" className="hover:opacity-70 transition">Work</a></li>
              <li><a href="#about" className="hover:opacity-70 transition">About</a></li>
            </ul>
            <ul className="space-y-2 text-base text-[#051A24]">
              <li><a href="https://x.com" target="_blank" rel="noreferrer" className="hover:opacity-70 transition">x.com</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:opacity-70 transition">LinkedIn</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
