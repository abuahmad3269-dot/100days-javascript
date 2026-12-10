const prompt = require ("prompt-sync") ();
function getNumbersOfStudents()
	let students = Number(prompt ("Enter number of students:"));
	return students;
}
function getQuizScores () {
	let quizScore = Number(prompt(Enter quiz scores:"))
	return quizScore;
	}
function enterScores(students, quiz scores) {
	let scores = [];
	for (let row = 0; row < students; row++) {
		scores[row] = [];
		console.log("\n Enter scores for students" + (row + 1));
		for (let column = 0; column < quiz scores; column++) {
			scores[row][column] = Number(prompt("Quiz scores" + (count) + ": "));
		}
	}
	return scores;
}
	function calculateStudentsAverage(quiz scores) {
		console.log("\n Student Average");
		for (let column = 0; column < quiz scores[row].length; column++) {
			total = total + scores[row][column];
		}
		let average = total / scores [row][column];
		console.log("Student" (row + 1) + " Average = " + average );
		}
	}
function calculateQuizAverage(scores){
	console.log("\n QuizScores Averages ");
	for (let column = 0; column < scores[0].length; column++) {
		let total = 0;
		for (let row = 0; row < scores.length; row++){
			total = total + scores [row] [column];
			}
			let average = total / scores.length ;
			console.log (Quiz scores " + (column + 1)) + " Average = +average);
	}
}
function showResults(scores) {
	console.log ("\nStudents " Quiz scores"0;
	for (let row = 0; row < scores.length; row++) {
	let QS = "Student" + (row + 1) + ": ";
	for (let column = 0; column < scores[row].length; column++){
	QS = QS + scores + scores[row][column] + "\t";
	}
	console.log (QS);
	}
}
function main (){
	let students = getNumberOfStudents();
	let Quiz scores = getNumberOfExams();
	let scores = enter Scores(Students, Quiz)
	showResults(scores);
	calculateStudentAverage(scores);
	calculateQuizAverage(scores);
	}
	main();
	







		
		
		
		
		




		
		
		
	
	
	
	
		
		
		
		
		
