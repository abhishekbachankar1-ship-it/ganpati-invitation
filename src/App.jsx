import { useState } from "react";
import OpeningScreen from "./components/OpeningScreen";
import Home from "./components/Home";
import bg from "./assets/background.jpeg";
import Invitation from "./components/invitation";
import Schedule from "./components/Schedule";
import Family from "./components/Family";
import Location from "./components/Location";


function App() {
  const [opened, setOpened] = useState(false);

  return (
  <div
    className="min-h-screen bg-cover bg-center bg-fixed"
    style={{ backgroundImage: `url(${bg})` }}
  >
    {!opened ? (
      <OpeningScreen onOpen={() => setOpened(true)} />
    ) : (
      <>
        <>
  <Home />
<Invitation />
<Schedule />
<Location/>
</>
      </>
    )}
  </div>
);
}

export default App;