function fibs(n) {
  const fibArray = [0, 1];
  if (n === 0) {
    return [];
  } else if (n === 1) {
    return [fibArray[0]];
  } else {
    for (i = 2; i < n; i++) {
      const newValue = fibArray[i - 1] + fibArray[i - 2];
      fibArray.push(newValue);
    }
  }
  return fibArray;
}

function fibsRec(n) {
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const prevSequence = fibsRec(n - 1);

  const newValue =
    prevSequence[prevSequence.length - 1] +
    prevSequence[prevSequence.length - 2];

  prevSequence.push(newValue);
  return prevSequence;
}

console.log(fibs(10));
console.log(fibsRec(10));
