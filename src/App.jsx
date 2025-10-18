import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.jsx";
import Popup from "./components/Popup/Popup.jsx";
import Home from "./pages/Home.jsx";
import ScrollToTopButton from "./components/Shared/ScrollToTopButton.jsx";
import AOS from "aos";
import "aos/dist/aos.css";

const App = () => {
  const [orderPopup, setOrderPopup] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState("");

  const handleOrderPopup = () => {
    setOrderPopup(!orderPopup);
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term.toLowerCase());
  };

  // AOS
  React.useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
      offset: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200 overflow-hidden">
      <Navbar
        handleOrderPopup={handleOrderPopup}
        onSearchChange={handleSearchChange}
      />
      <Routes>
        <Route
          path="/"
          element={
            <Home handleOrderPopup={handleOrderPopup} searchTerm={searchTerm} />
          }
        />
      </Routes>
      <Popup orderPopup={orderPopup} handleOrderPopup={handleOrderPopup} />

      {/* ScrollToTopButton */}
      <ScrollToTopButton />
    </div>
  );
};

export default App;
