const rl = require('readline').createInterface({input: process.stdin})
const iter = rl[Symbol.asyncIterator]()
const readline = async () => (await iter.next()).value

void async function () {
    // let lines=await readline()
    const arr = []

    for (let i = 0; i < 5; i++) {
        let line = await readline()
        arr.push(line)
    }
    if (arr[0] >= -10e9 && arr[0] < 10e9) {
        console.log(parseInt(arr[0]))
    } else {
        console.log('非法整数')
        return
    }
    if (arr[1] > - (10n ** 18n) && arr[1] < 10n ** 18n) {
        console.log(arr[1].toString())
    } else {
        console.log('非法整数')
    }
    if (arr[2] > -10e9 && arr[2] < 10e9) {
        console.log(parseFloat(arr[2]).toFixed(1))
    } else {
        console.log('非法浮点数')
    }
    if (/[a-z]/.test(arr[3])) {
        console.log(arr[3])
    } else {
        console.log('非法字符串')
    }
    if (!/\s/.test(arr[4])) {
        console.log(arr[4])
    } else {
        console.log('非法字符串,含有空白字符或者换行符')
    }

    rl.close()
}()