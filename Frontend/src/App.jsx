import Header from "./components/header";
import Navbar from "./components/navbar";
import MainSection from "./components/MainSection";
import Chatbot from "./components/chatbot";
import ImportantNews from "./importantNews";
import Vision from "./vision";
import CardTab from "./components/cardTab";
import InstituteReg from "./components/instituteReg";
import Footer from "./components/footer";

import "./App.css";


function App() {
  return (
    <div className="homepage">
      
    <Header />
    <Navbar />
    <MainSection/>
    <Chatbot/>
    <ImportantNews/>
    <Vision/>
    <CardTab/>
    <InstituteReg/>
    <Footer/>

    </div>
  );
}

export default App;
