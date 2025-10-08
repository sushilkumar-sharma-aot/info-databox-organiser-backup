import React from "react";

const MaxWidthContainer = (props: { children: React.ReactNode }) => {
  return (
    <div className="mx-auto max-w-[1400px] lg:px-10 lg:py-15 md:px-10 md:py-15 p-3">
      {props.children}
    </div>
  );
};

export default MaxWidthContainer;
