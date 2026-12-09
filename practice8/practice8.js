/// Задание 1 
function pickPropArray(array, prop) {
    return array
        .filter(item => prop in item)
        .map(item => item[prop]);
}

const students = [
    { name: 'Павел', age: 20 },
    { name: 'Иван', age: 20 },
    { name: 'Эдем', age: 20 },
    { name: 'Денис', age: 20 },
    { name: 'Виктория', age: 20 },
    { age: 40 }
];

const result = pickPropArray(students, 'name');

console.log(result);


/// Задание 2
function createCounter() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

const counter1 = createCounter();

counter1();
counter1();

const counter2 = createCounter();

counter2();
counter2();

/// Задание 3
function spinWords(str) {
    return str
        .split(' ')
        .map(word => {
            if (word.length >= 5) {
                return word.split('').reverse().join('');
            }

            return word;
        })
        .join(' ');
}

const result1 = spinWords("Привет от Legacy");
console.log(result1);

const result2 = spinWords("This is a test");
console.log(result2);


/// Задание 4

function twoSum(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }

    return [];
}

const nums = [2, 7, 11, 15];
const target = 9;

const result4 = twoSum(nums, target);

console.log(result4);


/// Задание 5


function longestCommonPrefix(strs) {
    if (strs.length === 0) {
        return "";
    }

    let prefix = strs[0];

    for (let i = 1; i < strs.length; i++) {
        while (!strs[i].startsWith(prefix)) {
            prefix = prefix.slice(0, -1);

            if (prefix === "") {
                return "";
            }
        }
    }

    return prefix;
}

const words = ["flower", "flow", "flight"];
const result5 = longestCommonPrefix(words);

console.log(result5);