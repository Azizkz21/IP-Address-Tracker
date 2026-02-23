import { useState } from "react";
import Header from "./components/Header";
import Map from "./components/Map";
import {useIpMap} from "./Hooks/useIpMap";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [endpoint, setEndpoint] = useState("84.17.50.173");
  const { position } = useIpMap(endpoint);
  return (
    <main className="grow">
      <Header
        inputValue={inputValue}
        setInputValue={setInputValue}
        setEndpoint={setEndpoint}
        position={position}
      />
      <Map lat={position.lat} lon={position.lon} />
    </main>
  );
}

export default App;
