/*
*一组数字里找出唯一重复的数字
* 测试用例：

输入："1 2 3 4 5 2" → 输出："唯一重复的数字是: 2"
输入："9 4 6 4 8" → 输出："唯一重复的数字是: 4"
输入："1 1 2 2" → 输出："唯一重复的数字是: 1"
输入："10 20 30" → 输出："没有找到重复数字"
输入："7 7 7 7" → 输出："唯一重复的数字是: 7"
* */

const rl = require("readline").createInterface({ input: process.stdin });
const readline = async () => (await rl[Symbol.asyncIterator]().next()).value;

void async function () {
    const nums = (await readline()).split(' ').map(Number);
    const frequency = {};
    let duplicate = null;

    for (const num of nums) {
        if (frequency[num]) {
            duplicate = num;
            break;
        }
        frequency[num] = 1;
    }

    if (duplicate !== null) {
        console.log(`唯一重复的数字是: ${duplicate}`);
    } else {
        console.log("没有找到重复数字");
    }
    rl.close();
}()
