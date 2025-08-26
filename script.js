let boxes = document.querySelectorAll(".box")

let turn = "X";

let result = document.querySelector("#result");
let resultinfo = document.querySelector("h1");

let reset = document.querySelector("div button");

const changeturn = () => {
    if (turn == "X") {
        turn = "O";
    }
    else {
        turn = "X";
    }
}
const arr = Array(9).fill(null)

// const winposibility = [
//     [0, 1, 2],
//     [3, 4, 5],
//     [6, 7, 8],
//     [0, 3, 6],
//     [1, 4, 7],
//     [2, 5, 8],
//     [0, 4, 8],
//     [2, 4, 6]
// ]
const checkwinner = () => {
    if (
        (arr[0] != null && arr[0] == arr[1] && arr[1] == arr[2]) ||
        (arr[3] != null && arr[3] == arr[4] && arr[4] == arr[5]) ||
        (arr[6] != null && arr[6] == arr[7] && arr[7] == arr[8]) ||
        (arr[0] != null && arr[0] == arr[3] && arr[3] == arr[6]) ||
        (arr[1] != null && arr[1] == arr[4] && arr[4] == arr[7]) ||
        (arr[2] != null && arr[2] == arr[5] && arr[5] == arr[8]) ||
        (arr[0] != null && arr[0] == arr[4] && arr[4] == arr[8]) ||
        (arr[2] != null && arr[2] == arr[4] && arr[4] == arr[6])
    ) {
        resultinfo.innerText = "The Winner Is " + turn
        result.classList.add("result")
        result.classList.remove("remove")
        return true;
    }
    else if (!arr.includes(null)) {
        resultinfo.innerText = "Draw"
        result.classList.add("result")
        result.classList.remove("remove")
    }
}

boxes.forEach(box => {
    box.addEventListener('click', () => {
        const i = Number(box.id);
        arr[i] = turn;
        box.innerHTML = turn;
        box.classList.add("disable")
        checkwinner()
        changeturn()
    })
});

reset.onclick = () => {
    for (let ix = 0; ix < arr.length; ix++) {
        arr[ix] = null;
    }
    turn = "X";
    boxes.forEach(box=>{
        box.innerHTML="";
        box.classList.remove("disable")
    })
    result.classList.remove("result")
    result.classList.add("remove")
    resultinfo.innerText = ""
}


