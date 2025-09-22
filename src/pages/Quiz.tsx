import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Upload,
  FileText,
  CheckCircle,
  XCircle,
  RotateCcw,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import * as XLSX from "xlsx";

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  note?: string; // Ghi chú nguồn câu hỏi
}

const Quiz = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Sample questions for demo
  const sampleQuestions: Question[] = [
    {
      question: "Theo Hồ Chí Minh, Đảng Cộng sản Việt Nam phải là gì?",
      options: [
        "Là quyền lực tuyệt đối",
        "Là đạo đức, là văn minh",
        "Là tổ chức cai trị",
        "Là nhóm tinh hoa xã hội",
      ],
      correctAnswer: 1,
      explanation:
        "Hồ Chí Minh khẳng định: 'Đảng ta phải là đạo đức, là văn minh' - thể hiện vai trò gương mẫu của Đảng.",
      note: "Nguồn: Hồ Chí Minh toàn tập, tập 5, NXB Chính trị quốc gia, Hà Nội, 2011",
    },
    {
      question:
        "Công thức 'của nhân dân, do nhân dân, vì nhân dân' thể hiện tính chất gì của nhà nước?",
      options: [
        "Tính chất dân chủ",
        "Tính chất chuyên chế",
        "Tính chất quan liêu",
        "Tính chất tập trung",
      ],
      correctAnswer: 0,
      explanation:
        "Đây là công thức thể hiện bản chất dân chủ của nhà nước do Hồ Chí Minh đề ra.",
      note: "Nguồn: Tuyên ngôn độc lập 2/9/1945 - Hồ Chí Minh toàn tập, tập 4",
    },
    {
      question: "Theo Bác Hồ, mối quan hệ giữa Đảng và nhân dân như thế nào?",
      options: [
        "Như người chủ và người tôi",
        "Như cá và nước",
        "Như thầy và trò",
        "Như cha và con",
      ],
      correctAnswer: 1,
      explanation:
        "Hồ Chí Minh ví von: 'Đảng như cá, nhân dân như nước. Không có nước thì cá chết'.",
      note: "Nguồn: Báo cáo chính trị tại Đại hội đại biểu toàn quốc lần thứ III của Đảng, 1960",
    },
  ];

  // Handle file upload and parse Excel
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: "array" });
        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, {
          header: 1,
        }) as string[][];

        const parsedQuestions: Question[] = jsonData
          .slice(1)
          .map((row, index) => {
            // Expecting 6 columns: question, a, b, c, d, answer, note
            if (row.length >= 6) {
              const answerLetter = row[5]?.toString().toLowerCase(); // Get answer as letter (a, b, c, d)
              let correctAnswerIndex = 0;

              // Convert answer letter to index
              switch (answerLetter) {
                case "a":
                  correctAnswerIndex = 0;
                  break;
                case "b":
                  correctAnswerIndex = 1;
                  break;
                case "c":
                  correctAnswerIndex = 2;
                  break;
                case "d":
                  correctAnswerIndex = 3;
                  break;
                default: {
                  // If it's a number, convert to index
                  const answerNum = parseInt(row[5]) - 1;
                  correctAnswerIndex =
                    answerNum >= 0 && answerNum <= 3 ? answerNum : 0;
                  break;
                }
              }

              return {
                question: row[0] || `Câu hỏi ${index + 1}`,
                options: [row[1], row[2], row[3], row[4]].filter(Boolean),
                correctAnswer: correctAnswerIndex,
                explanation: "", // We can use this for detailed explanation if needed
                note: row[6] || "", // Source/reference note
              };
            }
            return null;
          })
          .filter(Boolean) as Question[];

        if (parsedQuestions.length > 0) {
          setQuestions(parsedQuestions);
          toast({
            title: "Tải file thành công!",
            description: `Đã tải ${parsedQuestions.length} câu hỏi từ file Excel.`,
          });
        } else {
          throw new Error("Không tìm thấy câu hỏi hợp lệ");
        }
      } catch (error) {
        toast({
          title: "Lỗi đọc file",
          description:
            "Không thể đọc file Excel. Vui lòng kiểm tra định dạng file.",
          variant: "destructive",
        });
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const startQuiz = () => {
    if (questions.length === 0) {
      // Use sample questions if no file uploaded
      setQuestions(sampleQuestions);
      toast({
        title: "Sử dụng câu hỏi mẫu",
        description: "Đang sử dụng bộ câu hỏi mẫu để demo.",
      });
    }
    setQuizStarted(true);
    setCurrentQuestion(0);
    setScore(0);
    setUserAnswers([]);
  };

  const selectAnswer = (answerIndex: number) => {
    if (!answered) {
      setSelectedAnswer(answerIndex);
      setAnswered(true);

      const newAnswers = [...userAnswers];
      newAnswers[currentQuestion] = answerIndex;
      setUserAnswers(newAnswers);

      if (answerIndex === questions[currentQuestion].correctAnswer) {
        setScore(score + 1);
      }

      setTimeout(() => {
        nextQuestion();
      }, 2000);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setQuizStarted(false);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswered(false);
    setUserAnswers([]);
  };

  const progress =
    questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0;

  if (!quizStarted) {
    return (
      <div className="pt-24 pb-16 min-h-screen bg-gradient-scholarly">
        <div className="container mx-auto px-6 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Card className="shadow-elegant">
              <CardHeader className="text-center">
                <CardTitle className="vietnam-heading text-3xl text-primary mb-4">
                  Kiểm tra kiến thức
                </CardTitle>
                <p className="text-foreground/80">
                  Tải lên file Excel chứa câu hỏi trắc nghiệm hoặc sử dụng bộ
                  câu hỏi mẫu
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* File Upload */}
                <div className="space-y-4">
                  <Label htmlFor="excel-file" className="text-sm font-medium">
                    Tải file Excel (tùy chọn)
                  </Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                    <input
                      ref={fileInputRef}
                      type="file"
                      id="excel-file"
                      accept=".xlsx,.xls"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      variant="outline"
                      className="mb-2"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Chọn file Excel
                    </Button>
                    <p className="text-xs text-muted-foreground">
                      Định dạng 6 cột: question | a | b | c | d | answer
                      (a/b/c/d hoặc 1-4) | note (nguồn tham khảo)
                    </p>
                  </div>
                </div>

                {/* Questions loaded indicator */}
                {questions.length > 0 && (
                  <div className="flex items-center justify-center p-4 bg-accent/20 rounded-lg">
                    <FileText className="w-5 h-5 text-vietnam-green mr-2" />
                    <span className="text-sm">
                      Đã tải {questions.length} câu hỏi
                    </span>
                  </div>
                )}

                {/* Start Quiz Button */}
                <Button
                  onClick={startQuiz}
                  className="w-full bg-gradient-vietnam hover:opacity-90 text-white py-3 text-lg shadow-elegant"
                >
                  Bắt đầu làm bài
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="pt-24 pb-16 min-h-screen bg-gradient-scholarly">
        <div className="container mx-auto px-6 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Card className="shadow-elegant text-center">
              <CardHeader>
                <div className="mx-auto mb-4">
                  {percentage >= 70 ? (
                    <CheckCircle className="w-16 h-16 text-green-500" />
                  ) : (
                    <XCircle className="w-16 h-16 text-red-500" />
                  )}
                </div>
                <CardTitle className="vietnam-heading text-3xl text-primary">
                  Kết quả bài kiểm tra
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-vietnam-red mb-2">
                    {score}/{questions.length}
                  </div>
                  <div className="text-lg text-foreground/80">
                    Điểm số: {percentage}%
                  </div>
                  <div
                    className={`text-sm mt-2 ${
                      percentage >= 70 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {percentage >= 70
                      ? "🎉 Xuất sắc! Bạn đã nắm vững kiến thức!"
                      : "📚 Cần ôn tập thêm để nắm vững kiến thức."}
                  </div>
                </div>

                {/* Answer Review */}
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  <h4 className="font-medium text-left">Xem lại đáp án:</h4>
                  {questions.map((q, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg bg-accent/10"
                    >
                      <span className="text-sm text-left">Câu {index + 1}</span>
                      <div className="flex items-center space-x-2">
                        {userAnswers[index] === q.correctAnswer ? (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-500" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <Button
                  onClick={resetQuiz}
                  className="w-full bg-primary hover:bg-primary/90 text-white"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Làm lại bài kiểm tra
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <div className="pt-24 pb-16 min-h-screen bg-gradient-scholarly">
      <div className="container mx-auto px-6 max-w-2xl">
        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex justify-between text-sm text-foreground/60 mb-2">
            <span>
              Câu {currentQuestion + 1} / {questions.length}
            </span>
            <span>{Math.round(progress)}% hoàn thành</span>
          </div>
          <Progress value={progress} className="h-3" />
        </motion.div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="vietnam-heading text-xl text-primary text-left leading-relaxed">
                  {currentQ.question}
                </CardTitle>
                {/* Source note */}
                {currentQ.note && (
                  <div className="mt-3 p-3 bg-accent/10 rounded-lg border-l-4 border-accent">
                    <p className="text-sm text-muted-foreground italic">
                      📚 {currentQ.note}
                    </p>
                  </div>
                )}
              </CardHeader>
              <CardContent className="space-y-4">
                {currentQ.options.map((option, index) => (
                  <motion.button
                    key={index}
                    onClick={() => selectAnswer(index)}
                    disabled={answered}
                    className={`quiz-option w-full text-left ${
                      answered && selectedAnswer === index
                        ? index === currentQ.correctAnswer
                          ? "correct"
                          : "incorrect"
                        : answered && index === currentQ.correctAnswer
                        ? "correct"
                        : ""
                    }`}
                    whileHover={{ scale: answered ? 1 : 1.02 }}
                    whileTap={{ scale: answered ? 1 : 0.98 }}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="w-6 h-6 rounded-full bg-accent text-accent-foreground text-sm flex items-center justify-center font-medium">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span>{option}</span>
                    </div>
                  </motion.button>
                ))}

                {/* Explanation */}
                {answered && currentQ.explanation && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-4 p-4 bg-accent/20 rounded-lg border-l-4 border-vietnam-gold"
                  >
                    <p className="text-sm text-foreground/80">
                      <strong>Giải thích:</strong> {currentQ.explanation}
                    </p>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Quiz;
