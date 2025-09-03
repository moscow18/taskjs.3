for (let i = 0; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

function sumWithWhile(n) {
  let i = 1;
  let sum = 0;

  while (i <= n) {
    sum += i;
    i++;
  }

  return sum;
}










console.log(sumWithWhile(10));

function multiplicationTable(n) {
  for (let i = 1; i <= 10; i++) {
    console.log(`${n} x ${i} = ${n * i}`);
  }
}
multiplicationTable(7);









function sumOfOdds(n, m) {
  let sum = 0;

  for (let i = n + 1; i < m; i++) {
    if (i % 2 !== 0) {
      sum += i;
    }
  }

  return sum;
}
console.log(sumOfOdds(1, 10));





function pumGame(n) {
  let num = 1;

  for (let i = 1; i <= n; i++) {
    let line = "";
    for (let j = 1; j <= 3; j++) {
      line += num + " ";
      num++;
    }
    line += "PUM";
    console.log(line);
    num++;
  }
}


pumGame(3);
