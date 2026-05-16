
function fx() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("fx executed");
      resolve();
    }, 1000);
  });
}

function fy() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("fy executed");
      resolve();
    }, 1000);
  });
}

function fz() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("fz executed");
      resolve();
    }, 1000);
  });
}

async function runSequence() {
  await fx();
  await fy();
  await fz();
}

runSequence();