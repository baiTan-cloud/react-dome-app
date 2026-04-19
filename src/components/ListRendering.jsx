// ================================
// 列表渲染（List Rendering）
// ================================
// 
// 什么是列表渲染？
// - 将数组数据转换为 React 元素列表
// - 通常使用 Array.map() 方法
// 
// 重要概念 - key 属性：
// - React 要求列表中的每个元素有唯一的 key
// - key 帮助 React 识别哪些元素改变了
// - key 应该是稳定的、唯一的标识符
// - 不应该使用索引作为 key（如果列表会重排序）
// 
// 为什么需要 key？
// - 提高更新性能
// - 避免组件状态混乱
// - React 通过 key 跟踪元素
// ================================

// 导入 useState
import { useState } from 'react'

/**
 * BasicList 组件 - 基础列表渲染
 * 
 * 这个示例演示最基本的列表渲染
 * 
 * 步骤：
 * 1. 有一个数组数据
 * 2. 使用 map() 遍历数组
 * 3. 为每个元素返回一个 React 元素
 * 4. 添加唯一的 key 属性
 */
function BasicList() {
  // 水果数组（静态数据）
  const fruits = ['苹果', '香蕉', '橙子', '葡萄', '草莓']

  return (
    <div className="demo-item">
      <h3>基础列表</h3>
      {/* 
        map 方法详解：
        - fruits.map() 遍历数组中的每个元素
        - fruit 是当前元素的值
        - 返回 <li> 元素，key 设为 fruit 的值
        - 因为水果名是唯一的，所以适合作为 key
      */}
      <ul>
        {fruits.map((fruit) => (
          <li key={fruit}>{fruit}</li>
        ))}
      </ul>
    </div>
  )
}

/**
 * ObjectList 组件 - 对象数组列表
 * 
 * 这个示例演示如何渲染对象数组
 * 
 * 实际开发中很常见：
 * - API 返回的数据通常是对象数组
 * - 每个对象代表一条记录
 * 
 * key 的选择：
 * - 应该使用对象的唯一标识（如 id）
 * - 不要使用索引（如果数据会增删）
 */
