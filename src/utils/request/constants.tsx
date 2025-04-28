// C端是3開頭 管理後台是M開頭
export enum ErrorCode {
  Success = 0,
  UserPasswordError = 3002, //重設密碼時，密碼輸入錯誤
  UserNotExist = 3014,
  TokenExpired = 3040,
  LoginErrorLimit = 3046,
  UserKickedOut = 3060,
  UserNamePasswordWrong = 3074, //登入頁，密碼輸入錯誤
  TokenExpiredM = 4006,
  UserKickedOutM = 4024,
}

//以下為C端狀態碼的定義，有需要再補進enum裡面

/*
USER_LOCKING(3000, "帐号已被锁定"),
CLIENT_UNKNOWN(3001, "unknown"),
USER_PASSWORD_ERROR(3002, "帐号密码错误"),
USER_NAME_EXIST(3004, "用户名已存在"),
MOBILE_ERROR(3006, "手机号格式错误"),
EMAIL_ERROR(3008, "邮箱格式错误"),
USERNAME_ERROR(3010, "用户名格式错误"),
MOBILE_EXIST(3012, "手机号码已经存在"),
USER_NOT_EXIST(3014, "用户不存在"),
IMAGE_UPLOAD_FAILED(3016, "图片上送失败"),
FILE_UPLOAD_NOT_NULL(3018, "上传的文件不能为空"),
VALITATE_EXPIRED(3020, "验证已过期，请重新尝试并在10分钟内完成密码重置。"),
USER_NOT_BIND_EMALI(3022, "用户未绑定邮箱"),
USER_NOT_BIND_MOBILE(3024, "用户未绑定手机号"),
FREQUENCY_VALIDATE_FAIL(3026, "发送验证码频率偏高，请稍后再试"),
VALIDATE_CODE_ERROR(3032, "验证码错误"),
ALREADY_HAVE_EMAIL(3034, "已绑定邮箱"),
EMAIL_HAS_BOUND(3036, "该邮箱已被绑定"),
IMG_CODE_ERROR(3038, "行为验证错误"),
TOKEN_EXPIRED(3040, "token失效"),
REGISTER_ERROR_LIMIT(3042, "失败6次限制"),
LOGIN_ERROR_LIMIT(3046, "失败3次限制"),
PASSWORD_SAME_WRONG(3048, "新密码不能和旧密码一致"),
NAME_PASSWORD_SAME_WRONG(3050, "用户名密码不能相同"),
BLACKLIST_RISK(3052, "黑名单风控"),
USER_LEVEL_RISK(3054, "用户层级风控"),
FILE_FORMAT_ERROR(3056, "文件格式不正确"),
FILE_TOO_LARGE(3058, "文件过大"),
USER_KICKED_OUT(3060, "用户被踢出"),
BIRTHDAY_FORMAT_ERROR(3062, "生日格式不正确"),
MUST_EIGHTEEN_YEARS(3064, "必须年满18岁！"),

AGENT_IN_RECHARGING(3066, "Depositing"),
SYSTEM_MAINTAINING(3068, "系统维护中"),
NON_PROXY_PROHIBITED(3070, "非代理用户禁止访问"),
NON_DIRECT_MEMBERS(3071,"Non members"),
HEADER_PARAMS_ERROR(3072, "header参数错误"),
AGENT_NO_AGENT_RECHARGE_AUTH(3073, "Affiliate is not authorized for proxy top-ups"),// 代理没有代充权限
USERNAME_PASSWORD_WRONG(3074, "账号或密码错误"),
AGENT_TOO_MORE_RECHARGE_TO_MEMBERS(3075, "Affiliate top-up, Member quantity exceeds limit"),// 代理代充,会员数量超出限制
// todo 英语和越南语翻译
AGENT_EXCEL_DOWNLOADING(3076, "there is excel which is downloading"),// 代理的推广链接会员信息excel正在下载中
*/
