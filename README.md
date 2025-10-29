# LDesign React App

> 基于 LDesign 引擎和工具集构建的 React 示例应用

## 📦 技术栈

- **React 18** - UI 框架
- **TypeScript** - 类型系统
- **Vite** - 构建工具
- **@ldesign/engine-react** - 核心引擎（插件系统、中间件、生命周期）
- **@ldesign/router-react** - 路由管理（基于 react-router-dom）
- **@ldesign/color-react** - 颜色管理和主题切换
- **@ldesign/i18n-react** - 国际化支持
- **@ldesign/size-react** - 响应式尺寸管理

## 🚀 快速开始

### 安装依赖

```bash
# 在项目根目录执行
pnpm install
```

### 开发模式

```bash
# 启动开发服务器（端口：3000）
pnpm dev
```

### 构建生产版本

```bash
# 类型检查 + 构建
pnpm build

# 预览构建结果
pnpm preview
```

### 代码检查

```bash
# 运行 ESLint 并自动修复
pnpm lint

# 仅类型检查
pnpm type-check
```

## 📁 项目结构

```
apps/app-react/
├── src/
│   ├── pages/              # 页面组件
│   │   ├── HomePage.tsx    # 首页
│   │   ├── EnginePage.tsx  # Engine 演示
│   │   ├── RouterPage.tsx  # Router 演示
│   │   ├── ColorPage.tsx   # Color 演示
│   │   ├── I18nPage.tsx    # I18n 演示
│   │   └── SizePage.tsx    # Size 演示
│   ├── router/
│   │   └── index.tsx       # 路由配置
│   ├── App.tsx             # 主应用组件
│   ├── App.css             # 应用样式
│   ├── main.tsx            # 应用入口
│   └── index.css           # 全局样式
├── index.html              # HTML 模板
├── vite.config.ts          # Vite 配置
├── tsconfig.json           # TypeScript 配置
└── package.json            # 项目配置
```

## 🎯 核心功能

### 1. Engine 核心引擎

基于 `@ldesign/engine-react` 构建，提供：

- **插件系统** - 灵活的功能扩展机制
- **中间件** - 请求/响应处理管道
- **事件系统** - 发布/订阅模式
- **状态管理** - 跨组件状态共享
- **生命周期** - 应用生命周期钩子

**使用示例**：

```tsx
import { useEngine, useEngineState, useEngineEvents } from '@ldesign/engine-react'

function MyComponent() {
  const engine = useEngine()
  const [count, setCount] = useEngineState('count', 0)
  
  useEngineEvents('custom:event', (data) => {
    console.log('事件数据:', data)
  })
  
  return <div>计数: {count}</div>
}
```

### 2. Router 路由管理

基于 `react-router-dom` v6，提供增强功能：

- 路由配置
- 路由守卫
- 路由元信息
- 动态路由

**使用示例**：

```tsx
import { useNavigate, useLocation } from 'react-router-dom'

function MyComponent() {
  const navigate = useNavigate()
  const location = useLocation()
  
  const handleNavigate = () => {
    navigate('/target-page')
  }
  
  return <div>当前路径: {location.pathname}</div>
}
```

### 3. Color 颜色管理

提供完整的颜色处理和主题管理：

- 颜色格式转换（HEX, RGB, HSL, HSV）
- 颜色调整（亮度、饱和度、透明度）
- 调色板生成
- 主题切换

**使用示例**：

```tsx
import { Color } from '@ldesign/color-core'
import { useTheme } from '@ldesign/color-react'

function MyComponent() {
  const theme = useTheme()
  
  const color = new Color('#3498db')
  console.log(color.toRgb())  // { r: 52, g: 152, b: 219 }
  
  return (
    <button onClick={() => theme.toggleMode()}>
      切换主题
    </button>
  )
}
```

### 4. I18n 国际化

完整的国际化解决方案：

- 多语言支持
- 动态语言切换
- 翻译插值
- 懒加载语言包

**使用示例**：

```tsx
import { useTranslation, useLocale } from '@ldesign/i18n-react'

function MyComponent() {
  const { t } = useTranslation()
  const { locale, setLocale } = useLocale()
  
  return (
    <div>
      <h1>{t('welcome')}</h1>
      <button onClick={() => setLocale('en-US')}>
        English
      </button>
    </div>
  )
}
```

### 5. Size 尺寸管理

响应式尺寸管理系统：

- 基础字体大小管理
- 响应式断点检测
- 尺寸单位转换
- 媒体查询辅助

**使用示例**：

```tsx
import { useSize, useSizeConfig } from '@ldesign/size-react'

function MyComponent() {
  const size = useSize()
  const config = useSizeConfig()
  
  return (
    <div>
      <p>当前断点: {size.currentBreakpoint}</p>
      <button onClick={() => size.setBaseSize(18)}>
        增大字体
      </button>
    </div>
  )
}
```

## 🔧 配置说明

### Vite 配置

项目使用 Vite 作为构建工具，配置了：

- React 插件
- 路径别名 (`@` -> `src`)
- 代码分割优化
- Source map

### TypeScript 配置

启用了严格模式，包括：

- 未使用变量检查
- 未使用参数检查
- Switch case 穿透检查

## 📚 学习资源

- [React 官方文档](https://react.dev/)
- [TypeScript 手册](https://www.typescriptlang.org/docs/)
- [Vite 文档](https://vitejs.dev/)
- [React Router 文档](https://reactrouter.com/)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License
