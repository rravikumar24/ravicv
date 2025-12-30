'use client';
import { useEffect, useState } from 'react';
export default function ThemeToggle(){
  const [theme, setTheme] = useState('light');
  useEffect(()=>{
    const saved = localStorage.getItem('theme');
    if(saved){ setTheme(saved); document.documentElement.classList.toggle('dark', saved==='dark'); }
    else{
      const prefers = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      if(prefers){ setTheme('dark'); document.documentElement.classList.add('dark'); }
    }
  },[]);
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
    document.documentElement.classList.toggle('dark', next==='dark');
  };
  return (<button onClick={toggle} className="px-3 py-2 border rounded-md">{theme==='dark'?'Light':'Dark'}</button>);
}
