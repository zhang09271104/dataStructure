/*
方法一：使用HashSet（推荐）
由于记账错误，给定的一个正整数序列里面，有两个数字重复了，同时缺少了一个数字。
要求写一个函数，找出序列中重复的数字和缺少的数字。（set、异或）
例如： 输入：[1, 5, 2, 2, 3]
输出：[2, 4]
附加： 如果题目为缺少x个数字，并且输入序列可能有不匹配的重复和缺少项
 */
const rl = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});
const readline = async () => (await rl[Symbol.asyncIterator]().next()).value;

void async function() {
    while (line = await readline()) {
        const nums = line.split(' ').map(Number).filter(num => !isNaN(num));
        const set = new Set();
        let duplicate = -1, missing = -1;

        // 第一遍：检测重复数字
        for (const num of nums) {
            if (set.has(num)) {
                duplicate = num;
                break;
            }
            set.add(num);
        }

        // 第二遍：检测缺失数字
        for (let i = 1; i <= nums.length + 1; i++) { // 修正范围
            if (!set.has(i)) {
                missing = i;
                break;
            }
        }

        console.log(`${duplicate} ${missing}`);
    }
    rl.close();
}();
