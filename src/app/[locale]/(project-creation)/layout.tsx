import React, { ReactNode } from "react";

// Component imports

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="w-full bg-primary/5 pt-4">
      <div className="container mx-auto">{children}</div>
    </div>
  );
};

export default layout;
