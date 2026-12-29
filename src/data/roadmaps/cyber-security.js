const repository = 'https://github.com/Njack-IITP/CSEC-HELLO-WORLD-2026';

export default {
  slug: 'cyber-security',
  division: 'Cyber Security',
  title: 'CSEC Hello World 2026',
  source: { href: repository, label: 'Open the bootcamp repository' },
  chapters: [
    {
      id: 'introduction',
      title: 'Introduction',
      content: (
        <>
          <p>
            NJACK’s seven-day cybersecurity bootcamp for IIT Patna freshers has two parallel tracks,
            Computers and Internet. On the final day, learners pair with someone from the other
            track for a joint capstone.
          </p>
          <p>
            The <a href={repository}>original CSEC Hello World repository</a> is the starting point
            for both tracks.
          </p>
        </>
      )
    },
    {
      id: 'computer-fundamentals',
      title: 'Computers track',
      content: (
        <p>
          The Computers track covers how programs become binaries, how memory and the stack work,
          and the fundamentals of reverse engineering. Its materials are under{' '}
          <strong>Computers</strong> in the original repository.
        </p>
      )
    },
    {
      id: 'internet-and-web',
      title: 'Internet track',
      content: (
        <p>
          The Internet track covers how the web works, networking, web security, and digital
          forensics. Its materials are under <strong>Internet</strong> in the original repository.
        </p>
      )
    },
    {
      id: 'bootcamp-format',
      title: 'Bootcamp format',
      content: (
        <>
          <p>
            The bootcamp paired a short walkthrough with a daily challenge. The repository also
            contains the event timeline, submission guide, and platform setup details.
          </p>
          <p>
            The original setup calls for a Linux environment, browser, and terminal. It also
            describes macOS alternatives for both tracks.
          </p>
        </>
      )
    }
  ]
};
