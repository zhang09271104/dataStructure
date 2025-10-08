/*
* https://www.nowcoder.com/practice/5af18ba2eb45443aa91a11e848aa6723?tpId=37&tqId=21237&rp=1&sourceUrl=%2Fexam%2Foj%2Fta%3FtpId%3D37&difficulty=undefined&judgeStatus=undefined&tags=&title=
* */

const rl = require("readline").createInterface({ input: process.stdin });
var iter = rl[Symbol.asyncIterator]();
const readline = async () => (await iter.next()).value;

// 方法一：使用内置的sort排序
// void async function () {
//     let n = parseInt(await readline());
//     const words = [];
//     while(n--) words.push(await readline());
//     words.sort((a,b)=>a>b?1:-1);
//     words.forEach(item=>console.log(item));
// }()

// 方法二：手动排序
void async function(){
    const n = parseInt(await readline());
    let cnt = n;
    const words = []
    while(cnt--) words.push(await readline());
    for(let i = 0; i < n-1; i++){
        for(let j = i+1; j < n; j++){
            if(words[i]>words[j]) [words[i],words[j]]=[words[j],words[i]];
        }
    }
    words.forEach(item => console.log(item));
    rl.close();
}()