//CommonJS 
let data = 'hello world';

function funcA() {
    console.log('Hey Hey Hey');
}

function funcB(n1,n2) {
    return n1 + n2;
}

module.exports = {
    data, 
    funcA, 
    funcB
};