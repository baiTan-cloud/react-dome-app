// ================================
// React 导入说明
// ================================
// 从 'react' 库中导入 useState Hook
// Hook 是 React 提供的特殊函数，让你可以在函数组件中使用状态和其他 React 功能
import { useState } from 'react'

// 导入其他教学组件
// 这些是从 components 文件夹导入的独立组件文件
// 每个文件都包含特定主题的多个示例
import UseEffectExamples from './components/UseEffectExamples'
import PropsExamples from './components/PropsExamples'
import ConditionalRendering from './components/ConditionalRendering'
import ListRendering from './components/ListRendering'
import FormExamples from './components/FormExamples'
import UseRefExamples from './components/UseRefExamples'
import CustomHooks from './components/CustomHooks'

/**
 * App 组件 - 主组件
 * 
 * 这是整个应用的根组件
 * 在 React 中，组件是可复用的代码块，就像 JavaScript 函数一样
 * 它们返回通过 JSX 描述的 HTML 内容
 * 
 * JSX 说明：
 * - JSX 是 JavaScript 的语法扩展
 * - 它允许我们在 JavaScript 中写类似 HTML 的代码
 * - 浏览器不能直接理解 JSX，需要通过构建工具（如 Vite）转换
 */
function App() {
  // ================================
  // useState Hook 使用详解
  // ================================
  // useState 是 React 最常用的 Hook
  // 它让你在函数组件中"记住"数据（状态）
  // 
  // 语法: const [状态变量, 更新函数] = useState(初始值)
  // 
  // 返回值是一个数组，包含两个元素：
  // 1. 状态变量 (activeSection) - 存储当前值
  // 2. 更新函数 (setActiveSection) - 用于修改状态
  // 
  // 重要规则：
  // - 调用更新函数会触发组件重新渲染
  // - 更新函数不会立即改变状态，而是安排重新渲染
  // - 状态在组件重新渲染之间保持不变
  const [activeSection, setActiveSection] = useState('useState')
  //                          ↑                    ↑
  //                    当前状态值              初始值设为 'useState'

  // 定义所有章节配置数组
  // 每个对象包含：
  // - id: 唯一标识符，用于条件渲染
  // - label: 显示在按钮上的文字
  const sections = [
    { id: 'useState', label: 'useState 基础' },
    { id: 'useEffect', label: 'useEffect 副作用' },
    { id: 'props', label: 'Props 通信' },
    { id: 'conditional', label: '条件渲染' },
    { id: 'list', label: '列表渲染' },
    { id: 'form', label: '表单处理' },
    { id: 'useref', label: 'useRef 引用' },
    { id: 'hooks', label: '自定义 Hook' },
  ]

  // return 语句返回 JSX
  // JSX 会被编译成 React.createElement() 调用
  // 最终转换为浏览器能理解的 DOM 元素
  return (
    // className 对应 HTML 的 class 属性
    // 因为 class 是 JavaScript 保留字，所以 React 使用 className
    <div className="app">
      {/* 
        JSX 注释语法：{/* ... */}
        {/* 这是在 JSX 中写注释的方式
      */}
      
      {/* h1 标题 - 页面主标题 */}
      <h1>React 完整教程</h1>
      
      {/* p 段落 - 副标题 */}
      <p className="subtitle">从零开始学习 React 核心概念</p>

      {/* ================================
          导航菜单区域
          ================================ */}
      <nav className="lesson" style={{ padding: '1rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>选择章节</h3>
        
        {/* 
          按钮组容器
          使用 CSS 类 .button-group 来控制布局
        */}
        <div className="button-group">
          {/* 
            map 方法详解：
            - sections.map() 会遍历 sections 数组
            - 对每个元素执行箭头函数
            - 返回一个新的 React 元素数组
            
            key 属性说明：
            - React 要求列表中的每个元素有唯一的 key
            - key 帮助 React 识别哪些元素改变了、添加了或删除了
            - 应该使用稳定的唯一标识（如 id），而不是索引
          */}
          {sections.map(section => (
            <button
              key={section.id}  // React 列表渲染必须的 key
              onClick={() => setActiveSection(section.id)}  // 点击事件处理
              style={{
                // 内联样式 - 使用对象形式
                // 条件样式：如果当前选中则用红色，否则用深蓝色
                background: activeSection === section.id ? '#e94560' : '#0f3460',
                margin: '0.2rem',
              }}
            >
              {/* 
                花括号 {} 用于在 JSX 中嵌入 JavaScript 表达式
                这里嵌入的是 section.label 的值
              */}
              {section.label}
            </button>
          ))}
        </div>
      </nav>

      {/* ================================
          内容展示区域
          ================================
          条件渲染说明：
          - 使用逻辑与 (&&) 运算符
          - 如果 activeSection === 'useState' 为 true，则渲染右侧组件
          - 如果为 false，则不渲染任何内容（短路求值）
          
          这是 React 中最常用的条件渲染方式
        ================================ */}
      
      {/* 当 activeSection 是 'useState' 时，显示 BasicState 组件 */}
      {activeSection === 'useState' && <BasicState />}
      
      {/* 当 activeSection 是 'useEffect' 时，显示 UseEffectExamples 组件 */}
      {activeSection === 'useEffect' && <UseEffectExamples />}
      
      {/* 当 activeSection 是 'props' 时，显示 PropsExamples 组件 */}
      {activeSection === 'props' && <PropsExamples />}
      
      {/* 当 activeSection 是 'conditional' 时，显示 ConditionalRendering 组件 */}
      {activeSection === 'conditional' && <ConditionalRendering />}
      
      {/* 当 activeSection 是 'list' 时，显示 ListRendering 组件 */}
      {activeSection === 'list' && <ListRendering />}
      
      {/* 当 activeSection 是 'form' 时，显示 FormExamples 组件 */}
      {activeSection === 'form' && <FormExamples />}
      
      {/* 当 activeSection 是 'useref' 时，显示 UseRefExamples 组件 */}
      {activeSection === 'useref' && <UseRefExamples />}
      
      {/* 当 activeSection 是 'hooks' 时，显示 CustomHooks 组件 */}
      {activeSection === 'hooks' && <CustomHooks />}

      {/* ================================
          学习提示卡片
          ================================ */}
      <div className="lesson" style={{ background: '#0f3460' }}>
        <h3>💡 学习提示</h3>
        {/* 
          ul 无序列表
          在 JSX 中，ul 的直接子元素必须是 li
        */}
        <ul style={{ marginTop: '0.5rem' }}>
          <li>点击不同章节切换学习内容</li>
          <li>所有示例都可以交互，动手尝试</li>
          <li>修改代码查看热更新效果 (HMR)</li>
          <li>打开浏览器开发者工具查看 React DevTools</li>
        </ul>
      </div>
    </div>
  )
}

/**
 * BasicState 组件 - useState 基础示例
 * 
 * 这个组件演示了 useState 的四种常见用法：
 * 1. 数字计数器
 * 2. 字符串输入
 * 3. 布尔值开关
 * 4. 对象状态
 * 
 * 注意：每个 useState 调用都是独立的状态
 * 改变一个状态不会影响其他状态
 */
function BasicState() {
  // 状态 1: 计数器（数字类型）
  // 初始值: 0
  const [count, setCount] = useState(0)
  //        ↑         ↑            ↑
  //      状态名   更新函数     初始值
  
  // 状态 2: 文本输入（字符串类型）
  // 初始值: 空字符串 ''
  const [text, setText] = useState('')
  
  // 状态 3: 开关（布尔类型）
  // 初始值: false（关闭）
  const [isChecked, setIsChecked] = useState(false)
  
  // 状态 4: 用户信息（对象类型）
  // 初始值: 包含 name 和 age 的对象
  // 注意：更新对象状态时需要创建新对象（使用展开运算符 ...）
  const [user, setUser] = useState({ name: '张三', age: 25 })

  // 返回 JSX
  return (
    // lesson 类用于卡片样式
    <div className="lesson">
      <h2>1-2. useState 基础与多种数据类型</h2>
      
      {/* ================================
          示例 1: 计数器
          ================================ */}
      <div className="demo-item">
        <h3>计数器</h3>
        <p>当前计数: <span className="highlight">{count}</span></p>
        
        {/* 
          onClick 事件处理
          - onClick 监听点击事件
          - 箭头函数 () => setCount(count + 1) 是事件处理函数
          - 不能直接写 onClick={setCount(count + 1)}
            因为这会立即执行，而不是在点击时执行
        */}
        <div className="button-group">
          <button onClick={() => setCount(count - 1)}>-1</button>
          <button onClick={() => setCount(count + 1)}>+1</button>
          {/* 重置按钮直接使用 setCount(0) */}
          <button onClick={() => setCount(0)}>重置</button>
        </div>
      </div>

      {/* ================================
          示例 2: 字符串输入
          ================================ */}
      <div className="demo-item">
        <h3>字符串状态</h3>
        <p>你输入的: <span className="highlight">{text || '（空）'}</span></p>
        {/* 
          受控组件说明：
          - value={text} 将输入框的值绑定到 text 状态
          - onChange 监听输入变化
          - e.target.value 获取输入框的新值
          - 这实现了"单向数据流"：状态 → UI → 状态
        */}
        <input 
          type="text" 
          value={text} 
          onChange={(e) => setText(e.target.value)}
          placeholder="输入文字"
        />
      </div>

      {/* ================================
          示例 3: 布尔值开关
          ================================ */}
      <div className="demo-item">
        <h3>布尔值状态</h3>
        {/* 三元运算符：条件 ? 真值 : 假值 */}
        <p>开关: <span className="highlight">{isChecked ? '✓ 开' : '✗ 关'}</span></p>
        {/* 
          label 标签说明：
          - 点击 label 会触发内部 input 的点击事件
          - 这是 HTML 的标准行为，提升可访问性
        */}
        <label>
          <input 
            type="checkbox" 
            // checked 属性绑定到 isChecked 状态
            checked={isChecked} 
            // e.target.checked 返回布尔值（true/false）
            onChange={(e) => setIsChecked(e.target.checked)}
          />
          点击切换
        </label>
      </div>

      {/* ================================
          示例 4: 对象状态
          ================================ */}
      <div className="demo-item">
        <h3>对象状态</h3>
        <p>用户: {user.name}, {user.age}岁</p>
        {/* 
          更新对象状态的重要说明：
          - 必须创建新对象，不能直接修改原对象
          - { ...user, age: user.age + 1 } 创建了新对象
          - ...user 展开原对象的所有属性
          - age: user.age + 1 覆盖 age 属性
          - React 通过对象引用（reference）检测变化
          - 直接修改不会触发重新渲染！
        */}
        <button onClick={() => setUser({ ...user, age: user.age + 1 })}>
          年龄+1
        </button>
      </div>
    </div>
  )
}

// 导出 App 组件作为默认导出
// 这允许其他文件通过 import App from './App' 导入
export default App
