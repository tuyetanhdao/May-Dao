/*
 * Nội dung các bài kiểm tra 4 kỹ năng.
 * Muốn đổi đề, chỉ cần sửa nội dung trong file này.
 * answer: số thứ tự đáp án đúng, đếm từ 0 (0 = A, 1 = B, 2 = C, 3 = D).
 */
const TESTS = {
  listening: {
    title: "Kiểm tra Nghe – Listening",
    minutes: 10,
    maxPlays: 2,
    instructions: "Bạn sẽ nghe một đoạn hội thoại giữa Anna (phòng Nhân sự) và Minh. Bạn được nghe tối đa 2 lần. Sau đó chọn đáp án đúng cho 5 câu hỏi.",
    // Đoạn hội thoại được đọc bằng giọng máy của trình duyệt (không cần file âm thanh)
    script: [
      { who: "Anna", text: "Hi Minh, have you signed up for the new English course yet?" },
      { who: "Minh", text: "Not yet. When does it start?" },
      { who: "Anna", text: "It starts next Monday. The evening classes are on Monday and Wednesday, from six to seven thirty." },
      { who: "Minh", text: "Hmm, that's a bit late for me. I pick up my kids after work. Is there a lunchtime class?" },
      { who: "Anna", text: "Yes, there is one on Tuesday and Thursday at twelve fifteen, in meeting room B on the third floor." },
      { who: "Minh", text: "Great, I'll take that one. How do I register?" },
      { who: "Anna", text: "Just send an email to the training department before Friday. And don't worry, the course is free for all staff." },
      { who: "Minh", text: "Perfect. Thanks, Anna!" }
    ],
    questions: [
      { q: "When does the course start?", options: ["Next Monday", "Next Wednesday", "This Friday", "Next Tuesday"], answer: 0 },
      { q: "Why doesn't Minh choose the evening class?", options: ["It is too expensive", "It is too late for him", "It is already full", "It is too far from his home"], answer: 1 },
      { q: "Where is the lunchtime class held?", options: ["Meeting room A, 2nd floor", "Meeting room B, 3rd floor", "The training center", "Online"], answer: 1 },
      { q: "How should Minh register?", options: ["Call Anna", "Fill in an online form", "Send an email to the training department", "Ask his manager"], answer: 2 },
      { q: "How much does the course cost?", options: ["It is free", "500,000 VND", "Half price", "It depends on the level"], answer: 0 }
    ]
  },

  reading: {
    title: "Kiểm tra Đọc – Reading",
    minutes: 15,
    instructions: "Đọc thông báo dưới đây và chọn đáp án đúng cho 5 câu hỏi.",
    passage: `WORKPLACE ENGLISH PROGRAM – SPRING 2027

To support our growing number of international clients, the company is launching a new English training program for all employees from January 2027.

The program has three levels: Foundation, Business Communication and Advanced Presentation. Before joining, every employee must take a placement test so that the training team can put them in the right level. Each course lasts twelve weeks, with two 90-minute lessons per week.

Classes will be held both in the office and online. Employees who work at the branch offices in Da Nang and Can Tho can join the online classes through Microsoft Teams. Attendance is important: to receive a certificate, learners must attend at least 80 percent of the lessons and pass the final test.

The company will pay the full cost of the program. In addition, employees who reach the Advanced level will receive a bonus of one million dong. For more information, please contact the Training Department.`,
    questions: [
      { q: "What is the main purpose of the program?", options: ["To support the company's international clients", "To hire new employees", "To open new branch offices", "To reduce training costs"], answer: 0 },
      { q: "What must every employee do before joining?", options: ["Pay a registration fee", "Take a placement test", "Get a letter from their manager", "Buy a textbook"], answer: 1 },
      { q: "How many lessons are there in one course?", options: ["12", "18", "24", "36"], answer: 2 },
      { q: "How can employees in Da Nang take part?", options: ["They must travel to the head office", "They can join online classes through Microsoft Teams", "They cannot take part", "Through a local language school"], answer: 1 },
      { q: "What is needed to receive a certificate?", options: ["Reaching the Advanced level", "Attending at least 80% of lessons and passing the final test", "Paying for the final exam", "Finishing all the homework"], answer: 1 }
    ]
  },

  writing: {
    title: "Kiểm tra Viết – Writing",
    minutes: 20,
    minWords: 80,
    maxWords: 150,
    instructions: "Viết một email bằng tiếng Anh (80–150 từ). Bài viết sẽ được giáo viên chấm và nhận xét.",
    prompt: `Your company is offering a free English course. Write an email to your manager, Mr. David, asking for permission to join the course.

In your email:
• explain why you want to join the course
• say which class time suits you and why
• explain how you will make sure your work is not affected`
  },

  speaking: {
    title: "Kiểm tra Nói – Speaking",
    minutes: 15,
    instructions: "Bài gồm 2 phần. Phần 1: đọc to câu cho sẵn, hệ thống sẽ tự kiểm tra độ chính xác (cần trình duyệt Chrome hoặc Edge). Phần 2: trả lời câu hỏi, giáo viên sẽ nghe lại và chấm điểm. Hãy cho phép trình duyệt dùng micro khi được hỏi.",
    parts: [
      { type: "read", title: "Phần 1 – Đọc to", prompt: "Good morning everyone. Thank you for coming to today's meeting.", maxSec: 20 },
      { type: "read", title: "Phần 1 – Đọc to", prompt: "Our sales increased by fifteen percent in the third quarter.", maxSec: 20 },
      { type: "answer", title: "Phần 2 – Trả lời câu hỏi", prompt: "Please introduce yourself and describe your job.", maxSec: 60 },
      { type: "answer", title: "Phần 2 – Trả lời câu hỏi", prompt: "Why is English important in your work? Give an example.", maxSec: 60 }
    ]
  }
};
