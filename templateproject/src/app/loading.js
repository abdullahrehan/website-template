"use client";
import React from "react";
import Lottie from "lottie-react";

const Loading = () => {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <Lottie
        animationData={require("../../public/assets/lottie/Loading Dots Blue.json")}
        loop
        className="w-32 h-32"
      />
    </div>
  );
};

export default Loading;
