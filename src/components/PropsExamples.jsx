// ================================
// Props（属性）基础概念
// ================================
// 
// 什么是 Props？
// - Props 是 "properties" 的缩写
// - 它是父组件向子组件传递数据的方式
// - 类似于函数的参数
// 
// Props 的特点：
// 1. 只读（只读性）- 子组件不能修改 props
// 2. 单向数据流 - 从父组件流向子组件
// 3. 可以是任何类型：字符串、数字、对象、函数等
//
// Props vs State：
// - Props 由父组件传递，State 由组件自己管理
// - Props 是外部的，State 是内部的
// ================================

/**
 * Greeting 组件 - Props 基础示例
 * 
 * 这个组件演示如何接收和使用 props
 * 
 * 接收 props 的两种方式：
 * 1. 直接接收 props 对象: function Greeting(props)
 * 2. 解构 props: function Greeting({ name })
 * 
 * 这个组件使用第一种方式
 */
function Greeting(props) {
  // props 是一个对象，包含所有从父组件传递过来的属性
  // 例如: props = { name: "React 学习者" }
  // 
  // 访问 props 的方式：props.属性名
  return (
    <div className="demo-item">
      <p>你好, <span className="highlight">{props.name}</span>!</p>
    </div>
  )
}

/**
 * UserInfo 组件 - Props 解构示例
 * 
 * 这个组件演示如何解构 props
 * 
 * 解构的好处：
 * - 代码更简洁
 * - 直接使用变量名，不需要重复写 props.
 * - 更清晰的参数声明
 * 
 * 语法：
 * function UserInfo({ name, age, email })
 * 等价于：
 * function UserInfo(props) {
 *   const name = props.name;
 *   const age = props.age;
 *   const email = props.email;
 * }
 */
function UserInfo({ name, age, email }) {
  // 解构后直接使用变量
  return (
    <div className="demo-item">
      <p>姓名: <span className="highlight">{name}</span></p>
      <p>年龄: <span className="highlight">{age}</span></p>
      <p>邮箱: <span className="highlight">{email}</span></p>
    </div>
  )
}

/**
 * Button 组件 - Props 默认值示例
 * 
 * 这个组件演示如何为 props 设置默认值
 * 
 * 默认值的作用：
 * - 当父组件没有传递该属性时，使用默认值
 * - 避免 undefined 错误
 * 
 * 设置方式：
 * function Button({ text = '点击我', onClick, color = '#e94560' })
 * 
 * 这等价于：
 * const text = props.text || '点击我';
 * const color = props.color || '#e94560';
 */
function Button({ text = '点击我', onClick, color = '#e94560' }) {
  return (
    <button 
      onClick={onClick}  // onClick 是从父组件传递过来的函数
      style={{ background: color }}  // 使用内联样式设置背景色
    >
      {text}
    </button>
  )
}

/**
 * CounterDisplay 组件 - Props 传递函数示例
 * 
 * 这个组件演示如何通过 props 传递函数
 * 
 * 为什么要传递函数？
 * - 子组件需要通知父组件更新状态
 * - React 的数据流是单向的
 * - 子组件不能直接修改 props，只能通过调用函数来"告诉"父组件
 * 
 * 这种模式叫做"回调函数"（Callback Function）
 */
function CounterDisplay({ count, onIncrement, onDecrement }) {
  return (
    <div className="demo-item">
      <p>当前值: <span className="highlight">{count}</span></p>
      <div className="button-group">
        {/* 
          点击按钮时调用父组件传递的函数
          onDecrement() 会被父组件处理
        */}
        <button onClick={onDecrement}>-1</button>
        <button onClick={onIncrement}>+1</button>
      </div>
    </div>
  )
}

/**
 * Card 组件 - Props children 示例
 * 
 * 这个组件演示 children 属性的使用
 * 
 * 什么是 children？
 * - children 是特殊的 props
 * - 它代表组件标签之间的内容
 * 
 * 例如：
 * <Card title="标题">
 *   <p>这是 children</p>  ← 这就是 children
 * </Card>
 * 
 * children 的作用：
 * - 实现组件的可组合性
 * - 让组件可以包含任意内容
 * - 类似 HTML 的容器标签（如 div, section）
 */
function Card({ title, children }) {
  return (
    <div className="lesson">
      {/* title 是普通 props */}
      <h3>{title}</h3>
      {/* 
        children 是标签之间的内容
        可以是任何 React 元素：文本、HTML、其他组件等
      */}
      {children}
    </div>
  )
}

// 导入 useState，用于主组件
import { useState } from 'react'

/**
 * PropsExamples 组件 - Props 示例集合
 * 
 * 这是一个容器组件，作为父组件向子组件传递各种 props
 * 
 * 传递 props 的语法：
 * <Component 属性名={值} />
 * 
 * 例如：
 * <UserInfo name="张三" age={25} email="test@example.com" />
 * 
 * 注意：
 * - 字符串可以省略花括号：name="张三"
 * - 其他类型必须用花括号：age={25}
 */
export default function PropsExamples() {
  // 声明计数器状态，会传递给子组件
  const [count, setCount] = useState(0)

  return (
    <div className="lesson">
      <h2>6-10. Props 组件通信</h2>
      
      {/* 
        传递 name 属性
        子组件通过 props.name 接收
      */}
      <Greeting name="React 学习者" />
      
      {/* 
        传递多个属性
        子组件通过解构接收：{ name, age, email }
        注意：字符串用引号，数字用花括号
      */}
      <UserInfo 
        name="张三" 
        age={25} 
        email="zhangsan@example.com" 
      />

      <div className="demo-item">
        <p>带默认值的按钮:</p>
        <div className="button-group">
          {/* 
            传递 text 和 onClick
            onClick 是一个箭头函数，点击时执行 alert
          */}
          <Button text="自定义按钮" onClick={() => alert('点击了!')} />
          
          {/* 
            没有传递任何 props
            会使用默认值：text="点击我", color="#e94560"
          */}
          <Button />
          
          {/* 传递自定义颜色 */}
          <Button text="绿色按钮" color="#4ecca3" />
        </div>
      </div>

      {/* 
        传递状态和回调函数
        count: 当前计数值
        onIncrement: 增加函数
        onDecrement: 减少函数
      */}
      <CounterDisplay 
        count={count}
        // 箭头函数包裹状态更新
        // 这样子组件点击时会调用 setCount
        onIncrement={() => setCount(count + 1)}
        onDecrement={() => setCount(count - 1)}
      />

      {/* 
        Card 组件示例
        title: 传递标题文本
        children: 两个 p 元素（标签之间的内容）
      */}
      <Card title="使用 Children 的卡片">
        <p>这是通过 children 传递的内容</p>
        <p>可以包含任意数量的元素</p>
      </Card>
    </div>
  )
}
