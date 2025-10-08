/*
 * https://www.nowcoder.com/practice/99ddb1a6e71d47dcbbe4f272aba532b8?tpId=389&tqId=11262076&sourceUrl=%2Fexam%2Foj%3FquestionJobId%3D10%26subTabName%3Donline_coding_page
 *
 * 描述：
牛客推出了新手入门、算法入门、算法进阶三部曲题单。
设：
• n — 至少刷过任意一个题单的人数；
• a — 刷过新手入门的人数；
• b — 刷过算法入门的人数；
• c — 刷过算法进阶的人数；
• d — 恰好刷过其中任意两个题单的总人数。
数据保证存在唯一非负整数解，请计算同时刷过全部三部曲的人数。
输入描述：
第一行输入整数 T(1≦T≦1000)— 测试用例数量。
接下来 T 行，每行五个整数 n,a,b,c,d(1≦n,a,b,c,d≦10的9次方)。
输出描述：
对于每个用例输出一行，一个整数表示同时刷过全部三部曲的人数。
输出描述：
对于每个用例输出一行，一个整数表示同时刷过全部三部曲的人数。

示例1
输入：
1
28 16 16 22 12
输出：7
*
* 以下是基于容斥原理的数学推导实现方案：

数学原理
根据容斥原理，三部曲题单的覆盖人数关系为：
n = a + b + c - d - 2x
其中x表示同时刷过三部曲的人数。由此可得：
x = (a + b + c - d - n)/2
*
* 示例用例：
输入：
1
28 16 16 22 12
输出：
7

边界测试：
输入：
1
1 1 1 1 0
输出：
0

大数测试：
输入：
1
1000000000 500000000 600000000 700000000 200000000
输出：
100000000

多组测试：
输入：
2
10 5 6 7 3
20 10 12 15 8
输出：
2
5
 *
 *
 * */

const rl = require("readline").createInterface({ input: process.stdin });
var iter = rl[Symbol.asyncIterator]();
const readline = async () => (await iter.next()).value;

void async function() {
    const T = parseInt(await readline());
    for(let i = 0; i < T; i++) {
        const [n, a, b, c, d] = (await readline()).split(' ').map(Number);
        const x = Math.floor((a + b + c - d - n) / 2);
        console.log(x);
    }
    rl.close();
}();
