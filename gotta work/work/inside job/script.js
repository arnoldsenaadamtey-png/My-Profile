function calculateGrade(score) {
    if (score < 0 || score > 100) return "Invalid Score";
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    if (score >= 70) return "C";
    if (score >= 60) return "D";
    return "F";
}

function getRemark(grade) {
    if (grade === "A") return "Excellent";
    if (grade === "B") return "Very Good";
    if (grade === "C") return "Good";
    if (grade === "D") return "Pass";
    return "Fail";
}

function averageScore(scores) {
    let total = 0;
    for (let score of scores) {
        total += score;
    }
    return total / scores.length;
}

// Example usage
let score = 85;
let grade = calculateGrade(score);
let remark = getRemark(grade);

console.log("Score:", score, "Grade:", grade, "Remark:", remark);

let myScores = [80, 90, 75, 88];
console.log("Average:", averageScore(myScores));