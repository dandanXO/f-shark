import { ColumnProps } from '@arco-design/web-react/es/Table'
import { Typography, Button, Tag, Message } from '@arco-design/web-react'
import { ExclusiveStatus } from './api/types'
import { replace } from 'lodash'
import { clipboard } from '@fenix/sdk'
import { IconCopy } from '@arco-design/web-react/icon'
import styles from './styles/constants.module.less'

const { Text } = Typography

export const commission_status_options = (t: { [key: string]: string }) => [
  { value: 0, label: t['table.disable'] },
  { value: 1, label: t['table.normal'] },
]

export const getSponsoredPromoteLink = (promoteLink: string) => {
  let link = replace(promoteLink, '//h5.', '//www.')
  link = replace(link, 'http://', 'https://')
  return link
}

export function getSponsoredLinksColumns(
  t: { [key: string]: string },
  callback: (record: Record<string, any>, type: string) => Promise<void>
): ColumnProps[] {
  return [
    {
      width: 100,
      title: t['sponsoredLinksTable.columns.no'],
      dataIndex: 'id',
      align: 'center',
      render: (value, item) => (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
          }}
        >
          <Text bold>{value}</Text>
          <div>
            {item.exclusiveStatus === ExclusiveStatus.ExclusiveLink && (
              <Tag color="blue">
                {t['sponsoredLinksTable.columns.exclusive']}
              </Tag>
            )}
            {item.promoteLinkEnable === 0 && (
              <Tag color="red">{t['table.disable']}</Tag>
            )}
          </div>
        </div>
      ),
    },
    {
      title: t['sponsoredLinksTable.columns.type'],
      width: 200,
      dataIndex: 'remark',
      align: 'center',
    },
    {
      title: t['sponsoredLinksTable.columns.promoteLink'],
      dataIndex: 'promoteLink',
      align: 'center',
      width: 300,
      render: (value) => {
        return (
          <p
            className={styles.copyLink}
            onClick={async () => {
              await clipboard.copyTextToClipboard(value)
              Message.success(t['links.pc.copy.success'])
            }}
          >
            {value} &nbsp;&nbsp;
            <IconCopy />
          </p>
        )
      },
    },
    {
      title: t['sponsoredLinksTable.columns.invitationCode'],
      dataIndex: 'linkCode',
      align: 'center',

      render: (value) => {
        return (
          <div>
            <Text bold>{t['sponsoredLinksTable.columns.invitationCode']}</Text>
            <div>{value}</div>
          </div>
        )
      },
    },

    {
      title: t['sponsoredLinksTable.columns.numberOfRegisteredPeople'],
      dataIndex: 'registerCount',
      align: 'center',

      render: (value) => {
        return (
          <div>
            <Text bold>
              {t['sponsoredLinksTable.columns.numberOfRegisteredPeople']}
            </Text>
            <div>{value}</div>
          </div>
        )
      },
    },
    {
      title: t['sponsoredLinksTable.columns.numberOfRechargeedPeople'],
      dataIndex: 'rechargeCount',
      align: 'center',

      render: (value) => {
        return (
          <div>
            <Text bold>
              {t['sponsoredLinksTable.columns.numberOfRechargeedPeople']}
            </Text>
            <div>{value}</div>
          </div>
        )
      },
    },
    {
      title: t['sponsoredLinksTable.columns.operate'],
      align: 'center',
      width: 250,
      render: (_value, record) => {
        return (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Button
              size="mini"
              type="text"
              style={{ marginTop: '6px', marginRight: '2px' }}
              onClick={() => {
                callback(record, 'export')
              }}
            >
              {t['sponsoredLinksTable.columns.export']}
            </Button>
            <Button
              size="mini"
              type="text"
              style={{ marginTop: '6px', marginRight: '2px' }}
              onClick={() => {
                callback(record, 'qrco')
              }}
            >
              {t['sponsoredLinksTable.columns.check']}
            </Button>
            <Button
              type="text"
              style={{
                marginTop: '6px',
                marginBottom: '6px',
                marginRight: '2px',
              }}
              size="mini"
              onClick={() => {
                callback(record, 'edit')
              }}
            >
              {t['sponsoredLinksTable.columns.edit']}
            </Button>
          </div>
        )
      },
    },
  ]
}
