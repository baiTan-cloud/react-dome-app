// ================================
// React 导入说明
// ================================
// useState - 用于在组件中添加状态
// useEffect - 用于在组件中执行副作用操作
// 
// 什么是副作用（Side Effects）？
// - 副作用是指与 React 渲染流程无关的操作
// - 例如：数据获取、定时器、手动修改 DOM、日志记录等
// - React 组件的主要职责是根据状态渲染 UI
// - 其他操作都属于"副作用"，需要放在 useEffect 中
import { useState, useEffect } from 'react'

/**
 * EffectBasic 组件 - useEffect 基础示例
 * 
 * 这个示例演示 useEffect 的最基本用法
 * 
 * useEffect 的执行时机：
 * 1. 组件首次渲染时执行
 * 2. 组件每次重新渲染时执行（状态或 props 改变）
 * 
 * 重要概念：
 * - useEffect 在渲染完成后执行
 * - 它不会阻塞 UI 更新
 * - 每次渲染后都会执行（如果没有提供依赖数组）
 */
function EffectBasic() {
  // 声明一个计数器状态
  const [count, setCount] = useState(0)
  
  // 声明一个消息状态，用于显示 useEffect 的执行结果
  const [message, setMessage] = useState('')

  // ================================
  // useEffect 基础用法
  // ================================
  // 语法: useEffect(副作用函数, [依赖数组])
  // 
  // 参数说明：
  // 1. 副作用函数 - 要执行的代码
  //    - 可以是一个箭头函数或普通函数
  //    - 这个函数在渲染后执行
  // 
  // 2. 依赖数组（可选）- 决定何时重新执行副作用
  //    - 不提供：每次渲染后都执行
  //    - 空数组 []：只在首次渲染后执行一次
  //    - [变量]：当该变量改变时才执行
  //
  // 注意：
  // 这里的 useEffect 没有提供依赖数组
  // 所以每次 count 改变导致重新渲染时，这个 useEffect 都会执行
  useEffect(() => {
    // 这段代码在每次渲染后执行
    // 更新消息，显示当前的计数值
    setMessage(`计数器更新了: ${count}`)
  })  // ← 没有依赖数组，每次渲染后执行

  return (
    <div className="lesson">
      <h2>3. useEffect 基础</h2>
      <p>每次渲染后，useEffect 都会执行</p>
      {/* 显示 useEffect 中设置的消息 */}
      <p className="highlight">{message}</p>
      <button onClick={() => setCount(count + 1)}>
        点击计数 ({count})
      </button>
    </div>
  )
}

/**
 * EffectWithDeps 组件 - useEffect 依赖数组示例
 * 
 * 这个示例演示 useEffect 的依赖数组用法
 * 
 * 依赖数组的作用：
 * - 控制 useEffect 何时重新执行
 * - 避免不必要的重复执行
 * - 只在特定数据变化时执行副作用
 * 
 * 三种模式：
 * 1. 无依赖数组：每次渲染后执行
 * 2. 空数组 []：只执行一次（首次渲染后）
 * 3. [变量]：当变量改变时执行 ← 本示例使用这个
 */
