import { useState, useEffect } from "react";
import phoneWallpaper from "@/assets/phone-wallpaper.jpg";

interface PhoneMockupProps {
  isPrivacy: boolean;
}

const PhoneMockup = ({ isPrivacy }: PhoneMockupProps) => {
  return (
    <div className="relative mx-auto w-[160px] animate-float">
      <div className="relative rounded-[2rem] border-2 border-phone-border bg-card p-1.5 shadow-2xl shadow-primary/10">
        <div className="absolute left-1/2 top-2 z-10 h-4 w-14 -translate-x-1/2 rounded-full bg-background" />
        <div className="overflow-hidden rounded-[1.5rem]">
          <div className="relative h-[260px] w-full">
            <img
              src={phoneWallpaper}
              alt="Phone screen"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${isPrivacy ? "opacity-0" : "opacity-100"}`}
              width={512}
              height={1024}
            />
            <div
              className={`absolute inset-0 bg-background transition-opacity duration-500 ${isPrivacy ? "opacity-100" : "opacity-0"}`}
            />
          </div>
        </div>
      </div>
      <div className="absolute -inset-4 -z-10 rounded-[3rem] bg-primary/5 blur-2xl animate-pulse-glow" />
    </div>
  );
};

export default PhoneMockup;
