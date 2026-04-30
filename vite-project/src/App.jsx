import Api from "./components/Api";
import NaavBar from "./components/NaavBar";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

const App = () => {
  return (
    <div className="app-root">
      <NaavBar />
      <Api />
    </div>
  )
}

export default App
