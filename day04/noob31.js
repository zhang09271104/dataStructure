const rl = require('readline').createInterface({input: process.stdin})
const iter = rl[Symbol.asyncIterator]()
const readline = async () => (await iter.next()).value

//判断是否是素数
function isPrimeNumber(num) {
    if (num <= 1) return false;          // 0、1、负数
    if (num === 2 || num === 3) return true;
    if (num % 2 === 0 || num % 3 === 0) return false;
    for (let i = 5; i <= num; i++) {
        if (num % i === 0 && i !== num) {
            return false
        }

    }
    return true

}


void async function () {
    const lines = parseInt(await readline())


    rl.close()
}()