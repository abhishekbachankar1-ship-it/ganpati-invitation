import { useState } from "react";
import "./OpeningScreen.css";
import door from "../assets/door.jpg";

export default function OpeningScreen({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const openDoors = () => {
    if (!isOpening) setIsOpening(true);
  };

  return (
    <div
      className={`opening-screen ${isOpening ? "is-opening" : ""}`}
      onClick={openDoors}
      role="button"
      tabIndex={0}
      aria-label="Open invitation"
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") openDoors();
      }}
    >
      <div className="door-stage" aria-hidden="true">
        <div className="door-half door-left">
          <div className="door-face" style={{ backgroundImage: `url(${door})` }} />
        </div>
        <div className="door-half door-right">
          <div className="door-face" style={{ backgroundImage: `url(${door})` }} />
        </div>
      </div>

      <div
        className="overlay"
        onAnimationEnd={(event) => {
          if (isOpening && event.animationName === "hidePrompt") onOpen();
        }}
      >
        <div className="gold-button">
          <h2>॥ गणेशाय नमः ॥</h2>
          <p>Tap To Open</p>
        </div>
      </div>
    </div>
  );
}
