// ================================
// 表单处理（Form Handling）
// ================================
// 
// React 中的表单处理：
// - 使用"受控组件"（Controlled Components）
// - 表单数据由 React 状态管理
// - 每次输入都会更新状态
// 
// 受控组件 vs 非受控组件：
// - 受控：值由 React 状态控制（推荐）
// - 非受控：值由 DOM 自己管理（使用 useRef）
// 
// 表单的常见场景：
// 1. 输入框（input）
// 2. 文本域（textarea）
// 3. 下拉选择（select）
// 4. 复选框（checkbox）
// 5. 表单提交和验证
// ================================

// 导入 useState
import { useState } from 'react'

/**
 * ControlledInput 组件 - 受控输入框
 * 
 * 这个示例演示最基本的受控组件
 * 
 * 受控组件的工作原理：
 * 1. input 的 value 绑定到状态
 * 2. 用户输入触发 onChange 事件
 * 3. onChange 更新状态
 * 4. 状态更新导致组件重新渲染
 * 5. 新渲染的 input 显示新值
 * 
 * 这个循环确保 UI 和状态同步
 */
function ControlledInput() {
  // 输入框值状态
  const [value, setValue] = useState('')

  return (
    <div className="demo-item">
      <h3>受控输入框</h3>
      {/* 
        受控输入框的关键：
        1. value={value} - 绑定状态值
        2. onChange={(e) => setValue(e.target.value)} - 监听变化
        3. e.target.value - 获取输入框的新值
        
        注意：必须同时有 value 和 onChange
        只有 value 会变成只读输入框
      */}
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="输入内容"
      />
      {/* 实时显示输入值 */}
      <p>你输入的是: <span className="highlight">{value}</span></p>
    </div>
  )
}

/**
 * ControlledTextarea 组件 - 受控文本域
 * 
 * 这个示例演示多行文本输入
 * 
 * textarea 与 input 的区别：
 * - textarea 支持多行输入
 * - 需要设置 rows 属性控制高度
 * - 其他用法与 input 相同
 */
function ControlledTextarea() {
  // 文本域内容状态
  const [text, setText] = useState('')

  return (
    <div className="demo-item">
      <h3>受控文本域</h3>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="输入多行文本"
        rows="3"  // 显示 3 行高度
      />
      {/* 显示字符数统计 */}
      <p>字符数: {text.length}</p>
    </div>
  )
}

/**
 * ControlledSelect 组件 - 受控下拉选择
 * 
 * 这个示例演示 select 元素的受控用法
 * 
 * select 的特点：
 * - value 绑定到选中的 option 值
 * - onChange 监听选择变化
 * - 初始值应该匹配某个 option 的 value
 */
function ControlledSelect() {
  // 选中值状态
  // 初始值为空字符串，对应"选择水果"选项
  const [selected, setSelected] = useState('')

  return (
    <div className="demo-item">
      <h3>受控下拉选择</h3>
      {/* 
        select 受控绑定：
        - value={selected} 绑定选中值
        - onChange 更新选中值
      */}
      <select value={selected} onChange={(e) => setSelected(e.target.value)}>
        {/* 默认选项，value 为空 */}
        <option value="">选择水果</option>
        {/* 每个 option 的 value 会被选中时返回 */}
        <option value="apple">苹果</option>
        <option value="banana">香蕉</option>
        <option value="orange">橙子</option>
      </select>
      {/* 显示选择结果，使用 || 提供默认值 */}
      <p>你选择了: <span className="highlight">{selected || '无'}</span></p>
    </div>
  )
}

/**
 * FormSubmit 组件 - 表单提交
 * 
 * 这个示例演示表单提交的处理流程
 * 
 * 表单提交步骤：
 * 1. 用户填写表单
 * 2. 点击提交按钮
 * 3. 触发 onSubmit 事件
 * 4. 阻止默认提交行为
 * 5. 处理表单数据
 * 6. 显示提交结果
 * 
 * 重要概念：
 * - e.preventDefault() 阻止页面刷新
 * - 多字段表单使用对象存储数据
 * - 动态更新对象属性
 */
