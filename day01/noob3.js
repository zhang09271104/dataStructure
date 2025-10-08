/*
https://www.nowcoder.com/practice/7c3bf58fac1a4eb69fa32c2d2c379bac?tpId=383&tqId=308924&sourceUrl=%2Fexam%2Foj
描述
会说整数之后，牛牛开始尝试浮点数（小数）
输入一个浮点数x ，输出该浮点数。
输入描述：
输入一个浮点数x 。
输出描述：
输出浮点数x 。注意，由于浮点数存在误差，只要您的答案与标准答案之间的误差不超过0.001，您的答案就会被认为是正确的。
示例1
输入：1.359578
输出：1.360

//思路
let num = readline()
console.log(Number(num).toFixed(3))

*/

const rl=require('readline').createInterface({input:process.stdin})
const iter=rl[Symbol.asyncIterator]()
const readline=async ()=>(await iter.next()).value

void async function(){
    const lines=await readline()
    console.log(parseFloat(lines).toFixed(3))

    rl.close()
}()