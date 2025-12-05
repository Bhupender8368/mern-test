 const mongoose = require('mongoose');

 // setting up schema for courses
 const courseSchema = new mongoose.Schema({
   courseName: {
     type: String,
     required: true,
     validate(value) {
       if (!value.match(/^[a-zA-Z0-9.\s]{3,30}$/)) {
         throw new Error(
           "Course name can contain only alphabets, numbers, spaces and dots. The length of the course name should be greater than 2 letters"
         );
       }
     },
   },
   courseDept: {
     type: String,
     required: true,
     validate(value) {
       if (!value.match(/^(MD|AD|PD|SS|CC|JC|DI|AI)$/)) {
         throw new Error("Please enter a valid department name");
       }
     },
   },
   description: {
     type: String,
     required: true,
     validate(value) {
       if (!value.match(/(?=.*[a-z].*[a-z].*[a-z].*)/)) {
         throw new Error(
           "Course description should have a length of atleast 3 words"
         );
       }
     },
   },
  duration: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
  },
  isRated: {
    type: Boolean,
    default: false,
  },

  isApplied: {
    type: Boolean,
    default: false,
  },
  noOfRatings: {
    type: Number,
    default: 0,
  },
  ratings: {
    type: Number,
    default: 0.0
  }
});

//setting up foreign key
courseSchema.virtual("courseId", {
    ref : "AppliedCourses",
    localField: "_id",
    foreignField : "courseID"
})

//setting up the Course modal
const Course = mongoose.model('Course',courseSchema);

module.exports = Course;