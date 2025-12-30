import SectionTitle from "./SectionTitle";

export default function Projects() {
  return (
    
    <>
    
    <div className="page-break" />
    <div className="section project-block">
      <SectionTitle title="Projects" />

      {/* Project 1 */}
      <div className="mt-3">
        <div>
          <span className="date-right">Next.js</span>
          <h4 className="font-bold">BYLD Group</h4>
        </div>
        <ul className="small mt-2 list-disc ml-6">
          <li>Developed a high-performance corporate website using SSR.</li>
          <li>
            Link:{" "}
            <a
              href="https://byldgroup.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              byldgroup.com
            </a>
          </li>
        </ul>
      </div>

      {/* Project 2 */}
      <div className="mt-4">
        <div>
          <span className="date-right">Next.js</span>
          <h4 className="font-bold">Yoma Technologies</h4>
        </div>
        <ul className="small mt-2 list-disc ml-6">
          <li>Built responsive, mobile-first website with Node.js APIs.</li>
          <li>
            Link:{" "}
            <a
              href="https://www.yomatechnologies.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              yomatechnologies.in
            </a>
          </li>
        </ul>
      </div>

      {/* Project 3 */}
      <div className="mt-4">
        <div>
          <span className="date-right">HTML, Bootstrap 5</span>
          <h4 className="font-bold">BGV – Roles UI</h4>
        </div>
        <ul className="small mt-2 list-disc ml-6">
          <li>Designed role-based background verification UI using Bootstrap 5.</li>
          <li>Focused on clean layout, responsiveness, and usability.</li>
          <li>
            Link:{" "}
            <a
              href="https://ui.proanto.com/bgv/BGV_UI/BGV_ROLES.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project
            </a>
          </li>
        </ul>
      </div>

      {/* Project 4 */}
      <div className="mt-4">
        <div>
          <span className="date-right">HTML, Bootstrap 5</span>
          <h4 className="font-bold">LMS – Login UI</h4>
        </div>
        <ul className="small mt-2 list-disc ml-6">
          <li>Created LMS login interface using Bootstrap 5.</li>
          <li>Ensured mobile-first design and cross-browser compatibility.</li>
          <li>
            Link:{" "}
            <a
              href="https://ui.proanto.com/lms/UI/LMS-logins.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project
            </a>
          </li>
        </ul>
      </div>

      {/* Project 5 — LoveInStore */}
      <div className="mt-4">
        <div>
          <span className="date-right">HTML, CSS, JavaScript, PHP</span>
          <h4 className="font-bold">LoveInStore</h4>
        </div>
        <ul className="small mt-2 list-disc ml-6">
        <li>
          Contributed to end-to-end
          UI development using HTML, CSS, JavaScript, and PHP.
        </li>
        <li>
          Developed responsive page layouts, interactive UI modules, and optimized
          front-end <br /> performance to improve user experience and page load time.
        </li>

          <li>
            Link:{" "}
            <a
              href="https://loveinstore.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              loveinstore.com
            </a>
          </li>
        </ul>
      </div>
    </div>
    </>
  );
}
