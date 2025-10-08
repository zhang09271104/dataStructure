/*
https://www.nowcoder.com/practice/fa8bde2f612749c9813262a146488c9d?tpId=383&tqId=11211048&sourceUrl=%2Fexam%2Foj
描述
会说浮点数（小数）之后，牛牛开始尝试字符串。

输入一个仅由大写字母、小写字母和数字构成的字符串 s，长度为 n，其中1<=n<=10000.请输出该字符串。
输入描述：
输入一行一个长度为 n，且只由大写字母、小写字母和数字构成的字符串s(1<=n<=10000).
输出描述：
输出字符串s。
示例1
输入：nowcoder
输出：nowcoder

 */

const rl = require('readline').createInterface({input: process.stdin})
const iter = rl[Symbol.asyncIterator]()
const readline = async () => (await iter.next()).value

void async function () {
    const lines = await readline()
    const reg = /^[A-Za-z0-9]+$/
    if (reg.test(lines) && lines.length >= 1 && lines.length <= 10000) {
        console.log(lines);

    } else {
        console.log('输入不符合要求');
    }

    rl.close()
}()