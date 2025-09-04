import React, {
  useCallback,
  useMemo,
  useContext,
  useEffect,
  useState,
} from 'react'
import {
  Avatar,
  Select,
  Dropdown,
  Menu,
  Message,
  Button,
  Typography,
  Space,
} from '@arco-design/web-react'
import {
  IconLanguage,
  IconNotification,
  IconSettings,
  IconPoweroff,
  IconUser,
  IconEye,
  IconEyeInvisible,
  IconEdit,
  IconCustomerService,
  IconSave,
  IconBook,
  IconSelectAll,
  IconSend,
  IconDownload,
  IconSafe,
  IconExport,
} from '@arco-design/web-react/icon'
import { useSelector, useDispatch } from 'react-redux'
import { GlobalState } from '@/store'
import { GlobalContext } from '@/context'
import useLocale from '@/utils/useLocale'
import logo from '@/assets/ab_logo.png'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import MessageBox from '@/components/MessageBox'
import IconButton from './IconButton'
import Settings from '../Settings'
import styles from './style/index.module.less'
import defaultLocale from '@/locale'
import Download from '@/components/Download'
import useStorage from '@/utils/useStorage'
import RechargeModal from '../Recharge'
import PasswordModal, { PasswordModalProps } from './password-modal'
import useForm from '@arco-design/web-react/es/Form/useForm'
import { useLocation, useHistory } from 'react-router-dom'
import { useRequest } from 'ahooks'
import { getResetPassword, getFeeInfo } from './api'
import dayjs from '@/utils/timeZone'
import { rechargeForOthersPermission } from '@/utils/permission'
import { IRoute } from '@/routes'
import ChatwootWidget from '../Chatwoot'
import { PersonalCenterEnum } from '@/pages/agent/personal-center/constants'
const { VITE_PLATFORM } = import.meta.env
const MenuItem = Menu.Item
const { Text } = Typography

