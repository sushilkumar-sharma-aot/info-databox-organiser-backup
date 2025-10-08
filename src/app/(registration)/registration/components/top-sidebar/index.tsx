import React from "react";
import ProgressBar from "../progress-steps";
import Image from "next/image";
import Link from "next/link";

function TopBar({
  currentStep,
  show,
  link,
}: {
  currentStep: number;
  show: boolean;
  link: string;
}) {
  const totalSteps = 3;
  return (
    <div className="w-[70vw] mx-auto">
      <div className="flex align-top">
        {show && (
          <Link className="mt-5" href={link}>
            <Image
              src={"/images/icons/left-arrow.svg"}
              alt="left-arrow"
              width={30}
              height={30}
            />
          </Link>
        )}
        <Image
          className="mx-auto my-7"
          src={"/images/logos/infoDatabox-logo.svg"}
          height={300}
          width={300}
          alt={"info-logo"}
        />
      </div>
      <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />
    </div>
  );
}

export default TopBar;
