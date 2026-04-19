// ================================
// 自定义 Hook（Custom Hooks）
// ================================
// 
// 什么是自定义 Hook？
// - 自定义 Hook 是 JavaScript 函数
// - 函数名以 "use" 开头（如 useLocalStorage）
// - 内部可以调用其他 Hook（useState, useEffect 等）
// - 用于在组件之间共享状态逻辑
// 
// 为什么要使用自定义 Hook？
// 1. 避免重复代码
// 2. 将复杂逻辑封装
// 3. 提高代码可测试性
// 4. 更好的代码组织
// 
// 自定义 Hook 的规则：
// 1. 函数名必须以 "use" 开头
// 2. 只能从组件或其他 Hook 中调用
// 3. 每次调用都应该有独立的状态
// ================================

// 导入 useState 和 useEffect
import { useState, useEffect } from 'react'

// ================================
// 自定义 Hook 1: useLocalStorage
// ================================
/**
 * useLocalStorage - 持久化状态到 localStorage 的 Hook
 * 
 * 功能：
 * - 将状态同步到浏览器的 localStorage
 * - 页面刷新后数据不会丢失
 * - 自动序列化和反序列化
 * 
 * 参数：
 * - key: localStorage 中的键名
 * - initialValue: 初始值
 * 
 * 返回：
 * - [storedValue, setStoredValue]（与 useState 相同）
 * 
 * 使用场景：
 * - 用户偏好设置
 * - 表单草稿保存
 * - 主题选择
 * - 记住登录状态
 */
function useLocalStorage(key, initialValue) {
  // 初始化状态时尝试从 localStorage 读取
  // useState 接收一个函数作为参数（惰性初始化）
  // 这个函数只在首次渲染时执行
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // 从 localStorage 获取数据
      const item = window.localStorage.getItem(key)
      // 如果存在数据，解析 JSON 并返回
      // 如果不存在，返回初始值
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      // 如果解析失败（如数据损坏），返回初始值
      console.error(error)
      return initialValue
    }
  })

  // 当 storedValue 或 key 改变时，保存到 localStorage
  useEffect(() => {
    try {
      // 将值序列化为 JSON 字符串并保存
      window.localStorage.setItem(key, JSON.stringify(storedValue))
    } catch (error) {
      // 如果保存失败（如存储空间已满），记录错误
      console.error(error)
    }
  }, [key, storedValue])  // 依赖：key 和 storedValue 改变时执行

  // 返回状态和更新函数
  // 使用方式与 useState 完全相同
  return [storedValue, setStoredValue]
}

// ================================
// 自定义 Hook 2: useFetch
// ================================
/**
 * useFetch - 模拟数据获取的 Hook
 * 
 * 功能：
 * - 模拟网络请求
 * - 管理加载状态、数据和错误
 * - 自动在依赖改变时重新获取
 * 
 * 参数：
 * - url: 请求的 URL（这里仅作演示）
 * 
 * 返回：
 * - { data, loading, error } 对象
 *   - data: 请求的数据
 *   - loading: 是否正在加载
 *   - error: 错误信息
 * 
 * 真实项目中的改进：
 * - 使用 fetch 或 axios 发送真实请求
 * - 添加取消请求的逻辑
 * - 添加重试机制
 * - 添加缓存
 */
function useFetch(url) {
  // 数据状态
  const [data, setData] = useState(null)
  
  // 加载状态
  const [loading, setLoading] = useState(true)
  
  // 错误状态
  const [error, setError] = useState(null)

  // 模拟数据获取
  useEffect(() => {
    // 异步获取数据函数
    const fetchData = async () => {
      try {
        // 开始加载
        setLoading(true)
        
        // 模拟网络延迟（1秒）
        // 真实项目中这里应该是 fetch(url)
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // 模拟返回数据
        const mockData = [
          { id: 1, title: 'React 基础教程' },
          { id: 2, title: 'Hooks 深入' },
          { id: 3, title: '组件设计模式' },
        ]
        
        // 设置数据，清除错误
        setData(mockData)
        setError(null)
      } catch (err) {
        // 设置错误，清除数据
        setError(err)
        setData(null)
      } finally {
        // 无论成功或失败，都结束加载
        setLoading(false)
      }
    }

    // 调用获取数据函数
    fetchData()
  }, [url])  // 依赖：url 改变时重新获取

  // 返回对象，方便解构使用
  return { data, loading, error }
}

