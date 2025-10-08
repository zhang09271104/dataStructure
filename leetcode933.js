/*
* https://leetcode.cn/problems/number-of-recent-calls/description/
* */
//创建readline接口
const rl = require("readline").createInterface({input: process.stdin});
//转成异步迭代为后续控制台输入做准备
const iter = rl[Symbol.asyncIterator]();
//定义异步函数获取控制台输入的数据
const readline = async () => (await iter.next()).value;

class RecentCounter {
    constructor() {
        this.queue = [];
    }

//核心代码：某个时间点3000ms内所有请求数
    ping(t) {
        //先添加时间点入数组
        this.queue.push(t);
        while (this.queue[0] < t - 3000) {
            //如时间点不在3000ms内，则删除
            this.queue.shift();
        }
        //返回数组的长度及t时间点的3000ms内所有请求数
        return this.queue.length;
    }
}

void async function () {
    //控制台输入
    const operationsLine = await readline();
    const inputsLine = await readline();
//输入数据解析
    const operations = JSON.parse(operationsLine);
    const inputs = JSON.parse(inputsLine);
    //定义输出请求次数变量
    const output = [null];
    //实例化计数器并初始化初
    const counter = new RecentCounter();

    for (let i = 1; i < operations.length; i++) {
        //输入操作时间点
        const t = inputs[i][0];
        //将请求数添加数组
        output.push(counter.ping(t));
    }
//输出该时间点3000ms内所有请求数
    console.log(JSON.stringify(output));
    rl.close();
}()
