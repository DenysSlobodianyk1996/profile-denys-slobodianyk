// "type" picks the link icon; "title" is the label shown on the button.
export type PersonalProjectLinkType = 'github' | 'site' | 'npm' | 'google-play'

export interface PersonalProjectLinkModel {
  type: PersonalProjectLinkType
  title: string
  href: string
}

export interface PersonalProjectModel {
  name: string
  type: string // what the project is, e.g. "PWA game + Android app"
  description: string
  skills: string[]
  links: PersonalProjectLinkModel[]
}

export interface PersonalProjectsModel {
  href: string // GitHub profile with every repository
  items: PersonalProjectModel[]
}
