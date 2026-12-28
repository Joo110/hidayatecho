import type { forms as source } from '../ar/forms';

export const forms: typeof source = {
  legend: '联系表单',
  requiredHint: '带 * 的字段为必填项。',
  optional: '选填',
  labels: {
    inquiry: '请求类型',
    name: '姓名',
    organization: '机构',
    email: '电子邮箱',
    phone: '手机号码',
    subject: '主题',
    message: '留言',
    consent: '我同意按照以下政策使用我的信息来回复我的请求：',
    consentLink: '隐私政策',
    website: '网站',
  },
  placeholders: {
    name: '您希望我们如何称呼您',
    organization: '公司或机构名称',
    email: 'name@example.com',
    phone: '+9665XXXXXXXX',
    subject: '为您的请求起一个简短的标题',
    message: '请说明您的需求、对中心的期望，以及时间安排（如有）。',
  },
  inquiryTypes: {
    general: {
      label: '一般咨询',
      hint: '有关中心及其服务的问题。',
    },
    business: {
      label: '商务咨询',
      hint: '某项服务或产品的报价或信息。',
    },
    partnership: {
      label: '合作请求',
      hint: '技术、学术或科研合作提议。',
    },
    consultation: {
      label: '项目咨询',
      hint: '讨论技术项目并确定其范围。',
    },
    training: {
      label: '培训请求',
      hint: '面向团队或机构的培训课程。',
    },
    careers: {
      label: '招贤纳士',
      hint: '有关在中心工作的问题。',
    },
  },
  errors: {
    required: '此字段为必填项。',
    name: '请输入您的姓名（至少两个字符）。',
    email: '请输入有效的电子邮箱地址，例如 name@example.com。',
    phone: '请输入仅含数字的有效号码，可以以 + 开头。',
    message: '请填写至少 20 个字符的留言。',
    consent: '发送留言前，您需要同意隐私政策。',
    summary: '请更正标出的字段后重新发送。',
  },
  delivery: {
    mailto: '点击“发送留言”将打开您的邮件应用，留言已准备就绪，请在其中完成发送。',
    endpoint: '点击“发送留言”后，您的留言将直接发送给中心的团队。',
  },
  submit: '发送留言',
  submitting: '正在发送…',
  success: {
    title: '我们已收到您的留言',
    text: '感谢您的联系。相关团队会尽快与您取得联系。',
  },
  mailtoOpened: {
    title: '您的留言已在邮件应用中准备好',
    text: '我们已打开您的邮件应用并填入留言，请在其中点击“发送”完成操作。如果应用没有打开，请复制留言，并从您自己的邮箱发送至',
    openAgain: '在邮件应用中打开留言',
    copy: '复制留言',
    copied: '留言已复制',
  },
  failure: {
    title: '留言未能发送',
    text: '我们未能发送您的留言。请重试，或直接写信至',
  },
  sendAnother: '再发送一条留言',
  mail: {
    subjectPrefix: '网站请求',
    intro: '此留言来自 Hidaya Techo 中心网站的联系表单。',
  },
};
