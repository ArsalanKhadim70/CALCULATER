var x = document.getElementById("input")
function main(value) {
    input.value += value;
}
function main1() {
    input.value = "";

}
function calculateResult() {
    try {
        input.value = eval(input.value);
    } catch (error) {
        input.value = 'Error';
    }
}