/*
*一组数字里找出唯一重复的数字
*测试用例：

输入："1 2 3 4 5 2" → 输出："第一个重复数字: 2"
输入："9 4 6 4 8" → 输出："第一个重复数字: 4"
输入："1 1 2 2" → 输出："第一个重复数字: 1"
输入："10 20 30" → 输出："没有找到重复数字"
输入："7 7 7 7" → 输出："第一个重复数字: 7"
*
* */
const rl = require("readline").createInterface({ input: process.stdin });
const readline = async () => (await rl[Symbol.asyncIterator]().next()).value;

void async function () {
    const nums = (await readline()).split(' ').map(Number);
    const seen = {};
    for (const num of nums) {
        if (num in seen) {
            console.log(num);
            rl.close();
            return;
        }
        seen[num] = true;
    }
    console.log("No duplicate");
    rl.close();
}()
