"use client";
import React, { useState } from 'react';
import { usePathname } from 'next/navigation';

const Layout = ({ children }) => {
  const pathname = usePathname();
  const [currentView] = useState('viewTwo'); //'viewOne', 'viewTwo', 'viewThree' , 'viewFour'
  
  const getLayoutConfig = (view) => ({
    showImagePanel: view !== 'viewOne',
    contentWidth: view === 'viewOne' ? 'w-full' : 'w-1/2',
    imageWidth: 'w-1/2',
    backgroundClass: pathname?.startsWith('/verify') || view === 'viewOne' ? "bg-[url('/assets/images/authenticating-background-image.jpg')]" : 'bg-background',
    contentOrder: view === 'viewThree' ? 'order-2' : 'order-1',
    imageOrder: view === 'viewThree' ? 'order-1' : 'order-2',
  });
  
  const { showImagePanel, contentWidth, imageWidth, backgroundClass, contentOrder, imageOrder } = getLayoutConfig(currentView);

  return (
    <div className={`flex h-screen w-full bg-cover bg-center overflow-hidden ${backgroundClass}`}>
      <div className={`${contentWidth} ${contentOrder} flex flex-col items-center justify-center`}>
        <div className={`h-full w-full relative ${currentView == "viewFour" ? "max-w-xl" : "max-w-lg"} flex items-center justify-center `}>
          <div className={`w-full font-sans p-8 ${currentView == "viewFour" ? "" : "rounded-2xl bg-card"} space-y-6 text-foreground text-center`}>
            {children}
          </div>
        </div>
      </div>
      {showImagePanel && (
        <div className={`${imageWidth} ${imageOrder} ${currentView == "viewFour" && "p-4"} flex justify-center items-center `}>
          <div className={`${currentView == "viewFour" && "rounded-2xl"} overflow-hidden mx-auto flex justify-center items-center h-full w-full`}>
            <img
              src="/assets/images/authenticating-background-image-square.jpg"
              alt="Authentication background"
              className="object-fit w-full h-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;