const rl = require('readline').createInterface({input: process.stdin})
const iter = rl[Symbol.asyncIterator]()
const readline = async () => (await iter.next()).value

void async function () {
    const lines = (await readline()).split(' ')
    const a = parseInt(lines[0])
    const b = parseInt(lines[1])

    if (a >= 1 && b >= 1 && a <= 100000 && b <= 100000) {
        if (a < b) {
            console.log('<')
        } else if (a === b) {
            console.log('=')
        } else {
            console.log('>')
        }

    } else {
        console.log('输入数字非法')
    }

    rl.close()
}()