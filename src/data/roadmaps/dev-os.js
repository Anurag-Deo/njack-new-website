const guides = {
  web: 'https://docs.google.com/document/d/1tU9mQ8USQZgluFVdAoKSgMkSXAYII4guCmMxBC48CQ8/edit',
  app: 'https://drive.google.com/file/d/1m_OIblmtfaHZ1EF1qjDNTa5AMoWzwTEF/view',
  xr: 'https://drive.google.com/file/d/1uPJf1n7AqvgMKZ7SjdZ8AHOflOuTfUXR/view',
  game: 'https://docs.google.com/document/d/1rhHCy8XIHHrSnsIs05PXwNplgCcS8ds7vOLEV1TUDkE/edit',
  openSource: 'https://drive.google.com/file/d/1_X9Nrq8iGWPuu3xWejcTWx6JCD-0a3Gj/view'
};

export default {
  slug: 'dev-os',
  division: 'Dev & OS',
  title: 'Development & Open Source Roadmaps',
  source: {
    href: 'https://docs.google.com/document/d/1SY5kqo0OaRjAICc_W0-xRf5EB2pFOmA984OldvHvyJQ/edit',
    label: 'Open source index'
  },
  chapters: [
    {
      id: 'introduction',
      title: 'Choose a development track',
      content: (
        <>
          <p>
            NJACK’s Dev & OS division has five learning tracks. Choose the one that fits what you
            want to build, then work toward a project you can share for feedback.
          </p>
          <p>
            Git, a terminal, and reading project documentation are useful across all five tracks.
            The Open Source chapter covers these fundamentals and how to use them on a team.
          </p>
        </>
      )
    },
    {
      id: 'web-development',
      title: 'Web development',
      content: (
        <>
          <p>
            Start with a responsive website and work toward a full-stack application you can
            contribute to with a team.
          </p>
          <h3>Learning sequence</h3>
          <ol>
            <li>
              Use Git and GitHub for version control. Practice making branches, resolving merge
              conflicts, and opening pull requests.
            </li>
            <li>
              Use semantic HTML, CSS layout, and responsive styling. Build a page with Flexbox and
              Grid.
            </li>
            <li>
              Use JavaScript to update the DOM. Fetch data with promises and <code>async</code>/
              <code>await</code> and handle loading and failure states.
            </li>
            <li>
              Build a backend in Node.js and Express. Define routes, connect a database, and
              document how to run and use the application.
            </li>
          </ol>
          <p>
            Start with <a href="https://developer.mozilla.org/en-US/">MDN</a> and{' '}
            <a href="https://learngitbranching.js.org/">Learn Git Branching</a>. The{' '}
            <a href={guides.web}>original web guide</a> has the full reading list.
          </p>
        </>
      )
    },
    {
      id: 'app-development',
      title: 'App development',
      content: (
        <>
          <p>
            Choose <a href="https://docs.flutter.dev/">Flutter</a> with Dart or{' '}
            <a href="https://docs.expo.dev/">React Native with Expo</a>. Keep the same stack through
            your first shipped app.
          </p>
          <ol>
            <li>
              Install the tools and learn the language. Run a basic app on an emulator or your
              phone.
            </li>
            <li>
              Build a multi-screen interface with layouts, navigation, forms, and reusable
              components.
            </li>
            <li>
              Add shared state, local storage, and data from an API. Handle empty results and
              offline behavior.
            </li>
            <li>Connect a backend with user accounts and persisted data.</li>
            <li>
              Polish animation and device interactions, then test and package the application.
            </li>
            <li>
              Test on a real device and document how to install the build. Explore specialization
              once you’ve shipped.
            </li>
          </ol>
          <p>
            The <a href={guides.app}>original app guide</a> has separate resources for both stacks.
          </p>
        </>
      )
    },
    {
      id: 'ar-vr',
      title: 'Augmented and virtual reality',
      content: (
        <>
          <p>
            Learn how AR, VR, and mixed reality differ, then choose{' '}
            <a href="https://learn.unity.com/">Unity</a> with C# or{' '}
            <a href="https://dev.epicgames.com/community/unreal-engine/learning">Unreal</a> for your
            first XR project.
          </p>
          <ol>
            <li>
              Build foundations in vectors, rotations, and 3D coordinate spaces. Practice the basics
              of your language or visual scripting environment.
            </li>
            <li>
              Learn the engine by composing a scene with lighting, input, physics, and interaction.
            </li>
            <li>
              Build a small 3D game before adding XR. Practice interacting with an object, moving
              through the scene, and handling feedback.
            </li>
            <li>
              Make a small AR or VR prototype and test it on your target device. Check interaction
              affordances, comfort, and performance.
            </li>
            <li>
              Choose a specialization and publish a short demo with setup instructions for your
              portfolio.
            </li>
          </ol>
          <p>
            Use the <a href={guides.xr}>original AR/VR guide</a> for the phase-by-phase resources.
          </p>
        </>
      )
    },
    {
      id: 'game-development',
      title: 'Game development',
      content: (
        <>
          <p>
            Learn by finishing small games. Start with{' '}
            <a href="https://learn.unity.com/pathway/unity-essentials">Unity</a>,{' '}
            <a href="https://docs.godotengine.org/en/stable/getting_started/step_by_step/index.html">
              Godot
            </a>
            , or <a href="https://dev.epicgames.com/community/unreal-engine/learning">Unreal</a> and
            use one engine through your first release.
          </p>
          <ol>
            <li>
              Learn your language and engine. Make a small game with controls, collisions, and a win
              or loss condition.
            </li>
            <li>Design a short game loop, playtest it, and tune the difficulty and feedback.</li>
            <li>
              Add sprites or models, animations, sound, and a clear interface. Check asset licenses
              before sharing.
            </li>
            <li>
              Explore physics, AI, or multiplayer as a new project demands them. Profile performance
              before optimizing.
            </li>
            <li>
              Package a playable build and write a short description of what you built and learned.
            </li>
          </ol>
          <p>
            The <a href={guides.game}>original game development guide</a> covers engine-specific
            exercises, optimization, publishing, and portfolios.
          </p>
        </>
      )
    },
    {
      id: 'open-source',
      title: 'Open source',
      content: (
        <>
          <p>
            Learn to work in an existing project. Read its license, contribution guide, and code of
            conduct before choosing an issue.
          </p>
          <ol>
            <li>
              Practice terminal navigation, Git branches, and pull requests. Read review comments
              and update your change.
            </li>
            <li>
              Build confidence in a club project or hackathon, then send a small upstream
              contribution with a clear reproduction or test.
            </li>
            <li>
              Learn how a project packages and ships. Try building a Docker image and running a
              multi-service project with Compose.
            </li>
            <li>
              If you want a mentored project, look at the{' '}
              <a href="https://summerofcode.withgoogle.com/">Google Summer of Code</a> and{' '}
              <a href="https://mentorship.lfx.linuxfoundation.org/">LFX Mentorship</a> programs
              after building a contribution history.
            </li>
          </ol>
          <p>
            See the <a href={guides.openSource}>original open-source guide</a> for project
            selection, infrastructure, mentorship, and engineering practices.
          </p>
        </>
      )
    }
  ]
};
