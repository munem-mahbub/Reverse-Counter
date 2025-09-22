// let counterElements = document.querySelectorAll('.counter-box');
// let countersArray = Array.from(counterElements);

// countersArray.map(item => {
//   let count = 0;

//   let increment = () => {
//     count++;
//     item.innerHTML = count;

//     if (count === parseInt(item.dataset.number)) {
//       clearInterval(timer);
//     }
//   };

//   let timer = setInterval(increment, 1000 / item.dataset.number);
// });

let counterElements = document.querySelectorAll(".counter-box");
let countersArray = Array.from(counterElements);

countersArray.map((item) => {
  let count = parseInt(item.dataset.number);
  item.innerHTML = count;

  let decrement = () => {
    count--;
    item.innerHTML = count;

    if (count === 0) {
      clearInterval(timer);
    }
  };

  let timer = setInterval(() => {
    decrement();
  }, 10000 / item.dataset.number);
});
