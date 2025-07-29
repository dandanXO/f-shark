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
import { useLocation } from 'react-router-dom'
import { useRequest } from 'ahooks'
import { getResetPassword, getFeeInfo } from './api'
import dayjs from '@/utils/timeZone'
import { rechargeForOthersPermission } from '@/utils/permission'
const { VITE_PLATFORM } = import.meta.env
const MenuItem = Menu.Item
const { Text } = Typography

function Navbar({
  show,
  onClickMenuItem,
}: {
  show: boolean
  onClickMenuItem: (key: string) => void
}) {
  const [rechargeVisible, setRechargeVisible] = useState(false)
  const t = useLocale()
  const userInfo = useSelector((state: GlobalState) => state.userInfo)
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

  function onMenuItemClick(key) {
    if (key === 'logout') {
      logout()
    } else {
      setPasswordModalData({
        ...passwordModalData,
        visiable: true,
      })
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
    <Menu onClickMenuItem={onMenuItemClick}>
      <Menu.Item key="logout">
        <IconPoweroff className={styles['dropdown-icon']} />
        {t['navbar.logout']}
      </Menu.Item>
      <Menu.Item key="password">
        <IconEdit className={styles['dropdown-icon']} />
        {t['navbar.changePassword']}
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
          <div className={styles['logo-name']}>
            赢点体育代理后台
            {/* {VITE_PLATFORM} */}
            {/* {t['components.agentManagementBackground']} */}
            {/* {VITE_PLATFORM}
            {/* {t['components.agentManagementBackground']}  */}
          </div>
        </div>

        {/* <div style={{ width: '100%', overflow: 'hidden' }}>
          <Menu
            ellipsis={false}
            onClickMenuItem={onClickMenuItem}
            mode="horizontal"
            defaultSelectedKeys={[pathWithoutFirstSlash]}
            style={{ width: '100%', overflow: 'hidden' }}
          >
            <MenuItem key="agent/detail">{t['menu.agent.detail']}</MenuItem>
            <MenuItem key="agent/members">{t['menu.agent.members']}</MenuItem>
            <MenuItem key="agent/affiliate-data">
              {t['menu.agent.affiliateData']}
            </MenuItem>
            <MenuItem key="agent/recharge-withdraw">
              {t['menu.agent.rechargeWithdraw']}
            </MenuItem>
          </Menu>
        </div> */}
      </div>
      {userInfo && (
        <div>
          <ul className={styles.right}>
            <li>
              <Download />
            </li>
            <li>
              {rechargeForOthersPermission() && (
                <Button size="small" onClick={handleRecharge}>
                  {t['memberList.columns.replacement']}
                </Button>
              )}
            </li>
            <li>
              <Select
                triggerElement={<IconButton icon={<IconLanguage />} />}
                options={[
                  { label: '简体中文', value: 'zh-CN' },
                  { label: 'English', value: 'en-US' },
                  { label: '繁體中文', value: 'zh-TW' },
                  // { label: 'Tiếng Việt', value: 'vi-VN' },
                ]}
                value={lang}
                triggerProps={{
                  autoAlignPopupWidth: false,
                  autoAlignPopupMinWidth: true,
                  position: 'br',
                }}
                trigger="hover"
                onChange={(value) => {
                  console.log('change language', value)
                  setLang(value)
                  const nextLang = defaultLocale[value]
                  Message.info(`${nextLang['message.lang.tips']}${value}`)
                  localCache.setCache('lang', value)
                  window.location.reload()
                }}
              />
            </li>
            <li>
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
              {/* TODO i18n */}
            </li>

            <li>
              <Text style={{ margin: '0 10px' }} bold>
                {t['menu.user.balance']} {showBalance ? balance : '*****'}
                <IconButton
                  style={{ marginLeft: '10px' }}
                  icon={showBalance ? <IconEyeInvisible /> : <IconEye />}
                  onClick={toggleBalance}
                />
              </Text>
              {/* TODO i18n */}
            </li>
            {userInfo && (
              <li>
                <Text style={{ margin: '0 10px' }} bold>
                  {userInfo.userName}
                </Text>
                <Dropdown droplist={droplist} position="br">
                  <Avatar size={32} style={{ cursor: 'pointer' }}>
                    <IconUser />
                  </Avatar>
                </Dropdown>
              </li>
            )}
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
