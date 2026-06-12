let count = 1;
let currentTurn = document.querySelector("#turn");

let div_1 = document.querySelector("#box-1");
let div_2 = document.querySelector("#box-2");
let div_3 = document.querySelector("#box-3");
let div_4 = document.querySelector("#box-4");
let div_5 = document.querySelector("#box-5");
let div_6 = document.querySelector("#box-6");
let div_7 = document.querySelector("#box-7");
let div_8 = document.querySelector("#box-8");
let div_9 = document.querySelector("#box-9");

let turnChange = (e) => {
    let div = e.currentTarget;
    if (div.innerText == "")
        if (count % 2 === 0) {
            currentTurn.innerText = "Player 1's Turn";
            div.innerText = "X";
        } else {
            currentTurn.innerText = "Player 2's Turn";
            div.innerText = "O";
        }
    count++;
}

let endCheck = () => {
    let winner = ""; 

    if (div_1.innerText !== "" && div_1.innerText === div_2.innerText && div_2.innerText === div_3.innerText)
        winner = div_1.innerText;
    else if (div_4.innerText !== "" && div_4.innerText === div_5.innerText && div_5.innerText === div_6.innerText)
        winner = div_4.innerText;
    else if (div_7.innerText !== "" && div_7.innerText === div_8.innerText && div_8.innerText === div_9.innerText)
        winner = div_7.innerText;
    else if (div_1.innerText !== "" && div_1.innerText === div_4.innerText && div_4.innerText === div_7.innerText)
        winner = div_1.innerText;
    else if (div_2.innerText !== "" && div_2.innerText === div_5.innerText && div_5.innerText === div_8.innerText)
        winner = div_2.innerText;
    else if (div_3.innerText !== "" && div_3.innerText === div_6.innerText && div_6.innerText === div_9.innerText)
        winner = div_3.innerText;
    else if (div_1.innerText !== "" && div_1.innerText === div_5.innerText && div_5.innerText === div_9.innerText)
        winner = div_1.innerText;
    else if (div_3.innerText !== "" && div_3.innerText === div_5.innerText && div_5.innerText === div_7.innerText)
        winner = div_3.innerText;

    if (winner != "") {
        console.log("Game is Finished!!");
        div_1.removeEventListener("click", turnChange);
        div_1.removeEventListener("click", endCheck);
        div_2.removeEventListener("click", turnChange);
        div_2.removeEventListener("click", endCheck);
        div_3.removeEventListener("click", turnChange);
        div_3.removeEventListener("click", endCheck);
        div_4.removeEventListener("click", turnChange);
        div_4.removeEventListener("click", endCheck);
        div_5.removeEventListener("click", turnChange);
        div_5.removeEventListener("click", endCheck);
        div_6.removeEventListener("click", turnChange);
        div_6.removeEventListener("click", endCheck);
        div_7.removeEventListener("click", turnChange);
        div_7.removeEventListener("click", endCheck);
        div_8.removeEventListener("click", turnChange);
        div_8.removeEventListener("click", endCheck);
        div_9.removeEventListener("click", turnChange);
        div_9.removeEventListener("click", endCheck);
        if (winner == "O")
            currentTurn.innerText = "Player 1 Won!!";
        else if (winner == "X")
            currentTurn.innerText = "Player 2 Won!!";
    } else
        console.log("Game Continues");

    if (div_1.innerText !== "" && div_2.innerText !== "" && div_3.innerText !== "" && div_4.innerText !== "" && div_5.innerText !== "" && div_6.innerText !== "" && div_7.innerText !== "" && div_8.innerText !== "" && div_9.innerText !== "" && winner === "") {
        console.log("Game is Finished!!");
        div_1.removeEventListener("click", turnChange);
        div_1.removeEventListener("click", endCheck);
        div_2.removeEventListener("click", turnChange);
        div_2.removeEventListener("click", endCheck);
        div_3.removeEventListener("click", turnChange);
        div_3.removeEventListener("click", endCheck);
        div_4.removeEventListener("click", turnChange);
        div_4.removeEventListener("click", endCheck);
        div_5.removeEventListener("click", turnChange);
        div_5.removeEventListener("click", endCheck);
        div_6.removeEventListener("click", turnChange);
        div_6.removeEventListener("click", endCheck);
        div_7.removeEventListener("click", turnChange);
        div_7.removeEventListener("click", endCheck);
        div_8.removeEventListener("click", turnChange);
        div_8.removeEventListener("click", endCheck);
        div_9.removeEventListener("click", turnChange);
        div_9.removeEventListener("click", endCheck);
        currentTurn.innerText = "Game Ended in a Tie";
    }
}

div_1.addEventListener("click", turnChange);
div_1.addEventListener("click", endCheck);
div_2.addEventListener("click", turnChange);
div_2.addEventListener("click", endCheck);
div_3.addEventListener("click", turnChange);
div_3.addEventListener("click", endCheck);
div_4.addEventListener("click", turnChange);
div_4.addEventListener("click", endCheck);
div_5.addEventListener("click", turnChange);
div_5.addEventListener("click", endCheck);
div_6.addEventListener("click", turnChange);
div_6.addEventListener("click", endCheck);
div_7.addEventListener("click", turnChange);
div_7.addEventListener("click", endCheck);
div_8.addEventListener("click", turnChange);
div_8.addEventListener("click", endCheck);
div_9.addEventListener("click", turnChange);
div_9.addEventListener("click", endCheck);