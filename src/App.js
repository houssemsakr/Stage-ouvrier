import './App.css';
import { Routes, Route } from 'react-router-dom';
import { Header,Container,Footer,Home,Clubs,Evenements,Contact,SallesActivites } from './Components/index';


function App() {
  return (
    <>
     <Header/>
      <Container/>
      <Footer/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/clubs" element={<Clubs />} />
        <Route path="/evenements" element={<Evenements />} />
        <Route path="/salles-activites" element={<SallesActivites />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App;
