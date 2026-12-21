function studentarr(id, name, email, course, marks, city, isactive) {
  this.id = id;
  this.name = name;
  this.email = email;
  this.course = course;
  this.marks = marks;
  this.city = city;
  this.isactive = isactive;
}

const s1 = new studentarr(1,"Rahul Patil","rahul@gmail.com","MERN stack",85,"Pune",true)
const s2 = new studentarr(2,"Priya Sharma","priya@gmail.com","JAVA",92,"Mumbai",true)
const s3 = new studentarr(3,"Amit Deshmukh","amit@gmail.com","PYTHON",68,"Pune",false)
const s4 = new studentarr(4," Sneha Joshi  ","sneha@gmail.com","MERN stack",75,"Nashik",true)
const s5 = new studentarr(5,"Rohan Shinde","rohan@gmail.com","JAVA",55,"Mumbai",true)
const s6 = new studentarr(6,"Neha Powar","neha@gmail.com","PYTHON",88,"Pune",true)

const studentarray = [s1,s2,s3,s4,s5,s6]
console.log(studentarray)

//1.
// studentarray.map((e) => `name :${e.name} , eamil :${e.email} ,course :${e.course}`+e).forEach(e => {
//     console.log(e)
// });
//2.
// studentarray
// .filter((e) => e.course === "MERN stack")
// .forEach((e) => console.log(e));
//3.
// studentarray.filter((e) => e.marks >= 75).forEach((e) => console.log(e));
//4.
// const res = studentarray.find((e) => e.id == 3);
// console.log(res);
//5.
// studentarray.sort((a, b) => b.marks - a.marks);
// console.log(studentarray);
//6.
studentarray.map((e) => e.name.toUpperCase())
.forEach((e) => console.log(e));