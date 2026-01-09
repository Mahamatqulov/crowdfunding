"use client";

import React, { useState } from "react";

import MiniTab from "@/shared/ui/MiniTab";

export const StoryLine = () => {
  const [activeTab, setActiveTab] = useState("about");

  return (
    <div className="min-h-screen">
      <MiniTab activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="container max-w-4xl mx-auto mt-10">
        {activeTab == "about" && (
          <>
            <h2 className="text-[32px]">About</h2>
            <p className="mt-4">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Suscipit
              necessitatibus itaque dolorem maiores excepturi sint reiciendis,
              odit, porro in autem cum officia sunt? Perspiciatis soluta nemo
              neque tenetur, quis fugiat? Lorem ipsum dolor sit amet consectetur
              adipisicing elit. Earum architecto dicta rerum optio totam,
              accusamus dignissimos sunt facilis cupiditate blanditiis, quos
              voluptatibus qui neque aliquid quae eaque ut quia laborum.
            </p>
            <p className="mt-4">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Suscipit
              necessitatibus itaque dolorem maiores excepturi sint reiciendis,
              odit, porro in autem cum officia sunt? Perspiciatis soluta nemo
              neque tenetur, quis fugiat? Lorem ipsum dolor sit amet consectetur
              adipisicing elit. Earum architecto dicta rerum optio totam,
              accusamus dignissimos sunt facilis cupiditate blanditiis, quos
              voluptatibus qui neque aliquid quae eaque ut quia laborum.
            </p>
            <p className="mt-4">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Suscipit
              necessitatibus itaque dolorem maiores excepturi sint reiciendis,
              odit, porro in autem cum officia sunt? Perspiciatis soluta nemo
              neque tenetur, quis fugiat? Lorem ipsum dolor sit amet consectetur
              adipisicing elit. Earum architecto dicta rerum optio totam,
              accusamus dignissimos sunt facilis cupiditate blanditiis, quos
              voluptatibus qui neque aliquid quae eaque ut quia laborum.
            </p>
          </>
        )}
        {activeTab == "comments" && (
          <>
            <h2 className="text-[32px]">Comments</h2>
            <p className="mt-4">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Suscipit
              necessitatibus itaque dolorem maiores excepturi sint reiciendis,
              odit, porro in autem cum officia sunt? Perspiciatis soluta nemo
              neque tenetur, quis fugiat? Lorem ipsum dolor sit amet consectetur
              adipisicing elit. Earum architecto dicta rerum optio totam,
              accusamus dignissimos sunt facilis cupiditate blanditiis, quos
              voluptatibus qui neque aliquid quae eaque ut quia laborum.
            </p>
            <p className="mt-4">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Suscipit
              necessitatibus itaque dolorem maiores excepturi sint reiciendis,
              odit, porro in autem cum officia sunt? Perspiciatis soluta nemo
              neque tenetur, quis fugiat? Lorem ipsum dolor sit amet consectetur
              adipisicing elit. Earum architecto dicta rerum optio totam,
              accusamus dignissimos sunt facilis cupiditate blanditiis, quos
              voluptatibus qui neque aliquid quae eaque ut quia laborum.
            </p>
            <p className="mt-4">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Suscipit
              necessitatibus itaque dolorem maiores excepturi sint reiciendis,
              odit, porro in autem cum officia sunt? Perspiciatis soluta nemo
              neque tenetur, quis fugiat? Lorem ipsum dolor sit amet consectetur
              adipisicing elit. Earum architecto dicta rerum optio totam,
              accusamus dignissimos sunt facilis cupiditate blanditiis, quos
              voluptatibus qui neque aliquid quae eaque ut quia laborum.
            </p>
          </>
        )}
      </div>
    </div>
  );
};
