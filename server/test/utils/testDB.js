const mongoose = require("mongoose");
const mongoose = require("mongoose");
const Course = require("../../../mongoose/models/courses");

const courseOneObjID = new mongoose.Types.ObjectId();
const courseTwoObjID = new mongoose.Types.ObjectId();
const courseThreeObjID = new mongoose.Types.ObjectId();
const courseFourObjID = new mongoose.Types.ObjectId();
const courseFiveObjID = new mongoose.Types.ObjectId();

const courseOne = {
  _id: courseOneObjID,
  courseName: "Node.js",
  courseDept: "MD",
  description: "Node.js is used to create back-end services",
  duration: 10,
  isRated: true,
  isApplied: true,
  noOfRatings: 15,
  rating: 4.5,
};
const courseTwo = {
  _id: courseTwoObjID,
  courseName: "React.js",
  courseDept: "MD",
  description: "React.js is used to create front-end services",
  duration: 14,
  isRated: true,
  isApplied: true,
  noOfRatings: 105,
  rating: 4.3,
};
const courseThree = {
  _id: courseThreeObjID,
  courseName: "Angular",
  courseDept: "MD",
  description: "Angular is used to create front-end services",
  duration: 10,
  isRated: false,
  isApplied: false,
  noOfRatings: 10,
  rating: 4.1,
};
const courseFour = {
  _id: courseFourObjID,
  courseName: "Machine Learning",
  courseDept: "AI",
  description: "ML is used in AI",
  duration: 20,
  isRated: false,
  isApplied: false,
  noOfRatings: 0,
  rating: 3.9,
};
const courseFive = {
  _id: courseFiveObjID,
  courseName: "Springboot",
  courseDept: "MD",
  description: "Springboot is used to create back-end services",
  duration: 12,
  isRated: false,
  isApplied: false,
  noOfRatings: 0,
  rating: 4.4,
};
const setupDatabase = async () => {
  await Course.deleteMany();
  await new Course(courseOne).save();
  await new Course(courseTwo).save();
  await new Course(courseThree).save();
  await new Course(courseFour).save();
  await new Course(courseFive).save();
};

module.exports = {
  courseOne,
  courseTwo,
  courseThree,
  courseFour,
  courseFive,
  setupDatabase,
};
