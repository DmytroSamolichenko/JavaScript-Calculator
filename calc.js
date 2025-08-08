alert("Калькулятор");

let cont = null;

do {
  let inputAction = prompt("Оберіть дію: (+), (-), (*), (/).", "Введіть символ");
  if (inputAction === "+") {

    let inputX = prompt("Введіть перше значення:", 0);
    let inputY = prompt("Введіть друге значення:", 0);

    let x = Number(inputX);
    let y = Number(inputY);

    let result = x + y;
    alert(`${x} додати ${y} дорівнює ${result}!`);
    alert(`Ваша відповідь: ${result}`);
  }
  else if (inputAction === "-") {

    let inputX = prompt("Введіть перше значення:", 0);
    let inputY = prompt("Введіть друге значення:", 0);

    let x = Number(inputX);
    let y = Number(inputY);

    let result = x - y;
    alert(`${x} мінус ${y} дорівнює ${result}!`);
    alert(`Ваша відповідь: ${result}`);
  }
  else if (inputAction === "*") {

    let inputX = prompt("Введіть перше значення:", 0);
    let inputY = prompt("Введіть друге значення:", 0);

    let x = Number(inputX);
    let y = Number(inputY);

    let result = x * y;
    alert(`${x} помножити ${y} дорівнює ${result}!`);
    alert(`Ваша відповідь: ${result}`);
  }
  else if (inputAction === "/") {

    let inputX = prompt("Введіть перше значення:", 0);
    let inputY = prompt("Введіть друге значення:", 0);

    let x = Number(inputX);
    let y = Number(inputY);

    let result = x / y;
    alert(`${x} поділити ${y} дорівнює ${result}!`);
    alert(`Ваша відповідь: ${result}`);
  }

  cont = confirm("Ви хочете продовжити використання калькулятору?");
}

while (cont == true);
