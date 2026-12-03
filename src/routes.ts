export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/dashboard', label: 'Dashboard', pageFile: 'DashboardPage' },
  { path: '/case/:id', label: 'Case Study', pageFile: 'CaseStudyPage' },
  { path: '/cases/:id', label: 'Case Study', pageFile: 'CaseStudyPage' },
];
