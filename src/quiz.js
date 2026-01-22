import React, { useState } from 'react';
import { CheckCircle, XCircle, Trophy } from 'lucide-react';

const QuizGame = () => {
  const questions = [
    {
      id: 1,
      q: "Phương thức sản xuất là sự thống nhất giữa yếu tố nào?",
      options: [
        "Lực lượng sản xuất và quan hệ sản xuất",
        "Cơ sở hạ tầng và kiến trúc thượng tầng",
        "Sản xuất và tiêu dùng",
        "Người lao động và tư liệu sản xuất"
      ],
      correct: 0
    },
    {
      id: 2,
      q: "Yếu tố nào là nhân tố hàng đầu trong lực lượng sản xuất?",
      options: ["Công cụ lao động", "Người lao động", "Đối tượng lao động", "Tư liệu sản xuất"],
      correct: 1
    },
    {
      id: 3,
      q: "Công cụ lao động là tiêu chuẩn để phân biệt điều gì?",
      options: [
        "Các giai cấp xã hội",
        "Các chế độ chính trị",
        "Các thời đại kinh tế",
        "Các nền văn minh"
      ],
      correct: 2
    },
    {
      id: 4,
      q: "Quan hệ nào là quan hệ xuất phát, cơ bản, trung tâm của quan hệ sản xuất?",
      options: [
        "Quan hệ phân phối sản phẩm",
        "Quan hệ tổ chức quản lý",
        "Quan hệ sở hữu tư liệu sản xuất",
        "Quan hệ trao đổi"
      ],
      correct: 2
    },
    {
      id: 5,
      q: "Cơ sở hạ tầng là gì?",
      options: [
        "Toàn bộ tư liệu sản xuất của xã hội",
        "Toàn bộ quan hệ sản xuất của xã hội",
        "Hệ thống chính trị của xã hội",
        "Nền tảng văn hóa của xã hội"
      ],
      correct: 1
    },
    {
      id: 6,
      q: "Bộ phận nào trong kiến trúc thượng tầng có quyền lực mạnh nhất?",
      options: ["Đảng phái", "Nhà nước", "Tôn giáo", "Nghệ thuật"],
      correct: 1
    },
    {
      id: 7,
      q: "Hình thái kinh tế - xã hội bao gồm mấy yếu tố cơ bản?",
      options: ["2 yếu tố", "3 yếu tố", "4 yếu tố", "5 yếu tố"],
      correct: 1
    },
    {
      id: 8,
      q: "Lịch sử xã hội loài người là sự kế tiếp nhau của mấy hình thái kinh tế - xã hội?",
      options: ["3 hình thái", "4 hình thái", "5 hình thái", "6 hình thái"],
      correct: 2
    },
    {
      id: 9,
      q: "Việt Nam đang đi theo con đường phát triển nào?",
      options: [
        "Phát triển tư bản chủ nghĩa",
        "Quá độ lên CNXH, bỏ qua CNTB",
        "Phát triển nền kinh tế hỗn hợp",
        "Xây dựng nền kinh tế thị trường"
      ],
      correct: 1
    },
    {
      id: 10,
      q: "Trong thời đại ngày nay, yếu tố nào đã trở thành lực lượng sản xuất trực tiếp?",
      options: ["Công nghệ", "Khoa học", "Giáo dục", "Thông tin"],
      correct: 1
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState([]);

  const currentQuestion = questions[currentIndex];

  const handleSelectAnswer = (index) => {
    if (showResult || wrongAnswers.includes(index)) return;
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) {
      alert("Vui lòng chọn một đáp án!");
      return;
    }
    
    // Kiểm tra đáp án đúng
    if (selectedAnswer === currentQuestion.correct) {
      setShowResult(true);
      setScore(score + 1);
    } else {
      // Đáp án sai
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      setWrongAnswers([...wrongAnswers, selectedAnswer]);
      
      if (newAttempts >= 2) {
        // Hết 2 lần thử, hiện đáp án đúng
        setShowResult(true);
      } else {
        // Còn 1 lần thử, cho chọn lại
        setSelectedAnswer(null);
        alert("Sai rồi! Bạn còn 1 lần thử nữa.");
      }
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setAttempts(0);
      setWrongAnswers([]);
    } else {
      setGameOver(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setGameOver(false);
    setAttempts(0);
    setWrongAnswers([]);
  };

  if (gameOver) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-8">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-12 max-w-2xl w-full text-center shadow-2xl">
          <Trophy className="w-24 h-24 text-yellow-400 mx-auto mb-6" />
          <h1 className="text-5xl font-bold text-white mb-4">🎉 KẾT QUẢ 🎉</h1>
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl p-8 mb-6">
            <p className="text-6xl font-bold text-white mb-2">{score}/{questions.length}</p>
            <p className="text-2xl text-white">
              {score === questions.length ? "Xuất sắc! Hoàn hảo!" : 
               score >= 7 ? "Giỏi lắm!" :
               score >= 5 ? "Khá tốt!" : "Cần cố gắng thêm!"}
            </p>
          </div>
          <button
            onClick={handleRestart}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-full text-xl transition-all transform hover:scale-105"
          >
            CHƠI LẠI
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            🎯 QUIZ GAME
          </h1>
          <h2 className="text-2xl text-yellow-300">
            Học Thuyết Hình Thái Kinh Tế - Xã Hội
          </h2>
        </div>

        {/* Progress */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-white font-semibold">
              Câu {currentIndex + 1}/{questions.length}
            </span>
            <span className="text-green-400 font-semibold">
              Điểm: {score}
            </span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl">
          <h3 className="text-2xl font-bold text-white mb-8 leading-relaxed">
            {currentQuestion.q}
          </h3>

          {/* Options */}
          <div className="space-y-4 mb-8">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === currentQuestion.correct;
              const isWrong = wrongAnswers.includes(index);
              const showCorrect = showResult && isCorrect;
              const showWrong = isWrong;

              return (
                <button
                  key={index}
                  onClick={() => handleSelectAnswer(index)}
                  disabled={showResult || isWrong}
                  className={`w-full p-6 rounded-xl text-left text-lg font-semibold transition-all transform hover:scale-102 flex items-center justify-between ${
                    showCorrect
                      ? 'bg-green-500 text-white border-4 border-green-300'
                      : showWrong
                      ? 'bg-red-500/50 text-white/70 border-4 border-red-300 cursor-not-allowed'
                      : isSelected
                      ? 'bg-blue-500 text-white border-4 border-blue-300'
                      : 'bg-white/20 text-white hover:bg-white/30 border-2 border-white/30'
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <span className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center font-bold">
                      {String.fromCharCode(65 + index)}
                    </span>
                    {option}
                  </span>
                  {showCorrect && <CheckCircle className="w-8 h-8" />}
                  {showWrong && <XCircle className="w-8 h-8" />}
                </button>
              );
            })}
          </div>

          {/* Attempts Info */}
          {attempts > 0 && !showResult && (
            <div className="mb-4 p-4 bg-orange-500/30 border-2 border-orange-400 rounded-lg">
              <p className="text-orange-200 text-center font-semibold">
                ⚠️ Bạn còn {2 - attempts} lần thử!
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4">
            {!showResult ? (
              <button
                onClick={handleSubmit}
                className="flex-1 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-bold py-4 rounded-xl text-xl transition-all transform hover:scale-105"
              >
                XÁC NHẬN
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="flex-1 bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white font-bold py-4 rounded-xl text-xl transition-all transform hover:scale-105"
              >
                {currentIndex < questions.length - 1 ? 'CÂU TIẾP THEO →' : 'XEM KẾT QUẢ'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizGame;