import { Routes, Route, Link } from 'react-router-dom';
import { DialogProvider } from './components/DialogContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Dialog from './components/Dialog';
import HomeContent from './modules/HomeContent';
import { LearningProvider } from './modules/v6/LearningContext';
function Home() { return <DialogProvider><LearningProvider><Header /><HomeContent /><Footer /><Dialog /></LearningProvider></DialogProvider>; }
function NotFound() { return <main><section><h1>Page not found</h1><Link to="/">Return home</Link></section></main>; }
export default function App() { return <Routes><Route path="/" element={<Home />} /><Route path="*" element={<NotFound />} /></Routes>; }
