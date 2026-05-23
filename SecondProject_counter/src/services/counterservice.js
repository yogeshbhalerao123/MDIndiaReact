import { Observable } from "rxjs";

function inc(c) {
  return c + 1;
}

function dec(c) {
  return c - 1;
}

function reset(rcval, ival) {
  if (rcval === "") {
    return ival;
  } else {
    return Number(rcval);
  }
}

function add(a, b) {
  return a + b;
}

function sub(a, b) {
  return a - b;
}

// 🔥 ONLY CHANGED FUNCTION
function mul(n1, n2) {
  return new Observable((subscriber) => {
    const result = Number(n1) * Number(n2);

    setTimeout(() => {
      subscriber.next(result);
      subscriber.complete();
    }, 1000);
  });
}

function div(a, b) {
  if (b === 0) return "Cannot divide by zero";
  return a / b;
}

export const CounterService = {
  inc,
  dec,
  reset,
  add,
  sub,
  mul,
  div,
};