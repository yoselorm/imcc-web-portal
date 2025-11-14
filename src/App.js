import React from 'react'
import { Route, Routes } from "react-router-dom";
import SuperAdminPortal from "./pages/SuperAdminPortal";


function App() {
  return (
    <Routes>
      <Route path='/' element={<SuperAdminPortal />} />
    </Routes>
  );
}

export default App;
