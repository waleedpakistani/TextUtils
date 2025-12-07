import "./App.css";
import Navbar from "./components/Navbar";
import TextForm from "./components/Textform";
import Alert from "./components/Alert";

function App() {
  return (
    <>
      <Navbar title="TextUtils" />
      <Alert alert="This is alert" />
      <div className="container">
        <TextForm heading="Enter your text to analyze and below" />
      </div>
    </>
  );
}

export default App;
