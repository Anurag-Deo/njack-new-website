import cp from './cp';
import cyberSecurity from './cyber-security';
import devOS from './dev-os';
import ml from './ml';

const roadmaps = Object.fromEntries(
  [cp, cyberSecurity, devOS, ml].map((roadmap) => [roadmap.slug, roadmap])
);

export default roadmaps;
