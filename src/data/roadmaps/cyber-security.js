export default {
  slug: 'cyber-security',
  division: 'Cyber Security',
  title: 'Cyber Security Roadmap',
  source: {
    href: 'https://github.com/Njack-IITP/CSEC-HELLO-WORLD-2026',
    label: 'Open the bootcamp repository'
  },
  chapters: [
    {
      id: 'introduction',
      title: 'Introduction',
      content: (
        <>
          <p>
            CSEC Hello World is NJACK’s introductory bootcamp. Its Computers and Internet tracks
            build two complementary views of security, from how a program runs to how applications
            exchange and protect data.
          </p>
          <p>
            Choose the track that interests you and learn the fundamentals first. The two tracks
            come together for the bootcamp’s team project.
          </p>
        </>
      )
    },
    {
      id: 'computer-fundamentals',
      title: 'Computers and operating systems',
      content: (
        <>
          <p>
            Use a local development environment to learn how the operating system runs your
            programs. Practice navigating directories, working with files, and understanding users
            and permissions.
          </p>
          <h3>What to learn</h3>
          <ul>
            <li>Distinguish source code, compiled programs, processes, and shared libraries.</li>
            <li>Explain how a program uses stack and heap memory.</li>
            <li>Recognize why programs validate inputs, check bounds, and handle errors.</li>
            <li>Use the compiler’s warnings and a debugger to understand a program you wrote.</li>
          </ul>
        </>
      )
    },
    {
      id: 'internet-and-web',
      title: 'Internet and web fundamentals',
      content: (
        <>
          <p>
            Follow a request from a browser to a web server. Understand how DNS finds a host, how
            TCP carries data, and how HTTP represents requests and responses.
          </p>
          <h3>What to learn</h3>
          <ul>
            <li>Explain how IP addresses, ports, routers, and the transport layer fit together.</li>
            <li>
              Read the methods, headers, and status codes from a request to your own local site.
            </li>
            <li>
              Explain how HTTPS protects a connection and how session cookies maintain a login.
            </li>
            <li>Understand the purpose of browser origins and origin boundaries.</li>
          </ul>
        </>
      )
    },
    {
      id: 'defensive-practice',
      title: 'Defensive practice',
      content: (
        <>
          <p>
            Apply both tracks to a small application you control. Start by listing its entry points,
            data, and accounts and deciding who should have access to each.
          </p>
          <h3>Practice checklist</h3>
          <ul>
            <li>Validate incoming data and check authorization in server-side handlers.</li>
            <li>
              Keep credentials outside tracked files and limit access to sensitive operations.
            </li>
            <li>
              Review your own application logs to explain normal requests and failed sign-ins.
            </li>
            <li>
              Write a regression test for an access control rule and document the expected behavior.
            </li>
          </ul>
        </>
      )
    }
  ]
};
