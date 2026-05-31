export const addMany = (...numbers) => {
    let sum = 0;

    for (let num of numbers) {
        sum += num;
    }

    return sum;
};

export const subMany = (...numbers) => {
    let res = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        res -= numbers[i];
    }

    return res;
};

export const mulMany = (...numbers) => {
    let res = 1;

    for (let num of numbers) {
        res *= num;
    }

    return res;
};

export const divMany = (...numbers) => {
    let res = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        res /= numbers[i];
    }

    return res;
};

export const modMany = (...numbers) => {
    let res = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        res %= numbers[i];
    }

    return res;
};