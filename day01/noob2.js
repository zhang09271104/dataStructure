/*
https://www.nowcoder.com/practice/df9ee533ef9544bfa382203c812d9b55?tpId=383&tqId=308923&sourceUrl=%2Fexam%2Foj
描述
牛牛刚刚出生，嗷嗷待哺，一开始他只能学说简单的数字，你跟他说一个整数，他立刻就能学会。

输入一个整数n,输出这个整数。

输入描述：
输入一行一个整数 n（-10000<=n<=10000）
输出描述：
输出一行一个整数，即输入的整数 n。

示例1
输入：3
输出：3
 */

const rl=require('readline').createInterface({input:process.stdin})
const iter=rl[Symbol.asyncIterator]()
const readline=async()=>(await iter.next()).value

void async function(){
    const lines=await readline()
    console.log(parseInt(lines))
    rl.close()
}()