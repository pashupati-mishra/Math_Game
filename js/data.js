const QUESTIONS_DB = [
  // Class 1
  { id: '1-f-1', classLevel: 1, world: 'forest', level: 1, question: "What is 3 + 4?", options: [6, 7, 8, 9], correctIndex: 1, explanation: "Count 4 more from 3: 4, 5, 6, 7!" },
  { id: '1-f-2', classLevel: 1, world: 'forest', level: 2, question: "What is 5 + 5?", options: [9, 10, 11, 12], correctIndex: 1, explanation: "5 fingers plus 5 fingers makes 10!" },
  { id: '1-o-1', classLevel: 1, world: 'ocean', level: 1, question: "What is 8 - 2?", options: [5, 6, 7, 8], correctIndex: 1, explanation: "Take away 2 from 8 leaves 6!" },
  
  // Class 2
  { id: '2-f-1', classLevel: 2, world: 'forest', level: 1, question: "What is 12 + 15?", options: [25, 26, 27, 28], correctIndex: 2, explanation: "10+10=20, 2+5=7, so 20+7=27." },
  { id: '2-o-1', classLevel: 2, world: 'ocean', level: 1, question: "What is 20 - 7?", options: [11, 12, 13, 14], correctIndex: 2, explanation: "20 minus 7 is 13." },
  
  // Class 3
  { id: '3-s-1', classLevel: 3, world: 'space', level: 1, question: "What is 4 x 5?", options: [15, 20, 25, 30], correctIndex: 1, explanation: "4 groups of 5 makes 20!" },
  { id: '3-c-1', classLevel: 3, world: 'castle', level: 1, question: "What is 18 ÷ 2?", options: [6, 7, 8, 9], correctIndex: 3, explanation: "18 split into 2 equal parts is 9." },
  
  // Class 4
  { id: '4-s-1', classLevel: 4, world: 'space', level: 1, question: "What is 12 x 3?", options: [32, 34, 36, 38], correctIndex: 2, explanation: "10x3=30, 2x3=6, 30+6=36." },
  
  // Class 5
  { id: '5-r-1', classLevel: 5, world: 'rainbow', level: 1, question: "What is 1/2 + 1/2?", options: ["1/4", "1", "2", "1/2"], correctIndex: 1, explanation: "Two halves make one whole!" },
  { id: '5-r-2', classLevel: 5, world: 'rainbow', level: 2, question: "If x - 5 = 10, what is x?", options: ["5", "10", "15", "20"], correctIndex: 2, explanation: "Add 5 to both sides: x = 15." }
];

// Helper to filter questions dynamically if we need more levels
function getQuestionsForLevel(classLevel, world, levelCount) {
    let filtered = QUESTIONS_DB.filter(q => q.classLevel === parseInt(classLevel) && q.world === world);
    
    // If we don't have enough DB questions, generate simple ones
    if (filtered.length < levelCount) {
        let generated = [];
        for (let i = 1; i <= levelCount; i++) {
            let existing = filtered.find(q => q.level === i);
            if (existing) {
                generated.push(existing);
            } else {
                generated.push(generateQuestion(parseInt(classLevel), world, i));
            }
        }
        return generated;
    }
    return filtered.slice(0, levelCount);
}

// AI logic to auto-generate questions based on rules
function generateQuestion(classLevel, world, levelIndex) {
    let q = { id: `gen-${classLevel}-${world}-${levelIndex}`, classLevel, world, level: levelIndex };
    let a, b, answer;
    
    if (world === 'forest' || classLevel === 1) { // Addition
        a = Math.floor(Math.random() * (classLevel * 10)) + 1;
        b = Math.floor(Math.random() * (classLevel * 10)) + 1;
        answer = a + b;
        q.question = `What is ${a} + ${b}?`;
        q.explanation = `Adding ${a} and ${b} gives ${answer}.`;
    } else if (world === 'ocean') { // Subtraction
        a = Math.floor(Math.random() * (classLevel * 15)) + 10;
        b = Math.floor(Math.random() * a); 
        answer = a - b;
        q.question = `What is ${a} - ${b}?`;
        q.explanation = `Taking ${b} away from ${a} leaves ${answer}.`;
    } else if (world === 'space') { // Multiplication
        a = Math.floor(Math.random() * (classLevel * 2)) + 2;
        b = Math.floor(Math.random() * (10)) + 2;
        answer = a * b;
        q.question = `What is ${a} x ${b}?`;
        q.explanation = `${a} groups of ${b} equals ${answer}.`;
    } else { // Division or mixed
        b = Math.floor(Math.random() * 9) + 2;
        answer = Math.floor(Math.random() * 10) + 1;
        a = b * answer;
        q.question = `What is ${a} ÷ ${b}?`;
        q.explanation = `${a} divided by ${b} is ${answer}.`;
    }

    q.options = generateOptions(answer);
    q.correctIndex = q.options.indexOf(answer);
    return q;
}

function generateOptions(correctAnswer) {
    let opts = new Set([correctAnswer]);
    while(opts.size < 4) {
        let offset = Math.floor(Math.random() * 10) - 4;
        if (offset === 0) offset = 1;
        let wrong = correctAnswer + offset;
        if (wrong >= 0) {
            opts.add(wrong);
        }
    }
    // Shuffle array
    let arr = Array.from(opts);
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}
