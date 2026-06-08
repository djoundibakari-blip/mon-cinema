import{BrowserRouter,Routes,Route}from'react-router-dom';
import Navbar from'./components/Navbar';
import Toast from'./components/Toast';
import{useToast}from'./hooks/useToast';
import Home from'./pages/Home';
import Films from'./pages/Films';
import Salles from'./pages/Salles';
import Planning from'./pages/Planning';
export default function App(){
  const{toasts,toast}=useToast();
  return(
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/"         element={<Home/>}/>
        <Route path="/films"    element={<Films toast={toast}/>}/>
        <Route path="/salles"   element={<Salles toast={toast}/>}/>
        <Route path="/planning" element={<Planning toast={toast}/>}/>
      </Routes>
      <Toast toasts={toasts}/>
    </BrowserRouter>
  );
}