function FormSubmit() {
  // 表单数据对象状态
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  })
  
  // 提交状态 - 控制显示提交结果
  const [submitted, setSubmitted] = useState(false)

  /**
   * 输入变化处理函数
   * 
   * 这个函数处理所有输入字段的变化
   * 
   * 参数：
   * - e: 事件对象
   * - e.target.name: 输入框的 name 属性
   * - e.target.value: 输入框的新值
   * 
   * 使用动态属性名更新：
   * [e.target.name]: e.target.value
   * 这等价于：
   * if (e.target.name === 'name') {
   *   setFormData({ ...formData, name: e.target.value })
   * }
   */
  const handleChange = (e) => {
    setFormData({
      ...formData,  // 展开原数据
      // 使用 [e.target.name] 动态设置属性名
      [e.target.name]: e.target.value,
    })
  }

  /**
   * 表单提交处理函数
   * 
   * 参数：
   * - e: 提交事件对象
   * 
   * 关键：e.preventDefault()
   * - 阻止表单的默认提交行为
   * - 否则会导致页面刷新
   */
  const handleSubmit = (e) => {
    e.preventDefault()  // 阻止默认提交
    setSubmitted(true)  // 标记为已提交
    console.log('表单数据:', formData)  // 在控制台输出
  }

  // 如果已提交，显示结果
  if (submitted) {
    return (
      <div className="demo-item">
        <h3>表单提交</h3>
        <p className="highlight">✓ 提交成功!</p>
        <p>姓名: {formData.name}</p>
        <p>邮箱: {formData.email}</p>
        <button onClick={() => setSubmitted(false)}>重新填写</button>
      </div>
    )
  }

  // 否则显示表单
  return (
    <div className="demo-item">
      <h3>表单提交</h3>
      {/* 
        form 元素
        onSubmit 监听提交事件
        提交按钮会触发 handleSubmit
      */}
      <form onSubmit={handleSubmit}>
        {/* 
          每个输入框都有 name 属性
          这用于 handleChange 中识别字段
        */}
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="姓名"
          required  // HTML5 验证：必填
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="邮箱"
          required
        />
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="密码"
          required
        />
        <button type="submit">提交</button>
      </form>
    </div>
  )
}

/**
 * FormValidation 组件 - 表单验证
 * 
 * 这个示例演示实时表单验证
 * 
 * 验证流程：
 * 1. 用户输入
 * 2. 清除之前的错误
 * 3. 点击提交
 * 4. 验证输入
 * 5. 显示错误或成功消息
 * 
 * 验证方法：
 * - 使用正则表达式验证邮箱格式
 * - 条件判断显示错误消息
 */
function FormValidation() {
  // 邮箱输入状态
  const [email, setEmail] = useState('')
  
  // 错误消息状态
  const [error, setError] = useState('')
  
  // 成功状态
  const [success, setSuccess] = useState(false)

  /**
   * 邮箱验证函数
   * 
   * 使用正则表达式验证邮箱格式
   * 
   * 正则表达式解释：
   * /^[^\s@]+@[^\s@]+\.[^\s@]+$/
   * - ^ 开头
   * - [^\s@]+ 一个或多个非空格非@字符
   * - @ @符号
   * - [^\s@]+ 域名部分
   * - \. 点
   * - [^\s@]+ 顶级域名
   * - $ 结尾
   * 
   * test() 方法测试字符串是否匹配
   */
  const validateEmail = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(value)
  }

  /**
   * 提交处理函数
   * 
   * 验证步骤：
   * 1. 检查是否为空
   * 2. 检查格式是否正确
   * 3. 全部通过则成功
   */
  const handleSubmit = (e) => {
    e.preventDefault()
    
    // 验证是否为空
    if (!email) {
      setError('邮箱不能为空')
      return  // 终止函数
    }
    
    // 验证格式
    if (!validateEmail(email)) {
      setError('邮箱格式不正确')
      return  // 终止函数
    }

    // 验证通过
    setError('')  // 清除错误
    setSuccess(true)  // 显示成功
  }

  return (
    <div className="demo-item">
      <h3>表单验证</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setError('')  // 输入时清除错误
            setSuccess(false)  // 重置成功状态
          }}
          placeholder="输入邮箱"
        />
        {/* 
          条件渲染错误消息
          - 只有 error 不为空时显示
        */}
        {error && <p style={{ color: '#e94560' }}>✗ {error}</p>}
        {/* 成功消息 */}
        {success && <p className="highlight">✓ 验证成功!</p>}
        <button type="submit">验证</button>
      </form>
    </div>
  )
}

/**
 * FormExamples 组件 - 表单处理示例集合
 * 
 * 这是一个容器组件，包含所有表单相关的示例
 */
export default function FormExamples() {
  return (
    <div className="lesson">
      <h2>19-23. 表单处理</h2>
      {/* 渲染所有表示例 */}
      <ControlledInput />
      <ControlledTextarea />
      <ControlledSelect />
      <FormSubmit />
      <FormValidation />
    </div>
  )
}
