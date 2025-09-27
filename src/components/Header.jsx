import { useEffect } from 'react';
import { useState } from 'react';
import reactImg from '../assets/react-core-concepts.png'

export default function Header() {
  const [conceptWord, setConceptWord] = useState(null);

  const Names = [
    "Core",
    "Crucial",
    "Fundamental"
    ];

  useEffect(() => {

    const nameIndex = Math.floor(Math.random() * Names.length);
  
    setConceptWord(Names[nameIndex]);

  }, [])
  
  return (
    
    <header>
      <img src={reactImg} alt="Stylized atom" />
      <h1>React Essentials</h1>
      <p>
        {conceptWord} React concepts you will need for almost any app you are
        going to build!
      </p>
    </header>
  )
}