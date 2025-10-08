/*
*一组数字里找出唯一重复的数字
* */
const rl = require("readline").createInterface({ input: process.stdin });
var iter = rl[Symbol.asyncIterator]();
const readline = async () => (await iter.next()).value;

void async function () {
    // 读取输入行并解析为数字数组
    while(line = await readline()){
        const nums = line.split(' ').map(Number);
        const numSet = new Set();
        let duplicate = null;

        // 查找重复数字
        for (const num of nums) {
            if (numSet.has(num)) {
                duplicate = num;
                break;
            }
            numSet.add(num);
        }

        console.log(duplicate !== null ? duplicate : "No duplicate found");
    }
}()
