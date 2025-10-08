/*
1. 说说var、let、const之间的区别?
1.1. var
1.2. let
1.3. const
1.4. 区别
1.4.1. 变量提升
1.4.2. 暂时性死区
1.4.3. 块级作用域
1.4.4. 重复声明
1.4.5. 修改声明的变量
1.4.6. 使用

2. ES6中数组新增了哪些扩展？
2.1. 扩展运算符的应用
2.2. 构造函数新增的方法
2.2.1. Array.from()
2.2.2. Array.of()
2.2.3. 实例对象新增的方法
    关于数组实例对象新增的方法有如下：
    • copyWithin()
    • find()、findIndex()
    • fill()
    • entries()，keys()，values()
    • includes()
    • flat()，flatMap()
2.2.4. copyWithin()
2.2.5. find()、findIndex()
2.2.6. fill()
2.2.7. entries()，keys()，values()
2.2.8. includes()
2.2.9. flat()，flatMap()
2.2.10. 数组的空位
2.2.11. 排序稳定性

3. 函数新增了哪些扩展？
3.1. 参数
3.2. 属性
3.2.1. 函数的length属性
3.2.2. name属性
3.3. 作用域
3.4. 严格模式
3.5. 箭头函数

4. 对象新增了哪些扩展？
4.1. 属性的简写
4.2. 属性名表达式
4.3. super关键字
4.4. 扩展运算符的应用
4.5. 属性的遍历
4.6. 对象新增的方法
4.6.1. Object.is()
4.6.2. Object.assign()
4.6.3. Object.getOwnPropertyDescriptors()
4.6.4. Object.setPrototypeOf()
4.6.5. Object.getPrototypeOf()
4.6.6. Object.keys()
4.6.7. Object.values()
4.6.8. Object.entries()
4.6.9. Object.fromEntries()

5. 你是怎么理解ES6中 Promise的？使用场景？
5.1. 介绍
5.1.1. 状态
    promise 对象仅有三种状态
    • pending （进行中）
    • fulfilled （已成功）
    • rejected （已失败）
5.1.2. 特点
5.1.3. 流程
5.2. 用法
5.2.1. 实例方法
5.2.1.1. then()
5.2.1.2. catch
5.2.1.3. finally()
5.2.2. 构造函数方法
    Promise 构造函数存在以下方法：
    • all()
    • race()
    • allSettled()
    • resolve()
    • reject()
    • try()
5.2.3. all()
5.2.4. race()
5.2.5. allSettled()
5.2.5.1. resolve()
5.2.5.2. reject()
5.3. 使用场景


6. 你是怎么理解ES6中Module的？使用场景？
6.1. 介绍
6.1.1. 为什么需要模块化
6.1.2. AMD
6.1.3. CommonJs
6.2. 二、使用
6.2.1. export
6.2.2. import
6.2.3. 动态加载
6.2.4. 复合写法
6.3. 使用场景

7. 你是怎么理解ES6中 Generator的？使用场景？
7.1. 介绍
7.1.1. Generator函数
7.2. 使用
7.3. 异步解决方案
7.3.1. 回调函数
7.3.2. Promise
7.3.3. generator
7.3.4. async/await
7.3.5. 区别
7.4. 使用场景

8. 你是怎么理解ES6中 Decorator 的？使用场景？
8.1. 介绍
8.2. 用法
8.2.1. 类的装饰
8.2.2. 类属性的装饰
8.2.3. 注意
8.3. 使用场景

9. 你是怎么理解ES6新增Set、Map两种数据结构的？
9.1. Set
9.1.1. 增删改查
    Set 的实例关于增删改查的方法：
    • add()
    • delete()
    • has()
    • clear()
9.1.2. add()
9.1.3. delete()
9.1.4. has()
9.1.5. clear()
9.1.6. 遍历
Set 实例遍历的方法有如下：
    关于遍历的方法，有如下：
    • keys()：返回键名的遍历器
    • values()：返回键值的遍历器
    • entries()：返回键值对的遍历器
    • forEach()：使用回调函数遍历每个成员
9.2. Map
9.2.1. 增删改查
    Map 结构的实例针对增删改查有以下属性和操作方法：
    • size 属性
    • set()
    • get()
    • has()
    • delete()
    • clear()
9.2.2. size
9.2.3. set()
9.2.4. get()
9.2.5. has()
9.2.6. delete()
9.2.7. clear()
9.2.8. 遍历
    Map 结构原生提供三个遍历器生成函数和一个遍历方法：
    • keys()：返回键名的遍历器
    • values()：返回键值的遍历器
    • entries()：返回所有成员的遍历器
    • forEach()：遍历 Map 的所有成员
9.3. WeakSet 和 WeakMap
9.3.1. WeakSet
9.3.2. WeakMap

10. 你是怎么理解ES6中Proxy的？使用场景?
10.1. 介绍
10.2. 用法
10.2.1. 参数
10.2.2. handler解析
    关于 handler 拦截属性，有如下：
    • get(target,propKey,receiver)：拦截对象属性的读取
    • set(target,propKey,value,receiver)：拦截对象属性的设置
    • has(target,propKey)：拦截 propKey in proxy 的操作，返回一个布尔值
    • deleteProperty(target,propKey)：拦截 delete proxy[propKey] 的操作，返回一个布尔值
    • ownKeys(target)：拦截 Object.keys(proxy) 、 for...in 等循环，返回一个数组
    • getOwnPropertyDescriptor(target, propKey)：拦截
    Object.getOwnPropertyDescriptor(proxy, propKey) ，返回属性的描述对象
    • defineProperty(target, propKey, propDesc)：拦截 Object.defineProperty(proxy,
    propKey, propDesc） ，返回一个布尔值
    • preventExtensions(target)：拦截 Object.preventExtensions(proxy) ，返回一个布尔值
    • getPrototypeOf(target)：拦截 Object.getPrototypeOf(proxy) ，返回一个对象
    • isExtensible(target)：拦截 Object.isExtensible(proxy) ，返回一个布尔值
    • setPrototypeOf(target, proto)：拦截 Object.setPrototypeOf(proxy, proto) ，返回一
    个布尔值
    • apply(target, object, args)：拦截 Proxy 实例作为函数调用的操作
    • construct(target, args)：拦截 Proxy 实例作为构造函数调用的操作
10.2.3. Reflect
10.2.4. get()
10.2.5. set()
10.2.6. deleteProperty()
10.2.7. 取消代理
10.3. 使用场景
    Proxy 其功能非常类似于设计模式中的代理模式，常用功能如下：
    • 拦截和监视外部对对象的访问
    • 降低函数或类的复杂度
    • 在复杂操作前对操作进行校验或对所需资源进行管理

 */