const calculateGrades = async (number) => {

  const result = [];
  let pass = 0;
  let fail = 0;
  try {
    if (!Array.isArray(number)) {
      throw new Error("Input must be an array")
    };

    for (let i = 0; i < number.length; i++) {
      const score = number[i];
      let grade;
      if (typeof score !== "number" || Number.isNaN(score) || score < 0 || score > 100) {
        grade = "Invalid marks";

      } else if (score >= 90) {
        if (score === 100) {
          grade = "perfect score! A";
        } else {
          grade = "A";
        }
        pass += 1;
      } else if (score >= 80) {
        grade = "B";
        pass += 1;
      } else if (score >= 70) {
        grade = "C";
        pass += 1;
      } else if (score >= 60) {
        grade = "D";
        pass += 1;
      } else {
        grade = "F";
        fail += 1;
      }
      console.log(`${score}: ${grade}`);
      result.push({ score, grade })
    }


  } catch (error) {
    console.error("Error:", error.message)
  }

  return { results: result, pass, fail };
}



const main = async () => {
  const grade = await calculateGrades([0, 59, 60, 89, 90, 100, -5, 105, NaN]);
  console.log("Grade:", grade)
};

main();