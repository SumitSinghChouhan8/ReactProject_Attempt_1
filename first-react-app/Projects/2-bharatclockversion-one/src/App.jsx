import "./App.css";
import ClockSlogan from "./components/Clockslogan";
import Clockheading from "./components/ClockHeading";
import CurrentDateTime from "./components/CurrentDateTime";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <center>
      <Clockheading></Clockheading>
      <ClockSlogan></ClockSlogan>
      <CurrentDateTime />
    </center>
  );
}

export default App;
