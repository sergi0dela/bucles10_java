const capitals = {
  Spain: 'Madrid',
  France: 'Paris',
  Italy: 'Rome',
  Germany: 'Berlin',
  Portugal: 'Lisbon',
  Poland: 'Warsaw',
  Greece: 'Athens',
  Austria: 'Vienna',
  Hungary: 'Budapest',
  Ireland: 'Dublin'
};

function getCapital(country) {
  if (capitals[country]) {
    return capitals[country];
  } else {
    return "La capital de ese país no está en la lista.";
  }
}

console.log(getCapital('Spain'));
console.log(getCapital('France'));
console.log(getCapital('USA'));
console.log(getCapital('Portugal'));