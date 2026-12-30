import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Routes, Route } from 'react-router';
import Layout from './components/Layout/Layout.jsx';
import SitesList from './components/SitesList/SitesList.jsx'
import SiteDetails from './components/SiteDetails/SiteDetails.jsx'
import NotFound from './components/NotFound/NotFound.jsx';

function App({ mode, onToggleMode }) {

  return (
    <>
    <Routes>
      <Route path="/" element={<Layout mode={mode} onToggleMode={onToggleMode}/>}>
        <Route path="sites" element={<SitesList/>}/>
        <Route path="sites/:id" element={<SiteDetails/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Route>
    </Routes>
    </>
  );
}

export default App;
