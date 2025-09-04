import Material from './material'
import Account from './account'
import SecurityCenter from './securityCenter'
import Mail from './mail'
import FundDetails from './fundDetails'

// tab
export const MaintainTags = (t: { [key: string]: string }) => [
  {
    key: 'material',
    title: t['personalCenter.tab.material'],
    content: <Material />,
  },
  {
    key: 'account',
    title: t['personalCenter.tab.account'],
    content: <Account />,
  },
  {
    key: 'fundDetails',
    title: t['personalCenter.tab.fundDetails'],
    content: <FundDetails />,
  },
  {
    key: 'securityCenter',
    title: t['personalCenter.tab.securityCenter'],
    content: <SecurityCenter />,
  },
  {
    key: 'mail',
    title: t['personalCenter.tab.mail'],
    content: <Mail />,
  },
]

export enum PersonalCenterEnum {
  Material = 'material',
  Account = 'account',
  FundDetails = 'fundDetails',
  SecurityCenter = 'securityCenter',
  Mail = 'mail',
}
