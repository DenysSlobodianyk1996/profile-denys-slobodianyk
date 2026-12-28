import type { NavigationItemModel } from '@/models'

export const NAVIGATION_ITEMS: NavigationItemModel[] = [
  {
    id: 'personal-info',
    title: 'personalInfo.title',
    shortTitle: 'personalInfo.shortTitle',
    path: '/',
    icon: 'mdi-account-tie',
  },
  {
    id: 'skills',
    title: 'skills.title',
    shortTitle: 'skills.title',
    path: '/skills',
    icon: 'mdi-network-pos',
  },
  {
    id: 'work-timeline',
    title: 'workTimeline.title',
    shortTitle: 'workTimeline.shortTitle',
    path: '/work-timeline',
    icon: 'mdi-account-group',
  },
  {
    id: 'personal-projects',
    title: 'personalProjects.title',
    shortTitle: 'personalProjects.shortTitle',
    path: '/projects',
    icon: 'mdi-rocket-launch-outline',
  },
]
