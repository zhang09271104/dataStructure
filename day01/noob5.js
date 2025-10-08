/*
https://www.nowcoder.com/practice/9d381551b6ab40c4b5c3c8d60fe4066e?tpId=383&tqId=11211109&sourceUrl=%2Fexam%2Foj描述
无论输入了什么，您都应输出所输入的内容，输出之间以换行隔开。
特别的，对于浮点数，由于浮点数精度问题，你需要保留一位小数后输出。
具体的输入内容，请参考输入格式。
输入描述：
输入包含5 行：
第一行为一个整数a（-10的9次方<=a<=10的9次方）.
第二行为一个整数b(-10的18次方<=a<=10的18次方).
第三行为一个浮点数c(-10的9次方<=a<=10的9次方).
第四行为一个小写字母d.
第五行为一个字符串e(e中不含空格或换行符).
输出描述：
输出 5 行，且每行都与对应行输入内容完全相同。特别的，对于浮点数 c，由于浮点数精度问题，你需要 保留一位小数 后输出。
示例1
输入：
114
1145141919810
3.1415926
k
WangZai666!
输出：
114
1145141919810
3.1
k
WangZai666!
 */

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