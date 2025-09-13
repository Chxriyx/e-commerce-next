"use client";
import React, { useRef, useState, useEffect } from "react";
import Tab01 from "./ScrollerTabs/Tab01";
import Tab02 from "./ScrollerTabs/Tab02";

import SubHeading from "@/components/common/SubHeading";

const TabSection: React.FC = () => {
    return (
      <section className="container max-w-7xl pt-20 lg:pt-[100px] ">
        <div className="mb-8 text-center md:text-left">
        <span className="bg-purple-50 text-purple-400 text-ms px-4 py-3 rounded-full">
          About PRINCE2®
        </span>
      </div>
      <div className="text-center md:text-left">
          <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-black-600 max-w-4xl mb-8">Transform Your Project Management Skills with PRINCE2®</div> 

        <p className="text-gray-600 mb-10 max-w-3xl pt-3">
            Unlock your potential with certified courses that drive excellence in project delivery. 
        </p>
      </div>
      <div className="parallax-container mt-2">
        <div>
          <Tab01 />
        </div>
        <div>
          <Tab02 />
        </div>
        {/* Add more Tab components as needed */}
      </div>
    </section>
  );
};

export default TabSection;