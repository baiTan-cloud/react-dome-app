// ================================
// useRef（引用）Hook
// ================================
// 
// 什么是 useRef？
// - useRef 返回一个可变的 ref 对象
// - ref 对象有一个 .current 属性
// - 可以在多次渲染之间保持值
// 
// useRef 的主要用途：
// 1. 访问 DOM 元素（如聚焦输入框）
// 2. 存储可变值（不触发重新渲染）
// 3. 保存之前的状态值
// 
// useRef vs useState：
// - useState 更新会触发重新渲染
// - useRef 更新不会触发重新渲染
// - 修改 ref.current 是"隐形"的
// ================================

// 导入 useState, useRef, useEffect
import { useState, useRef, useEffect } from 'react'

/**
 * useRefBasic 组件 - useRef 基础用法
 * 
 * 这个示例演示如何使用 useRef 访问 DOM 元素
 * 
 * 使用步骤：
 * 1. 创建 ref: const inputRef = useRef(null)
 * 2. 绑定到元素: <input ref={inputRef} />
 * 3. 访问元素: inputRef.current
 * 
 * 常见应用场景：
 * - 聚焦输入框
 * - 获取元素尺寸
 * - 播放/暂停媒体
 * - 调用 DOM API
 */
function useRefBasic() {
  // 创建 ref 对象
  // 初始值为 null（因为元素还没挂载）
  // inputRef.current 将会指向 input DOM 元素
  const inputRef = useRef(null)

  /**
   * 聚焦输入框函数
   * 
   * 调用 DOM API: element.focus()
   * 这会让输入框获得键盘焦点
   */
  const focusInput = () => {
    // inputRef.current 指向 input DOM 元素
    // .focus() 是原生 DOM 方法
    inputRef.current.focus()
  }

  return (
    <div className="demo-item">
      <h3>useRef - 聚焦输入框</h3>
      {/* 
        将 ref 绑定到 input 元素
        React 会在组件挂载时设置 inputRef.current
      */}
      <input ref={inputRef} type="text" placeholder="点击按钮聚焦" />
      <button onClick={focusInput}>聚焦输入框</button>
    </div>
  )
}

/**
 * UseRefValue 组件 - useRef 存储可变值
 * 
 * 这个示例演示如何使用 useRef 存储不触发渲染的值
 * 
 * 使用场景：
 * - 记录渲染次数
 * - 保存定时器 ID
 * - 缓存计算结果
 * - 保存之前的状态
 * 
 * 重要概念：
 * - 修改 ref.current 不会触发重新渲染
 * - 但可以在下次渲染时读取到新值
 */
function UseRefValue() {
  // 状态：计数器（会触发渲染）
  const [count, setCount] = useState(0)
  
  // Ref：渲染次数（不会触发渲染）
  // 初始值为 0
  // 每次渲染后递增
  const renderCount = useRef(0)

  // 每次渲染后执行
  useEffect(() => {
    // 递增渲染计数
    // 这个改变不会触发重新渲染
    renderCount.current = renderCount.current + 1
  })

  return (
    <div className="demo-item">
      <h3>useRef - 存储渲染次数</h3>
      <p>状态计数: <span className="highlight">{count}</span></p>
      {/* 显示渲染次数（包括首次渲染和每次状态改变） */}
      <p>渲染次数: <span className="highlight">{renderCount.current}</span></p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      {/* 提示信息 */}
      <p style={{ fontSize: '0.9rem', color: '#b8b8b8' }}>
        提示: useRef 的值改变不会触发重新渲染
      </p>
    </div>
  )
}

/**
 * UseRefSize 组件 - useRef 获取元素尺寸
 * 
 * 这个示例演示如何使用 ref 获取元素的尺寸信息
 * 
 * DOM 元素的尺寸属性：
 * - offsetWidth: 元素宽度（含 padding 和 border）
 * - offsetHeight: 元素高度（含 padding 和 border）
 * - clientWidth: 元素宽度（含 padding，不含 border）
 * - clientHeight: 元素高度（含 padding，不含 border）
 */
function UseRefSize() {
  // 创建 ref 用于引用 div 元素
  const boxRef = useRef(null)
  
  // 尺寸状态
  // 初始值为 0
  const [size, setSize] = useState({ width: 0, height: 0 })

  /**
   * 获取元素尺寸函数
   * 
   * 读取 ref 元素的 offsetWidth 和 offsetHeight
   * 更新到状态中显示
   */
  const getSize = () => {
    // 检查 ref.current 是否存在
    if (boxRef.current) {
      setSize({
        width: boxRef.current.offsetWidth,   // 获取宽度
        height: boxRef.current.offsetHeight, // 获取高度
      })
    }
  }

  return (
    <div className="demo-item">
      <h3>useRef - 获取元素尺寸</h3>
      {/* 绑定 ref 到 div 元素 */}
      <div
        ref={boxRef}
        style={{
          background: '#0f3460',
          padding: '1rem',
          borderRadius: '8px',
          marginBottom: '0.5rem',
        }}
      >
        这是一个盒子
      </div>
      <button onClick={getSize}>获取尺寸</button>
      {/* 显示获取到的尺寸 */}
      <p>宽度: {size.width}px, 高度: {size.height}px</p>
    </div>
  )
}

/**
 * MultipleRefs 组件 - 多个 Refs 示例
 * 
 * 这个示例演示如何在一个组件中使用多个 ref
 * 
 * 使用场景：
 * - 操作多个 DOM 元素
 * - 从一个元素复制值到另一个元素
 * - 表单中的多个输入框
 */
function MultipleRefs() {
  // 创建两个 ref，分别指向两个输入框
  const input1Ref = useRef(null)
  const input2Ref = useRef(null)
  
  // 两个输入框的状态
  const [value1, setValue1] = useState('')
  const [value2, setValue2] = useState('')

  /**
   * 复制值函数
   * 
   * 从第一个输入框复制值到第二个
   * 同时使用 ref 和状态
   */
  const copyValue = () => {
    // 使用 ref 直接访问 DOM 元素
    // 设置第二个输入框的值
    input2Ref.current.value = input1Ref.current.value
    // 更新状态以保持同步
    setValue2(input1Ref.current.value)
  }

  /**
   * 清空所有函数
   */
  const clearAll = () => {
    // 通过 ref 清空 DOM 元素的值
    input1Ref.current.value = ''
    input2Ref.current.value = ''
    // 清空状态
    setValue1('')
    setValue2('')
  }

  return (
    <div className="demo-item">
      <h3>多个 Refs</h3>
      {/* 第一个输入框，绑定 ref 和状态 */}
      <input
        ref={input1Ref}
        type="text"
        value={value1}
        onChange={(e) => setValue1(e.target.value)}
        placeholder="输入框 1"
      />
      {/* 第二个输入框 */}
      <input
        ref={input2Ref}
        type="text"
        value={value2}
        onChange={(e) => setValue2(e.target.value)}
        placeholder="输入框 2"
      />
      <div className="button-group">
        <button onClick={copyValue}>复制 1 到 2</button>
        <button onClick={clearAll}>清空</button>
      </div>
    </div>
  )
}

/**
 * UseRefExamples 组件 - useRef 示例集合
 * 
 * 这是一个容器组件，包含所有 useRef 相关的示例
 */
export default function UseRefExamples() {
  return (
    <div className="lesson">
      <h2>24-27. useRef 引用</h2>
      {/* 渲染所有 useRef 示例 */}
      <useRefBasic />
      <UseRefValue />
      <UseRefSize />
      <MultipleRefs />
    </div>
  )
}
