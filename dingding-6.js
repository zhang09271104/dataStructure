/*
方法一：使用HashSet（推荐）
由于记账错误，给定的一个正整数序列里面，有两个数字重复了，同时缺少了一个数字。
要求写一个函数，找出序列中重复的数字和缺少的数字。（set、异或）
例如： 输入：[1, 5, 2, 2, 3]
输出：[2, 4]
测试用例：
输入：[1,5,2,2,3] → 输出：[2,4]
输入：[4,3,6,2,2] → 输出：[2,5]
输入：[1,2,2,4] → 输出：[2,
附加： 如果题目为缺少x个数字，并且输入序列可能有不匹配的重复和缺少项
 */
const rl = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});
const readline = async () => (await rl[Symbol.asyncIterator]().next()).value;


void async function() {
    while (line = await readline()) {
        const cleaned = line.replace(/[\[\],]/g, '').trim();
        const nums = cleaned.split(' ').map(Number).filter(num => !isNaN(num));

        if (nums.length === 0) {
            console.log(`[-1, -1]`);
            continue;
        }

        const set = new Set();
        let duplicate = -1, missing = -1;

        // 检测重复数字（保留首次出现的重复）
        for (const num of nums) {
            if (set.has(num)) {
                duplicate = num;
                break;  // 发现第一个重复后立即停止
            }
            set.add(num);
        }

        // 检测缺失数字（基于实际范围）
        const expectedLength = nums.length + 1;
        for (let i = 1; i <= expectedLength; i++) {
            if (!set.has(i)) {
                missing = i;
                // break;
            }
        }

        console.log(`[${duplicate}, ${missing}]`);
    }
    rl.close();
}();

