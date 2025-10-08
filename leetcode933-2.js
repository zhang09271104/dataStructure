/*
* https://leetcode.cn/problems/number-of-recent-calls/description/
* */
const rl = require("readline").createInterface({ input: process.stdin });
const iter = rl[Symbol.asyncIterator]();
const readline = async () => (await iter.next()).value;

class RecentCounter {
    constructor() {
        this.queue = [];
    }

    ping(t) {
        this.queue.push(t);
        while (this.queue[0] < t - 3000) {
            this.queue.shift();
        }
        return this.queue.length;
    }
}

void async function () {
    const operationsLine = await readline();
    const inputsLine = await readline();

    const operations = JSON.parse(operationsLine);
    const inputs = JSON.parse(inputsLine);
    const output = [null];
    const counter = new RecentCounter();

    for (let i = 1; i < operations.length; i++) {
        const t = inputs[i][0];
        output.push(counter.ping(t));
    }

    console.log(JSON.stringify(output));
    rl.close();
}()