function ObjectList() {
  // 用户数据数组（对象）
  const users = [
    { id: 1, name: '张三', age: 25 },
    { id: 2, name: '李四', age: 30 },
    { id: 3, name: '王五', age: 28 },
  ]

  return (
    <div className="demo-item">
      <h3>对象数组列表</h3>
      <ul>
        {/* 
          遍历对象数组：
          - user 是当前对象
          - 使用 user.id 作为 key（最佳实践）
          - 可以访问 user 的任何属性
        */}
        {users.map((user) => (
          <li key={user.id}>
            <span>{user.name}</span>
            <span>{user.age}岁</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * DynamicList 组件 - 动态列表（添加和删除）
 * 
 * 这个示例演示如何动态操作列表
 * 
 * 涉及的操作：
 * - 添加项目到列表
 * - 从列表删除项目
 * - 受控输入框
 * 
 * 状态更新模式：
 * - 添加：使用展开运算符创建新数组
 * - 删除：使用 filter 过滤数组
 */
function DynamicList() {
  // 列表项目状态（数组）
  const [items, setItems] = useState(['项目 1', '项目 2', '项目 3'])
  
  // 输入框值状态
  const [input, setInput] = useState('')

  /**
   * 添加项目函数
   * 
   * 步骤：
   * 1. 检查输入是否为空
   * 2. 创建新数组：原数组 + 新项目
   * 3. 清空输入框
   * 
   * 注意：
   * - 不能直接修改 items（如 items.push）
   * - 必须创建新数组触发重新渲染
   */
  const addItem = () => {
    if (input.trim()) {  // trim() 去除首尾空格
      // [...items, input] 创建新数组
      // ...items 展开原数组的所有元素
      // input 添加在最后
      setItems([...items, input])
      setInput('')  // 清空输入框
    }
  }

  /**
   * 删除项目函数
   * 
   * 参数：
   * - index: 要删除的项目索引
   * 
   * 使用 filter 过滤：
   * - 返回所有索引不等于目标索引的元素
   * - 相当于删除了指定元素
   */
  const removeItem = (index) => {
    // filter 遍历数组
    // _ 是当前元素（这里不使用，用下划线表示）
    // i 是当前索引
    // i !== index 表示保留索引不等于目标索引的元素
    setItems(items.filter((_, i) => i !== index))
  }

  return (
    <div className="demo-item">
      <h3>动态列表 (添加/删除)</h3>
      {/* 输入区域 */}
      <div className="button-group">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="输入新项目"
        />
        <button onClick={addItem}>添加</button>
      </div>
      {/* 
        动态列表渲染
        这里使用索引作为 key
        注意：这不是最佳实践，仅作演示
        实际开发应该使用唯一 ID
      */}
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            <span>{item}</span>
            <button onClick={() => removeItem(index)}>删除</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * TodoList 组件 - 待办事项列表
 * 
 * 这个示例演示一个完整的待办事项应用
 * 
 * 功能：
 * 1. 添加待办事项
 * 2. 切换完成状态
 * 3. 删除待办事项
 * 
 * 这是 React 的经典案例，综合运用了：
 * - useState
 * - 列表渲染
 * - 条件渲染
 * - 事件处理
 */
function TodoList() {
  // 待办事项数组状态
  // 每个对象包含：id, text, completed
  const [todos, setTodos] = useState([
    { id: 1, text: '学习 React', completed: true },
    { id: 2, text: '练习 useState', completed: false },
    { id: 3, text: '完成项目', completed: false },
  ])
  
  // 输入框值状态
  const [input, setInput] = useState('')

  /**
   * 添加待办事项
   * 
   * 使用 Date.now() 生成唯一 ID
   * 新对象的 completed 默认为 false
   */
  const addTodo = () => {
    if (input.trim()) {
      setTodos([
        ...todos,  // 展开原数组
        { id: Date.now(), text: input, completed: false }  // 添加新对象
      ])
      setInput('')  // 清空输入框
    }
  }

  /**
   * 切换完成状态
   * 
   * 参数：
   * - id: 要切换的待办事项 ID
   * 
   * 使用 map 遍历：
   * - 找到匹配 id 的对象
   * - 切换其 completed 属性
   * - 其他对象保持不变
   */
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        // 如果 id 匹配，切换 completed
        // 否则保持原样
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  /**
   * 删除待办事项
   * 
   * 使用 filter 过滤掉匹配 id 的对象
   */
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  return (
    <div className="demo-item">
      <h3>待办事项列表</h3>
      {/* 添加区域 */}
      <div className="button-group">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="添加待办事项"
          // onKeyPress 监听键盘事件
          // 按 Enter 键触发添加
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo}>添加</button>
      </div>
      {/* 
        待办事项列表
        - 使用 todo.id 作为 key（最佳实践）
        - 根据 completed 添加 CSS 类
        - 点击文字切换状态
        - 点击按钮删除
      */}
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            {/* 
              点击文字切换完成状态
              cursor: pointer 设置鼠标样式
              flex: 1 让文字占据剩余空间
            */}
            <span
              onClick={() => toggleTodo(todo.id)}
              style={{ cursor: 'pointer', flex: 1 }}
            >
              {/* 根据完成状态显示不同图标 */}
              {todo.completed ? '✓ ' : '○ '} {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>删除</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * ListRendering 组件 - 列表渲染示例集合
 * 
 * 这是一个容器组件，包含所有列表渲染相关的示例
 */
export default function ListRendering() {
  return (
    <div className="lesson">
      <h2>15-18. 列表渲染</h2>
      {/* 渲染所有列表示例 */}
      <BasicList />
      <ObjectList />
      <DynamicList />
      <TodoList />
    </div>
  )
}