function Navbar({
  show,
  onClickMenuItem,
  routes,
  locale,
  selectedKeys,
  openKeys,
  onOpenKeysChange,
}: {
  show: boolean
  onClickMenuItem: (key: string) => void
  routes: IRoute[]
  locale: any
  selectedKeys: string[]
  openKeys: string[]
  onOpenKeysChange: (keys: string[]) => void
}) {
  const history = useHistory()
  const [rechargeVisible, setRechargeVisible] = useState(false)
  const t = useLocale()
  const userInfo = useSelector((state: GlobalState) => state.userInfo)
  // 获取store数据
  const initTab = useSelector((state: GlobalState) => state.initTab)

  const dispatch = useDispatch()

  const [userStorage, setUser] = useStorage('user')
  const [_, setUserStatus] = useStorage('userStatus')
  const { setLang, lang, balance, refreshBalance } = useContext(GlobalContext)
  const [showBalance, setShowBalance] = useState(false)
  const [passwordModalData, setPasswordModalData] =
    useState<PasswordModalProps | null>()
  const [passwordModalForm] = useForm()
  const toggleBalance = () => setShowBalance(!showBalance)
  const { data: feeInfo, refresh } = useRequest(async () => {
    const { data } = await getFeeInfo()
    return data
  })

  function logout() {
    setUserStatus('logout')
    localCache.clearCache(['lang', 'login', 'endpoint'])

    window.location.href = '/login?_=' + new Date().getTime()
  }

  // 处理跳转个人中心
  const onGoPage = (key) => {
    dispatch({
      type: 'update-personal-center-tab',
      payload: {
        initTab: key,
      },
    })
    // 如果选中的当前不是个人中心就push到当前页面
    if (path !== '/agent/personal-center') {
      history.push('/agent/personal-center')
    }
  }

  // 重命名内部函数以避免混淆
  function onUserMenuItemClick(key) {
    switch (key) {
      case 'profile':
        onGoPage(PersonalCenterEnum.Material)
        break
      case 'account':
        onGoPage(PersonalCenterEnum.Account)
        break
      case 'fundDetail':
        onGoPage(PersonalCenterEnum.FundDetails)
        break
      case 'safeCenter':
        onGoPage(PersonalCenterEnum.SecurityCenter)
        break
      case 'service':
        ChatwootWidget.handleChatwoot()
        break
      case 'message':
        onGoPage(PersonalCenterEnum.Mail)
        break
      case 'download':
        // window.location.href = `/agent/personal-center/download`
        // 打开下载弹窗
        break
      case 'logout':
        logout()
        break
      default:
        break
    }
  }

  useEffect(() => {
    if (userStorage) {
      const user = JSON.parse(userStorage)
      refreshBalance()
      dispatch({
        type: 'update-userInfo',
        payload: {
          userInfo: {
            ...userInfo,
            ...user,
          },
        },
      })
    }
  }, [userStorage])

  const droplist = (
    <Menu onClickMenuItem={onUserMenuItemClick}>
      <Menu.Item key="profile">
        <IconUser className={styles['dropdown-icon']} />
        {t['navbar.profileSettings']}
      </Menu.Item>
      <Menu.Item key="account">
        <IconSave className={styles['dropdown-icon']} />
        {t['navbar.account']}
      </Menu.Item>
      <Menu.Item key="fundDetail">
        <IconSelectAll className={styles['dropdown-icon']} />
        {t['navbar.fundDetail']}
      </Menu.Item>
      <Menu.Item key="safeCenter">
        <IconSafe className={styles['dropdown-icon']} />
        {t['navbar.safeCenter']}
      </Menu.Item>
      <Menu.Item key="service">
        <IconCustomerService className={styles['dropdown-icon']} />
        {t['navbar.service']}
      </Menu.Item>
      <Menu.Item key="message">
        <IconSend className={styles['dropdown-icon']} />
        {t['navbar.message']}
      </Menu.Item>
      <Menu.Item key="download">
        <IconDownload className={styles['dropdown-icon']} />
        {t['navbar.download']}
      </Menu.Item>
      <Menu.Item key="logout">
        <IconExport className={styles['dropdown-icon']} />
        {t['navbar.logout']}
      </Menu.Item>
    </Menu>
  )
  const location = useLocation()
  const path = location.pathname

  const pathWithoutFirstSlash = useMemo(() => {
    if (path === '/') {
      return 'agent/detail'
    } else {
      return path.startsWith('/') ? path.substring(1) : path
    }
  }, [path])

  // 关闭密码弹窗
  const handlePasswordCancelModal = useCallback(() => {
    setPasswordModalData({
      ...passwordModalData,
      visiable: false,
    })
    passwordModalForm.resetFields()
  }, [passwordModalData, passwordModalForm])

  // 提交密码弹窗
  const handlePasswordSubmitModal = useCallback(async () => {
    const res = await passwordModalForm.validate()
    console.log(res)

    if (res.newPwd !== res.confirmNewPwd) {
      Message.error(t['navbar.inconsistentPassword'])
      return
    }

    const { data: isSuccess } = await getResetPassword({
      oldPwd: res.oldPwd,
      newPwd: res.newPwd,
    })
    if (isSuccess) {
      Message.success(t['message.successfullyModified'])
      logout()
    } else {
      Message.error(t['navbar.existingPasswordIncorrect'])
    }
  }, [handlePasswordCancelModal, passwordModalForm, t])

  // 代充弹窗
  const handleRecharge = () => {
    setRechargeVisible(true)
  }

  // 渲染导航菜单项
  const renderNavMenuItems = () => {
    return routes.map((route) => (
      <MenuItem key={route.key}>{locale[route.name] || route.name}</MenuItem>
    ))
  }

  if (!show) {
    return (
      <div className={styles['fixed-settings']}>
        <Settings
          trigger={
            <Button icon={<IconSettings />} type="primary" size="large" />
          }
        />
      </div>
    )
  }

  return (
    <div className={styles.navbar}>
      <div className={styles.left}>
        <div className={styles.logo}>
          <img
            src={logo}
            alt="Logo"
            style={{ width: '54px', height: '28px' }}
          />
          <div className={styles['logo-name']}>赢点体育代理后台</div>
        </div>

        {/* 在logo名称后面添加导航菜单 */}
        <div style={{ marginLeft: '40px', flex: 1 }}>
          <Menu
            mode="horizontal"
            selectedKeys={selectedKeys}
            openKeys={openKeys}
            onClickMenuItem={onClickMenuItem}
            onClickSubMenu={(_, openKeys) => {
              onOpenKeysChange(openKeys)
            }}
            style={{
              border: 'none',
              backgroundColor: 'transparent',
              fontSize: '14px',
            }}
          >
            {renderNavMenuItems()}
          </Menu>
        </div>
      </div>
      {userInfo && (
        <div>
          <ul className={styles.right}>
            <li>
              <Download />
            </li>
            {userInfo && (
              <li>
                <Dropdown droplist={droplist} position="br">
                  <Space style={{ cursor: 'pointer' }}>
                    <Text style={{ margin: '0 10px' }} bold>
                      {userInfo.userName}
                    </Text>
                    <Avatar size={32}>
                      <IconUser />
                    </Avatar>
                  </Space>
                </Dropdown>
              </li>
            )}
            <li>
              {rechargeForOthersPermission() && (
                <Button type="primary" size="small" onClick={handleRecharge}>
                  {t['memberList.columns.replacement']}
                </Button>
              )}
            </li>
            {/* <li>
              <MessageBox>
                <IconButton icon={<IconNotification />} />
              </MessageBox>
            </li>

            <li>
              <Text style={{ margin: '0 10px' }} bold>
                <div>
                  {' '}
                  {t['menu.user.experience']}:
                  {feeInfo?.balance?.toLocaleString()}
                </div>
                <div>
                  {' '}
                  {t['menu.user.failureTime']}:
                  {dayjs(feeInfo?.expirationTime).format('YYYY-MM-DD')}
                </div>
              </Text>
            </li> */}

            {/* <li>
              <Text style={{ margin: '0 10px' }} bold>
                {t['menu.user.balance']} {showBalance ? balance : '*****'}
                <IconButton
                  style={{ marginLeft: '10px' }}
                  icon={showBalance ? <IconEyeInvisible /> : <IconEye />}
                  onClick={toggleBalance}
                />
              </Text>
            </li> */}
          </ul>
        </div>
      )}
      {rechargeVisible && (
        <RechargeModal
          visible={rechargeVisible}
          setVisible={setRechargeVisible}
        ></RechargeModal>
      )}
      <PasswordModal
        form={passwordModalForm}
        {...passwordModalData}
        onSubmitModal={handlePasswordSubmitModal}
        onCancelModal={handlePasswordCancelModal}
      />
    </div>
  )
}

export default Navbar
