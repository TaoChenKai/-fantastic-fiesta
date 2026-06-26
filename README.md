# 亚克力板定制平台 (Acrylic Custom Platform)

基于 **uni-app** 的跨端定制电商系统，覆盖网页端（H5）、微信小程序、手机 App。

## 业务背景

为亚克力板 UV 印刷工厂打造在线定制下单平台。客户上传设计图 → 实时预览效果 → 在线下单 → 工厂生产发货，全链路数字化。

参考「捣谷」App 的设计思路，聚焦亚克力板 UV 印刷的垂直场景。

## 核心功能

-   **图片上传**：支持 JPG/PNG/PSD/AI 格式，最高 50MB
-   **规格选择**：形状（圆形/方形/异形）、尺寸、厚度自由组合
-   **效果预览**：实时模拟 UV 打印到亚克力板上的成品效果
-   **在线下单**：自动报价、收货地址、微信/支付宝支付
-   **订单跟踪**：生产进度实时查看

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端框架 | Vue 3 + uni-app |
| 状态管理 | Pinia |
| 样式 | SCSS |
| 后端（计划） | Node.js + Express |
| 数据库（计划） | MySQL + Redis |
| 3D 渲染（计划） | Three.js |
| 支付（计划） | 微信支付 / 支付宝 |

## 快速开始

### 环境要求

-   **Node.js** >= 16.0（必须）
-   **npm** >= 8.0

### 安装 Node.js

```bash
# 方式一：官网下载安装
# https://nodejs.org/ 下载 LTS 版本，一路下一步安装即可

# 方式二：验证安装
node --version  # 应显示 v16.x 或更高
npm --version   # 应显示 8.x 或更高
```

### 安装依赖

```bash
cd E:\acrylic-platform
npm install
```

### 启动开发

```bash
# 网页端（H5）开发
npm run dev:h5

# 微信小程序开发
npm run dev:mp-weixin

# 打包
npm run build:h5        # 打包网页端
npm run build:mp-weixin # 打包微信小程序
npm run build:app       # 打包手机 App
```

## 项目结构

```
acrylic-platform/
├── pages/              # 页面
│   ├── index/          # 首页（产品展示、模板浏览）
│   ├── upload/         # 图片上传
│   ├── preview/        # 效果预览
│   ├── order/          # 确认下单
│   ├── login/          # 登录注册
│   └── user/           # 个人中心
├── components/         # 公共组件
├── utils/              # 工具函数
│   └── api.js          # API 请求封装
├── store/              # 状态管理
├── static/             # 静态资源
│   └── images/         # 图片素材
├── App.vue             # 根组件
├── main.js             # 入口文件
├── pages.json          # 页面路由配置
├── manifest.json       # 应用配置
└── uni.scss            # 全局样式变量
```

## 路线图

-   [x] 项目骨架搭建
-   [ ] 网页端 MVP（核心下单流程闭环）
-   [ ] 微信小程序适配
-   [ ] 后端 API 开发
-   [ ] Three.js 3D 预览集成
-   [ ] 手机 App 打包发布

## 开源协议

MIT License - 详见 [LICENSE](./LICENSE)

## 贡献指南

欢迎提交 Issue 和 Pull Request！详见 [CONTRIBUTING.md](./CONTRIBUTING.md)
