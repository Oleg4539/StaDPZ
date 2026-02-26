import { useState } from "react";
import Layout from "./components/Layout";
import StartPage from "./pages/StartPage";
import GamePage from "./pages/GamePage";
import ResultPage from "./pages/ResultPage";

function App() {
  const [page, setPage] = useState("start");

  return (
    <Layout>
      {page === "start" && <StartPage setPage={setPage} />}
      {page === "game" && <GamePage setPage={setPage} />}
      {page === "result" && <ResultPage setPage={setPage} />}
    </Layout>
  );
}

export default App;