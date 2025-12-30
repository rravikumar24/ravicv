import SectionTitle from "./SectionTitle";

export default function Skills() {
  return (
    <div className="section">
      <SectionTitle title="Skill Summary" />
      <ul className="small mt-2 list-disc ml-6">
        <li>
          <strong>Front-End :</strong>  Next.js, React.js, HTML5, CSS3, Sass, JavaScript (ES6+),
          TypeScript, jQuery, Axios
        </li>
        <li>
          <strong>UI Libraries :</strong> TailwindCSS, Bootstrap, Chakra UI, Material UI
        </li>
        <li>
          <strong>State Mgmt :</strong> Context API, Redux Toolkit
        </li>
        <li>
          <strong>Back-End :</strong> Node.js, Express.js, REST APIs
        </li>
        <li>
          <strong>Database & Services :</strong> MongoDB, Supabase
        </li>
        <li>
          <strong>Tools :</strong> Figma, Git, GitHub, Jira
        </li>
        <li>
          <strong>Hosting :</strong> Cpanel, Hpanel, Vercel
        </li>
        <li>
          <strong>Performance :</strong> SSR, caching, lazy loading
        </li>
      </ul>
    </div>
  );
}
