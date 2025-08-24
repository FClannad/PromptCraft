import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import App from './App';
import About from './pages/About';


function Root() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<App />}>
                    <Route path="about" element={<About />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default Root;