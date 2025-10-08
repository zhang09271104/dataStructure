const readline = async () => (await iter.next()).value;

void async function () {
    while (line = await readline()) {
        const nums = line.split(' ').map(Number);
        const n = nums.length;
        const expectedSum = (n * (n + 1)) / 2;
        const actualSum = nums.reduce((sum, num) => sum + num, 0);
        const missing = expectedSum - actualSum;
        const duplicates = nums.filter(num => nums.filter(n => n === num).length > 1);
        console.log(`${duplicates} ${missing}`);
    }
}();