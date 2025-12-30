import Header from '@/components/Header';
import Summary from '@/components/Summary';
import Skills from '@/components/Skills';
import Achievements from '@/components/Achievements';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Education from '@/components/Education';

export default function Page() {
  return (
    <div className="flex justify-center px-4">
      <div id="resume-root" className="resume-container print-area bg-white dark:bg-gray-800 transition-colors">
        <Header />
        <Summary />
        <Skills />
        <Achievements />
        <Experience />
        <Projects />
        <Education />
        <p className="mt-8 text-sm">
          <strong>Declaration:</strong> I hereby declare that the above information is true to the best of my knowledge.
        </p>
      </div>
    </div>
  );
}
