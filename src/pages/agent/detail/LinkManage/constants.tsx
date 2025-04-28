import { ColumnProps } from '@arco-design/web-react/es/Table'
import { Typography, Button, Tag, Message } from '@arco-design/web-react'
import { ExclusiveStatus } from '../api/types'
import { replace } from 'lodash'
import { clipboard } from '@fenix/sdk'
import { IconCopy } from '@arco-design/web-react/icon'
import styles from './styles/constants.module.less'
import React from 'react'

const { Text } = Typography

// export const recentDays = [
//   { key: '3days', title: '近3天' },
//   { key: '7days', title: '近7天' },
//   { key: '30days', title: '近30天' },
// ] as const

export const commission_status_options = (t: { [key: string]: string }) => [
  { value: 0, label: t['table.disable'] },
  { value: 1, label: t['table.normal'] },
]

const bodyCellStyle = {
  borderTop: '10px solid white',
  borderBottom: '10px solid white',
  borderLeft: 'none',
  borderRight: 'none',
}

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
      width: 50,
      title: t['sponsoredLinksTable.columns.no'],
      dataIndex: 'id',
      align: 'center',
      bodyCellStyle,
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
      bodyCellStyle,
      render: (value, item) => {
        //  const linkPC = getSponsoredPromoteLink(item.promoteLink)

        return (
          <div>
            <div>{value}</div>
            {/* 只生成一个 www 的推广链接 */}
            {/* <p
              className={styles.copyLink}
              onClick={async () => {
                await clipboard.copyTextToClipboard(item.promoteLink)
                Message.success(t['links.h5.copy.success'])
              }}
            >
              {item.promoteLink}
            </p> */}
            <p
              className={styles.copyLink}
              onClick={async () => {
                await clipboard.copyTextToClipboard(item.promoteLink)
                Message.success(t['links.pc.copy.success'])
              }}
            >
              {item.promoteLink} &nbsp;&nbsp;
              <IconCopy />
            </p>
          </div>
        )
      },
    },

    {
      title: t['sponsoredLinksTable.columns.invitationCode'],
      dataIndex: 'linkCode',
      align: 'center',
      bodyCellStyle: {
        ...bodyCellStyle,
        padding: 0,
      },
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
      bodyCellStyle: {
        ...bodyCellStyle,
        padding: 0,
      },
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
      bodyCellStyle: {
        ...bodyCellStyle,
        padding: 0,
      },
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
      width: 100,
      render: (_value, record) => {
        return (
          <div>
            <div>
              <Button
                size="mini"
                type="outline"
                style={{ marginTop: '6px', marginRight: '2px' }}
                onClick={() => {
                  callback(record, 'qrco')
                }}
              >
                {t['menu.manage.qrCode']}
              </Button>
            </div>
            <div>
              <Button
                size="mini"
                type="outline"
                style={{ marginTop: '6px', marginRight: '2px' }}
                onClick={() => {
                  callback(record, 'export')
                }}
              >
                {t['table.export']}
              </Button>
            </div>
            <div>
              <Button
                type="outline"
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
                {t['menu.manage.modify']}
              </Button>
            </div>
          </div>
        )
      },

      bodyCellStyle: {
        ...bodyCellStyle,
        padding: 0,
      },
    },
  ]
}
