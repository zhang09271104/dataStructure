/*
描述
为了测试您的开发环境配置，请编写一个程序，运行后输出一条问候信息，表达对牛客社区的欢迎。
具体而言，你需要输出的问候信息为 "Hello Nowcoder!"（注意，不含双引号）。
输入描述：
本题没有任何输入。
输出描述：
输出一行一个字符串，内容为 Hello Nowcoder! 。
 */

const rl = require("readline").createInterface({ input: process.stdin });
var iter = rl[Symbol.asyncIterator]();
const readline = async () => (await iter.next()).value;

void async function () {
    // Write your code here
    while(line = await readline()){
        let tokens = line.split(' ');
        let a = parseInt(tokens[0]);
        let b = parseInt(tokens[1]);
        console.log(a + b);
    }
}()