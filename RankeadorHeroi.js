function balanceHero(numWins = 0, numLose = 0) {
  const balance = numWins - numLose;

  if (balance <= 10) {
    return console.log(`O Herói possui ${balance} vitórias de saldo e está no nivel Ferro`);
  } else if (balance > 10 && balance <= 20) {
    return console.log(`O Herói possui ${balance} vitórias de saldo e está no nivel Bronze`);
  } else if (balance > 30 && balance <= 50) {
    return console.log(`O Herói possui ${balance} vitórias de saldo e está no nivel Prata`);
  } else if (balance > 50 && balance <= 80) {
    return console.log(`O Herói possui ${balance} vitórias de saldo e está no nivel Ouro`);
  } else if (balance > 80 && balance <= 90) {
    return console.log(`O Herói possui ${balance} vitórias de saldo e está no nivel Diamante`);
  } else if (balance > 90 && balance <= 100) {
    return console.log(`O Herói possui ${balance} vitórias de saldo e está no nivel Lendario`);
  } else {
    return console.log(`O Herói possui ${balance} vitórias de saldo e está no nivel Imortal`);
  }
}


balanceHero(50, 30);
