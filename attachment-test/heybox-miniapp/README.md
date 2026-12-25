# 靠近的方式｜小黑盒工坊小程序

基于原有成人依恋风格自我观察工具迁移，移动端优先，暂定仅适配 Android。

## 开发环境
- Node.js >= 22.20.0
- npm

## 本地预览
```bash
npm install
npm run hb-sdk -- login
npm run hb-sdk -- remote create
npm run dev
```

如果已在开放平台创建小程序，使用 `npm run hb-sdk -- remote bind <mini-program-id>` 代替 remote create。

## 构建与提审
先在小黑盒 Android 客户端完成真机验收，再运行：
```bash
npm run build
npm run hb-sdk -- remote deploy --no-auto-publish --release-note "首次提交：成人依恋风格自我观察工具"
```

当前只声明 `filesystem` 权限，用于用户主动点击“保存图片”时选择保存位置。Android 客户端需支持 `files.saveFile()`（1.3.396+）；Web/Browser Mock 不提供文件保存能力。问卷答案只在当前页面内计算，不上传、不登录、不收集身份信息。

## 重要说明
题目为原创，不是 ECR-R / ECR-RS 原量表，也未经过独立信效度检验。结果只用于自我探索，不是临床诊断。
