// ================================
// 条件渲染（Conditional Rendering）
// ================================
// 
// 什么是条件渲染？
// - 根据不同的条件显示不同的 UI
// - 类似于 JavaScript 中的 if-else 语句
// 
// React 中常用的条件渲染方式：
// 1. if-else 语句
// 2. 三元运算符 (? :)
// 3. 逻辑与运算符 (&&)
// 4. 返回 null（不渲染任何内容）
// 5. 变量存储 JSX 元素
// ================================

// 导入 useState
import { useState } from 'react'

/**
 * ConditionalTernary 组件 - 三元运算符示例
 * 
 * 这个示例演示使用三元运算符进行条件渲染
 * 
 * 三元运算符语法：
 * 条件 ? 条件为真时的值 : 条件为假时的值
 * 
 * 适用场景：
 * - 简单的二选一条件渲染
 * - 需要在表达式中使用（不能用在语句中）
 * 
 * 注意事项：
 * - 三元运算符必须返回有效的 React 元素或 null
 * - 复杂的条件逻辑建议使用 if-else
 */
function ConditionalTernary() {
  // 登录状态
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <div className="demo-item">
      <h3>三元运算符</h3>
      {/* 
        三元运算符条件渲染：
        - 如果 isLoggedIn 为 true，显示欢迎消息
        - 如果 isLoggedIn 为 false，显示登录提示
        - 必须加括号以格式化 JSX
      */}
      {isLoggedIn ? (
        <p className="highlight">✓ 欢迎回来!</p>
      ) : (
        <p>请先登录</p>
      )}
      {/* 
        按钮文本也使用三元运算符
        根据当前状态显示不同的文字
      */}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? '退出' : '登录'}
      </button>
    </div>
  )
}

/**
 * ConditionalAnd 组件 - 逻辑与 (&&) 示例
 * 
 * 这个示例演示使用逻辑与运算符进行条件渲染
 * 
 * 逻辑与运算符语法：
 * 条件 && 要渲染的元素
 * 
 * 工作原理：
 * - 如果条件为 true，返回右边的元素
 * - 如果条件为 false，返回 false（不渲染任何内容）
 * 
 * 适用场景：
 * - 只在条件满足时显示内容
 * - 不需要 else 分支的情况
 * 
 * 为什么 false 不渲染？
 * - React 不会渲染布尔值 false
 * - 它会被忽略，不产生任何 DOM 元素
 */
function ConditionalAnd() {
  // 控制消息显示的状态
  const [showMessage, setShowMessage] = useState(false)
  
  // 通知数量（固定值用于演示）
  const [notifications] = useState(3)

  return (
    <div className="demo-item">
      <h3>逻辑与 (&&)</h3>
      {/* 
        当 showMessage 为 true 时显示消息
        否则不渲染任何内容
      */}
      {showMessage && <p className="highlight">这条消息显示!</p>}
      {/* 
        当 notifications 大于 0 时显示通知
        这是实际开发中常见的模式
      */}
      {notifications > 0 && (
        <p>你有 {notifications} 条新通知</p>
      )}
      <button onClick={() => setShowMessage(!showMessage)}>
        切换消息
      </button>
    </div>
  )
}

/**
 * ConditionalMultiple 组件 - 多条件渲染示例
 * 
 * 这个示例演示如何处理多个条件
 * 
 * 这种方法的特点：
 * - 每个条件独立判断
 * - 使用多个 && 运算符
 * - 适合处理多种状态（如加载、成功、失败）
 * 
 * 适用场景：
 * - 网络请求的不同状态
 * - 表单验证的不同结果
 * - 多个互斥的条件
 */
function ConditionalMultiple() {
  // 状态值：可以是 'loading'、'success'、'error'
  const [status, setStatus] = useState('loading')

  return (
    <div className="demo-item">
      <h3>多条件渲染</h3>
      {/* 
        根据 status 的不同值显示不同的内容
        每次只会匹配一个条件
      */}
      {status === 'loading' && <p>加载中...</p>}
      {/* 使用 style 属性设置内联样式 */}
      {status === 'success' && <p className="highlight">✓ 加载成功!</p>}
      {status === 'error' && <p style={{color: '#e94560'}}>✗ 加载失败</p>}
      
      {/* 三个按钮用于切换状态 */}
      <div className="button-group">
        <button onClick={() => setStatus('loading')}>Loading</button>
        <button onClick={() => setStatus('success')}>Success</button>
        <button onClick={() => setStatus('error')}>Error</button>
      </div>
    </div>
  )
}

/**
 * ConditionalNull 组件 - 返回 null 示例
 * 
 * 这个示例演示如何通过返回 null 来隐藏组件
 * 
 * 返回 null 的作用：
 * - 组件不渲染任何内容
 * - 不会在 DOM 中产生任何元素
 * - 适合完全隐藏组件的场景
 * 
 * 与 && 的区别：
 * - && 在 JSX 表达式中使用
 * - 返回 null 在组件的 return 语句中使用
 */
function ConditionalNull() {
  // 控制组件显示的状态
  const [show, setShow] = useState(true)

  // 在 return 之前判断
  // 如果 show 为 false，返回 null（不渲染）
  if (!show) {
    return null // 不渲染任何内容
  }

  // 只有 show 为 true 时才会执行到这里
  return (
    <div className="demo-item">
      <h3>返回 null</h3>
      <p>这个组件可以完全隐藏</p>
      <button onClick={() => setShow(false)}>隐藏</button>
    </div>
  )
}

/**
 * ConditionalRendering 组件 - 条件渲染示例集合
 * 
 * 这是一个容器组件，包含所有条件渲染相关的示例
 */
export default function ConditionalRendering() {
  return (
    <div className="lesson">
      <h2>11-14. 条件渲染</h2>
      {/* 渲染所有条件渲染示例 */}
      <ConditionalTernary />
      <ConditionalAnd />
      <ConditionalMultiple />
      <ConditionalNull />
    </div>
  )
}