// ================================
// 自定义 Hook 3: useToggle
// ================================
/**
 * useToggle - 简单布尔值切换的 Hook
 * 
 * 功能：
 * - 切换布尔值状态
 * - 提供 toggle 函数
 * 
 * 参数：
 * - initialValue: 初始布尔值（默认 false）
 * 
 * 返回：
 * - [value, toggle]
 *   - value: 当前布尔值
 *   - toggle: 切换函数
 * 
 * 使用场景：
 * - 显示/隐藏元素
 * - 开关切换
 * - 模态框打开/关闭
 * - 菜单展开/收起
 */
function useToggle(initialValue = false) {
  // 布尔值状态
  const [value, setValue] = useState(initialValue)
  
  // 切换函数
  // 取反当前值
  const toggle = () => setValue(v => !v)
  
  // 返回当前值和切换函数
  return [value, toggle]
}

// ================================
// 使用自定义 Hook 的示例组件
// ================================

/**
 * UseLocalStorageDemo 组件 - useLocalStorage 使用示例
 * 
 * 演示如何使用自定义 Hook
 * 用法与 useState 完全相同
 */
function UseLocalStorageDemo() {
  // 使用 useLocalStorage 代替 useState
  // 数据会自动保存到 localStorage
  const [name, setName] = useLocalStorage('userName', '')

  return (
    <div className="demo-item">
      <h3>useLocalStorage</h3>
      <p>数据会保存到 localStorage，刷新页面不会丢失</p>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="输入你的名字"
      />
      <p>你好, <span className="highlight">{name || '访客'}</span>!</p>
    </div>
  )
}

/**
 * UseFetchDemo 组件 - useFetch 使用示例
 * 
 * 演示如何使用自定义 Hook 获取数据
 */
function UseFetchDemo() {
  // 调用 useFetch 获取数据
  // 解构返回的对象
  const { data, loading, error } = useFetch('https://api.example.com/courses')

  return (
    <div className="demo-item">
      <h3>useFetch (模拟)</h3>
      {/* 根据加载状态显示不同内容 */}
      {loading && <p>加载中...</p>}
      {/* 显示错误 */}
      {error && <p style={{ color: '#e94560' }}>加载失败</p>}
      {/* 显示数据 */}
      {data && (
        <ul>
          {data.map(item => (
            <li key={item.id}>{item.title}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

/**
 * UseToggleDemo 组件 - useToggle 使用示例
 * 
 * 演示如何使用自定义 Hook 切换状态
 */
function UseToggleDemo() {
  // 使用 useToggle 切换开关
  const [isOn, toggle] = useToggle(false)

  return (
    <div className="demo-item">
      <h3>useToggle</h3>
      <p>状态: <span className="highlight">{isOn ? '开 ✓' : '关 ✗'}</span></p>
      <button onClick={toggle}>切换</button>
    </div>
  )
}

/**
 * CustomHooks 组件 - 自定义 Hook 示例集合
 * 
 * 这是一个容器组件，包含所有自定义 Hook 相关的示例
 */
export default function CustomHooks() {
  return (
    <div className="lesson">
      <h2>28-30. 自定义 Hook</h2>
      {/* 自定义 Hook 的概念说明 */}
      <p style={{ color: '#b8b8b8', marginBottom: '1rem' }}>
        自定义 Hook 是可以复用的状态逻辑封装
      </p>
      {/* 渲染所有自定义 Hook 示例 */}
      <UseLocalStorageDemo />
      <UseFetchDemo />
      <UseToggleDemo />
    </div>
  )
}
