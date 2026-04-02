import {Toaster,} from 'sonner'; //Toaster để tạo thôgn báo popup
import {BrowserRouter, Route, Routes} from 'react-router'
import HomePage from './pages/HomePage';
import NotFound from './pages/NotFound';

function App() {


  return( 
    <>
      <Toaster richColors/>
      
      <BrowserRouter>
          <Routes>
            <Route
            path="/"
            element={<HomePage />}
            />

            <Route
            path="*"
            element={<NotFound />}
            />
          </Routes>
      </BrowserRouter>
    </>
  );
}

export default App
