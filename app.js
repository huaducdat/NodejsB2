const studentModule = require("./student");

const student1 = {
  name: "An",
  scores: [8, 9, 7]
};

const student2 = {
  name: "Binh",
  scores: [6, 7, 6.5]
};

const student3 = {
  name: "Cuong",
  scores: [4, 5, 4.5]
};

studentModule.printReport(student1);
studentModule.printReport(student2);
studentModule.printReport(student3);