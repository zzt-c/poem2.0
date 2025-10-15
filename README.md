# 诗境寻踪 (AI-Poetry) 智能诗词创作与鉴赏平台

基于需求文档开发的前端界面，实现智能诗词创作与鉴赏功能。

## 项目特色

- 🎨 现代化响应式设计
- 🤖 AI智能创作辅助
- 📚 个性化学习路径
- 👥 诗友社区互动
- 📊 深度数据分析

## 技术栈

- **前端框架**: Vue 3 + Element Plus
- **构建工具**: Vite
- **路由管理**: Vue Router
- **图标库**: Element Plus Icons

## 项目结构

```
src/
├── components/          # 公共组件
│   └── MainHeader.vue   # 主导航头部
├── views/               # 页面组件
│   ├── Home.vue         # 首页
│   ├── CreatePoem.vue   # 创作中心
│   ├── Learn.vue        # 学习天地
│   ├── Community.vue    # 诗友社区
│   └── Analysis.vue     # 数据分析
├── router/              # 路由配置
│   └── index.js
├── App.vue              # 根组件
└── main.js              # 入口文件
```

## 功能模块

### 1. 首页 (Home)
- 平台特色介绍
- 三级AI智能体展示
- 快速创作体验
- 特色功能预览

### 2. 创作中心 (CreatePoem)
- 智能创作辅助
- 实时韵律检查
- AI创作建议
- 作品预览发布

### 3. 学习天地 (Learn)
- 个性化学习仪表盘
- 诗词课程学习
- 经典诗词鉴赏
- 练习测试系统

### 4. 诗友社区 (Community)
- 作品分享交流
- 诗友互动
- 创作挑战
- 热门话题讨论

### 5. 数据分析 (Analysis)
- 创作数据统计
- 流派分布分析
- 质量评估报告
- 趋势预测

## 安装与运行

### 环境要求
- Node.js >= 16.0.0
- npm >= 7.0.0

### 安装依赖
```bash
npm install
```

### 开发模式运行
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 预览构建结果
```bash
npm run preview
```

## 开发说明

### 代码规范
- 使用 ESLint + Prettier 进行代码格式化
- 遵循 Vue 3 组合式 API 最佳实践
- 组件命名使用 PascalCase
- 文件命名使用 kebab-case

### 样式规范
- 使用 SCSS 预处理器
- 遵循 BEM 命名规范
- 响应式设计优先

## 部署说明

项目支持多种部署方式：

### Vercel 部署
```bash
npm install -g vercel
vercel --prod
```

### 静态文件部署
构建后可将 `dist` 目录部署到任何静态文件服务器。

## 后续开发计划

- [ ] 集成真实AI服务接口
- [ ] 实现用户认证系统
- [ ] 添加实时聊天功能
- [ ] 开发移动端应用
- [ ] 集成支付系统
- [ ] 实现多语言支持

## 贡献指南

欢迎提交 Issue 和 Pull Request 来帮助改进项目。

## 许可证

MIT License