function EffectWithDeps() {
  // 计数器状态
  const [count, setCount] = useState(0)
  
  // 名字输入状态
  const [name, setName] = useState('')
  
  // 日志数组状态 - 用于记录 useEffect 的执行历史
  // 这个数组会存储所有的日志消息
  const [log, setLog] = useState([])

  // ================================
  // useEffect 依赖数组 - 监听 count
  // ================================
  // 依赖数组: [count]
  // 执行时机：
  // 1. 首次渲染时执行一次
  // 2. 之后只有 count 改变时才执行
  // 3. name 改变时不会执行
  useEffect(() => {
    // 当 count 变化时，添加一条日志记录
    // 使用展开运算符 [...prev] 创建新数组
    // prev 是 setLog 的回调参数，表示之前的日志数组
    setLog(prev => [...prev, `count 变成了 ${count}`])
  }, [count])  // ← 依赖数组：只在 count 改变时执行

  // ================================
  // useEffect 依赖数组 - 监听 name
  // ================================
  // 依赖数组: [name]
  // 执行时机：
  // 1. 首次渲染时执行一次
  // 2. 之后只有 name 改变时才执行
  // 3. count 改变时不会执行
  useEffect(() => {
    // 只有当 name 不为空时才记录日志
    if (name) {
      setLog(prev => [...prev, `名字变成了 ${name}`])
    }
  }, [name])  // ← 依赖数组：只在 name 改变时执行

  return (
    <div className="lesson">
      <h2>4. useEffect 依赖数组</h2>
      <p>useEffect 只在特定状态变化时执行</p>
      
      <div className="demo-item">
        {/* count 改变会触发第一个 useEffect */}
        <button onClick={() => setCount(count + 1)}>Count +1</button>
        
        {/* name 改变会触发第二个 useEffect */}
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="输入名字"
        />
      </div>

      <div className="demo-item">
        <p>日志:</p>
        {/* 
          显示日志列表
          使用 map 遍历 log 数组
          key 使用 index 是因为日志不会重新排序或删除
        */}
        <ul>
          {log.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/**
 * EffectCleanup 组件 - useEffect 清理函数示例
 * 
 * 这个示例演示 useEffect 的清理（cleanup）功能
 * 
 * 为什么需要清理？
 * - 某些副作用需要"善后"处理
 * - 例如：定时器需要清除、事件监听需要移除、网络连接需要关闭
 * - 如果不清理，可能导致内存泄漏或 bug
 * 
 * 清理函数的执行时机：
 * 1. 组件卸载（销毁）时执行
 * 2. 依赖项改变，副作用重新执行前执行
 * 
 * 这对于避免重复创建资源非常重要！
 */
function EffectCleanup() {
  // show 状态控制 Timer 组件的显示/隐藏
  const [show, setShow] = useState(true)
  
  return (
    <div className="lesson">
      <h2>5. useEffect 清理函数</h2>
      <p>组件卸载时执行清理</p>
      {/* 切换 show 状态，实现组件的挂载和卸载 */}
      <button onClick={() => setShow(!show)}>
        {show ? '卸载' : '挂载'} Timer 组件
      </button>
      {/* 
        条件渲染：
        - show 为 true 时，渲染 Timer 组件
        - show 为 false 时，Timer 组件被卸载（销毁）
        - 卸载时会触发 Timer 中的清理函数
      */}
      {show && <Timer />}
    </div>
  )
}

/**
 * Timer 组件 - 带定时器的计数器
 * 
 * 这个组件演示如何在 useEffect 中设置和清理定时器
 * 
 * 重要概念：
 * - setInterval 创建定时器，返回定时器 ID
 * - clearInterval 清除定时器，需要传入定时器 ID
 * - 不清除定时器会导致内存泄漏！
 */
function Timer() {
  // 秒数计数器
  const [seconds, setSeconds] = useState(0)

  // ================================
  // useEffect 清理函数示例
  // ================================
  // 这个 useEffect 包含两个部分：
  // 1. 设置副作用（创建定时器）
  // 2. 返回清理函数（清除定时器）
  useEffect(() => {
    // ===== 设置阶段 =====
    // 创建一个定时器，每 1000 毫秒（1秒）执行一次
    // setInterval 返回一个 ID，用于后续清除
    const timer = setInterval(() => {
      // 使用函数式更新：s => s + 1
      // 这种方式不需要依赖 seconds 变量
      // 好处：依赖数组可以为空，避免重复创建定时器
      setSeconds(s => s + 1)
    }, 1000)

    // ===== 清理阶段 =====
    // 返回一个函数，React 会在以下时机调用它：
    // 1. 组件卸载时
    // 2. useEffect 重新执行前
    // 
    // 清理函数的作用：
    // - 清除定时器，防止内存泄漏
    // - 避免在组件销毁后继续执行代码
    return () => {
      clearInterval(timer)  // 清除定时器
      console.log('Timer 已清理')  // 在控制台输出日志
    }
  }, [])  // ← 空依赖数组：只在组件挂载时执行一次

  // 显示运行时间
  return <p className="highlight">已运行 {seconds} 秒</p>
}

/**
 * UseEffectExamples 组件 - useEffect 示例集合
 * 
 * 这是一个容器组件，包含所有 useEffect 相关的示例
 * 它将多个子组件组合在一起，形成完整的教程章节
 * 
 * React 组件组合模式：
 * - 将相关功能封装在一个组件中
 * - 保持代码的可读性和可维护性
 * - 每个子组件负责单一功能（单一职责原则）
 */
export default function UseEffectExamples() {
  return (
    <>
      {/* 
        Fragment (<>) 说明：
        - React 要求组件返回单个元素
        - Fragment 允许返回多个元素而不添加额外的 DOM 节点
        - <>  </> 是 <React.Fragment> 的简写形式
      */}
      <EffectBasic />
      <EffectWithDeps />
      <EffectCleanup />
    </>
  )
}
