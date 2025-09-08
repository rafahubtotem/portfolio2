import React from 'react';
import Layout from './components/Layout/Layout';
import Hero from './components/Hero/Hero';
import Experience from './components/Experience/Experience';
import Education from './components/Education/Education';
import Courses from './components/Courses/Courses';
import Projects from './components/Projects/Projects';
import Metrics from './components/Metrics/Metrics';
import './App.css';

function App() {
  return (
    <Layout>
      <Hero />
      <Experience />
      <Education />
      <Courses />
      <Projects />
      <Metrics />
    </Layout>
  );
}

export default App;

