function getAverage(scores) {
  let total = 0;

  for (let score of scores) {
    total += score;
  }

  return total / scores.length;
}

function getRank(average) {
  if (average >= 8) {
    return "Gioi";
  } else if (average >= 6.5) {
    return "Kha";
  } else if (average >= 5) {
    return "Trung binh";
  } else {
    return "Yeu";
  }
}

function printReport(student) {
  const average = getAverage(student.scores);
  const rank = getRank(average);

  console.log("Ten:", student.name);
  console.log("Diem:", student.scores);
  console.log("Diem trung binh:", average.toFixed(2));
  console.log("Xep loai:", rank);
  console.log("------------------------");
}

module.exports = {
  getAverage,
  getRank,
  printReport
};