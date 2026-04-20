import "./App.css";
import { Button } from  "./components/Button.jsx";
import { Alert } from "./components/Alert.jsx";


function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        <Button variant="primary" buttonText="Large"></Button>
        <Button variant="secondary" buttonText="Large"></Button>
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert variant="red">This is error alert box</Alert>
        <Alert variant="orange">This is warning alert box</Alert>
        <Alert variant="yellow">This is info alert box</Alert>
        <Alert variant="green">This is success alert box</Alert>
      </div>
    </div>
  );
}

export default App;
