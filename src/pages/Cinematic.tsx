import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Import cinematic images
import binhImage from "@/assets/cinematic/Bình.png";
import haiImage from "@/assets/cinematic/Hải.png";
import senImage from "@/assets/cinematic/Sen.png";
import taImage from "@/assets/cinematic/Tạ.png";
import tanImage from "@/assets/cinematic/Tấn.png";

interface Scene {
  id: number;
  title: string;
  subtitle: string;
  background: string;
  image: string;
  overlay?: string;
  dialogue: string[];
  narrator: string;
  atmosphere: string;
  effects: string[];
  duration: number;
}

interface AudioState {
  isPlaying: boolean;
  isMuted: boolean;
}

const Cinematic = () => {
  const [currentScene, setCurrentScene] = useState(0);
  const [currentDialogue, setCurrentDialogue] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [audioState, setAudioState] = useState<AudioState>({
    isPlaying: false,
    isMuted: false,
  });
  const [typingText, setTypingText] = useState("");
  const { toast } = useToast();
  const audioRef = useRef<HTMLAudioElement>(null);

  const scenes: Scene[] = [
    {
      id: 1,
      title: "Đêm Trại Lửa",
      subtitle: "Cảnh 1 – Gợi vấn đề",
      background: "var(--cinematic-night)",
      image: binhImage,
      overlay: "var(--overlay-dark)",
      dialogue: [
        "Anh em mình ngày nào cũng hô khẩu hiệu 'Vì nhân dân phục vụ'.",
        "Nhưng em nhớ Bác Hồ từng nói: 'Mất lòng tin là mất tất cả'.",
        "Nếu một ngày nào đó Đảng không còn được dân tin, thì đất nước này sẽ ra sao?",
      ],
      narrator:
        "Lính A (trẻ, đôi mắt sáng, nhìn lên bầu trời đầy sao, giọng ngẫm nghĩ)",
      atmosphere:
        "Đêm yên tĩnh trong doanh trại. Ánh trăng hắt xuống sân. Lửa trại cháy bập bùng. Tiếng dế kêu xa xa.",
      effects: ["slow-pan", "fade-in-up"],
      duration: 4000,
    },
    {
      id: 2,
      title: "Gió Tre Lửa Bùng",
      subtitle: "Cảnh 2: Đảng - Người lãnh đạo",
      background: "var(--cinematic-fire)",
      image: haiImage,
      overlay: "var(--overlay-fire)",
      dialogue: [
        "Muốn cứu nước và giải phóng dân tộc, không có con đường nào khác con đường cách mạng vô sản.",
        "Đảng Cộng sản phải là đạo đức, là văn minh.",
        "Đảng là người lãnh đạo, nhân dân là chủ nhân của cách mạng.",
      ],
      narrator: "Giọng đọc chậm rãi, sâu sắc",
      atmosphere: "Gió thổi qua tre, lửa bùng cháy",
      effects: ["fire-effect", "cinematic-glow"],
      duration: 5000,
    },
    {
      id: 3,
      title: "Khí Phách Dân Tộc",
      subtitle: "Cảnh 3: Tình yêu Dân tộc",
      background: "var(--cinematic-wind)",
      image: senImage,
      overlay: "var(--overlay-light)",
      dialogue: [
        "Không có gì quý hơn độc lập tự do!",
        "Dân tộc ta có truyền thống anh hùng hàng nghìn năm.",
        "Thà hy sinh tất cả, chứ không chịu mất nước, chịu làm nô lệ!",
      ],
      narrator: "Giọng đọc đầy cảm xúc, tự hào",
      atmosphere: "Không khí trầm, tiếng sóng biển xa xa",
      effects: ["slow-pan"],
      duration: 6000,
    },
    {
      id: 4,
      title: "Cận Cảnh Quyết Tâm",
      subtitle: "Cảnh 4: Nhà nước Nhân dân",
      background: "var(--cinematic-intense)",
      image: taImage,
      overlay: "var(--overlay-dark)",
      dialogue: [
        "Nhà nước ta là nhà nước của nhân dân, do nhân dân, vì nhân dân.",
        "Dân là gốc của nước. Gốc vững thì nước mạnh.",
        "Dân là chủ, công chức là tôi.",
      ],
      narrator: "Giọng đọc rõ ràng, mạnh mẽ",
      atmosphere: "Nhạc cao trào, không khí hùng tráng",
      effects: ["cinematic-glow", "fade-in-up"],
      duration: 4500,
    },
    {
      id: 5,
      title: "Lời Căn Dặn Thiêng Liêng",
      subtitle: "Cảnh 5: Lời Căn dặn Cuối cùng",
      background: "var(--cinematic-finale)",
      image: tanImage,
      overlay: "var(--overlay-light)",
      dialogue: [
        "Đảng cần phải có một đạo đức cách mạng trong sáng.",
        "Đoàn kết, đoàn kết, đại đoàn kết!",
        "Thành công, thành công, đại thành công!",
      ],
      narrator: "Giọng đọc trầm ấm, đầy tình cảm",
      atmosphere: "Cờ đỏ sao vàng bay, ánh sáng thiêng liêng",
      effects: ["slow-pan", "cinematic-glow"],
      duration: 5500,
    },
  ];

  const currentSceneData = scenes[currentScene];

  // Typing effect for dialogue
  useEffect(() => {
    if (currentDialogue < currentSceneData.dialogue.length) {
      const dialogue = currentSceneData.dialogue[currentDialogue];
      setTypingText("");

      let index = 0;
      const typingInterval = setInterval(() => {
        setTypingText(dialogue.slice(0, index));
        index++;

        if (index > dialogue.length) {
          clearInterval(typingInterval);
          // Auto advance to next dialogue if auto-play is on
          if (isAutoPlay) {
            setTimeout(() => {
              if (currentDialogue < currentSceneData.dialogue.length - 1) {
                setCurrentDialogue((prev) => prev + 1);
              }
            }, 2000);
          }
        }
      }, 50);

      return () => clearInterval(typingInterval);
    }
  }, [currentDialogue, currentScene, isAutoPlay, currentSceneData]);

  // Background audio management
  useEffect(() => {
    // Placeholder for scene-specific background music
    // In a real implementation, you would load different audio files per scene
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
    }
  }, [currentScene]);

  const nextScene = () => {
    if (currentScene < scenes.length - 1) {
      setCurrentScene((prev) => prev + 1);
      setCurrentDialogue(0);
      toast({
        title: `${scenes[currentScene + 1].title}`,
        description: scenes[currentScene + 1].atmosphere,
        duration: 2000,
      });
    }
  };

  const prevScene = () => {
    if (currentScene > 0) {
      setCurrentScene((prev) => prev - 1);
      setCurrentDialogue(0);
      toast({
        title: `${scenes[currentScene - 1].title}`,
        description: scenes[currentScene - 1].atmosphere,
        duration: 2000,
      });
    }
  };

  const nextDialogue = () => {
    if (currentDialogue < currentSceneData.dialogue.length - 1) {
      setCurrentDialogue((prev) => prev + 1);
    }
  };

  const toggleAutoPlay = () => {
    setIsAutoPlay(!isAutoPlay);
    toast({
      title: isAutoPlay ? "Tạm dừng tự động" : "Bắt đầu tự động",
      description: isAutoPlay ? "Dừng phát tự động" : "Đang phát tự động...",
      duration: 2000,
    });
  };

  const toggleAudio = () => {
    if (audioRef.current) {
      if (audioState.isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          // Handle autoplay restrictions
        });
      }
      setAudioState((prev) => ({ ...prev, isPlaying: !prev.isPlaying }));
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !audioState.isMuted;
      setAudioState((prev) => ({ ...prev, isMuted: !prev.isMuted }));
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-black pt-16">
      {/* Background Audio */}
      <audio
        ref={audioRef}
        loop
        onPlay={() => setAudioState((prev) => ({ ...prev, isPlaying: true }))}
        onPause={() => setAudioState((prev) => ({ ...prev, isPlaying: false }))}
      >
        <source src="/assets/audio/cinematic-bg.mp3" type="audio/mpeg" />
        {/* Placeholder for background music */}
      </audio>

      {/* Scene Background */}
      <motion.div
        key={`bg-${currentScene}`}
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2 }}
        className={`absolute inset-0 ${
          currentSceneData.effects.includes("slow-pan") ? "slow-pan" : ""
        }`}
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80"
          style={{
            backgroundImage: `url(${currentSceneData.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(8px) brightness(0.4)",
          }}
        />
        {/* Additional background color overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: currentSceneData.background,
            opacity: 0.3,
            mixBlendMode: "multiply",
          }}
        />
      </motion.div>

      {/* Scene Overlay Effects */}
      {currentSceneData.overlay && (
        <motion.div
          key={`overlay-${currentScene}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className={`absolute inset-0 ${
            currentSceneData.effects.includes("fire-effect")
              ? "fire-effect"
              : ""
          }`}
          style={{ background: currentSceneData.overlay }}
        />
      )}

      {/* Top Navigation Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute top-0 left-0 right-0 z-50 flex justify-between items-center p-6 bg-gradient-to-b from-black/60 to-transparent"
      >
        <div className="flex items-center space-x-4">
          <div className="text-white/90 cinematic-dialogue text-sm">
            Cảnh {currentScene + 1} / {scenes.length}
          </div>
          <div className="text-vietnam-gold cinematic-dialogue text-sm font-semibold">
            {currentSceneData.title}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            onClick={toggleMute}
            variant="outline"
            size="sm"
            className="text-white border-white/30 bg-black/40 hover:bg-white/10 backdrop-blur-sm"
          >
            {audioState.isMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </Button>
          <Button
            onClick={toggleAudio}
            variant="outline"
            size="sm"
            className="text-white border-white/30 bg-black/40 hover:bg-white/10 backdrop-blur-sm"
          >
            {audioState.isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
            Nhạc nền
          </Button>
          <Button
            onClick={toggleAutoPlay}
            variant="outline"
            size="sm"
            className={`border-white/30 backdrop-blur-sm ${
              isAutoPlay
                ? "bg-vietnam-red/80 text-white hover:bg-vietnam-red"
                : "text-white bg-black/40 hover:bg-white/10"
            }`}
          >
            {isAutoPlay ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
            Auto
          </Button>
        </div>
      </motion.div>

      {/* Main Scene Content */}
      <div className="relative z-20 min-h-screen flex flex-col justify-between">
        {/* Scene Title */}
        <motion.div
          key={`title-${currentScene}`}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="flex-1 flex items-center justify-center px-4 md:px-6 pt-24 md:pt-28"
        >
          <div className="text-center max-w-5xl w-full">
            <h1
              className={`cinematic-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white mb-4 md:mb-6 leading-tight break-words ${
                currentSceneData.effects.includes("cinematic-glow")
                  ? "cinematic-glow"
                  : ""
              }`}
            >
              {currentSceneData.subtitle}
            </h1>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-vietnam-gold cinematic-dialogue text-sm md:text-lg lg:text-xl font-medium px-2"
            >
              {currentSceneData.atmosphere}
            </motion.div>
          </div>
        </motion.div>

        {/* Dialogue Subtitle Area */}
        <div className="px-4 md:px-6 pb-28 md:pb-32">
          <AnimatePresence mode="wait">
            {currentDialogue < currentSceneData.dialogue.length && (
              <motion.div
                key={`dialogue-${currentScene}-${currentDialogue}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="max-w-6xl mx-auto"
              >
                {/* Character Image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="flex justify-center mb-6"
                >
                  <div className="relative">
                    <img
                      src={currentSceneData.image}
                      alt={`Nhân vật cảnh ${currentScene + 1}`}
                      className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 object-cover rounded-full border-4 border-vietnam-gold shadow-2xl"
                    />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/30 to-transparent"></div>
                  </div>
                </motion.div>

                {/* Dialogue Box */}
                <div
                  className="bg-black/70 backdrop-blur-md border border-white/20 rounded-xl p-4 md:p-6 lg:p-8 mx-auto cursor-pointer hover:bg-black/80 transition-all duration-300 max-w-4xl shadow-2xl"
                  onClick={nextDialogue}
                >
                  {/* Dialogue Text */}
                  <div className="text-center mb-4">
                    <p className="cinematic-subtitle text-lg md:text-xl lg:text-2xl text-white leading-relaxed break-words whitespace-pre-wrap">
                      "{typingText}"
                      <span className="animate-pulse text-vietnam-gold">|</span>
                    </p>
                  </div>
                  
                  {/* Narrator Info */}
                  <div className="text-center border-t border-white/20 pt-3">
                    <p className="text-vietnam-gold text-sm md:text-base italic cinematic-dialogue">
                      {currentSceneData.narrator}
                    </p>
                  </div>
                  
                  {/* Click hint */}
                  <div className="text-center mt-2">
                    <p className="text-white/50 text-xs">
                      Nhấn để tiếp tục...
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Final Scene Message */}
            {currentScene === scenes.length - 1 &&
              currentDialogue >= currentSceneData.dialogue.length && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.5, delay: 1 }}
                  className="max-w-6xl mx-auto px-4"
                >
                  <div className="bg-black/80 backdrop-blur-md border border-vietnam-gold/30 rounded-2xl p-6 md:p-8 lg:p-12 text-center shadow-2xl">
                    <h2 className="cinematic-title text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-vietnam-gold mb-6 md:mb-8 cinematic-glow leading-tight break-words">
                      "Đảng vững mạnh – Nhân dân tin yêu.
                      <br />
                      Mất lòng tin là mất tất cả."
                    </h2>
                    <p className="text-white/90 text-base md:text-lg lg:text-xl cinematic-dialogue">
                      — Lời căn dặn thiêng liêng của Chủ tịch Hồ Chí Minh —
                    </p>
                    
                    {/* End Credits */}
                    <div className="mt-8 pt-6 border-t border-white/20">
                      <p className="text-white/60 text-sm">
                        🎭 Kết thúc chương trình | Tư tưởng Hồ Chí Minh về Đảng và Nhà nước
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Navigation & Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="absolute bottom-0 left-0 right-0 z-50 p-6 bg-gradient-to-t from-black/80 to-transparent backdrop-blur-sm"
      >
        {/* Scene Progress Bar */}
        <div className="flex justify-center mb-6">
          <div className="flex space-x-3">
            {scenes.map((scene, index) => (
              <motion.div
                key={scene.id}
                initial={{ width: 0 }}
                animate={{ width: index <= currentScene ? "48px" : "24px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                  index === currentScene
                    ? "bg-vietnam-gold shadow-gold"
                    : index < currentScene
                    ? "bg-vietnam-gold/70"
                    : "bg-white/30"
                }`}
                onClick={() => {
                  setCurrentScene(index);
                  setCurrentDialogue(0);
                }}
              />
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center">
          <Button
            onClick={prevScene}
            disabled={currentScene === 0}
            className="bg-black/60 hover:bg-black/80 text-white border border-white/30 backdrop-blur-sm disabled:opacity-30"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Cảnh trước
          </Button>

          {/* Dialogue Progress */}
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 text-white/70 cinematic-dialogue text-sm">
            <span className="bg-black/40 px-3 py-1 rounded-full border border-white/20">
              Thoại {currentDialogue + 1}/{currentSceneData.dialogue.length}
            </span>
            {currentDialogue < currentSceneData.dialogue.length - 1 ? (
              <Button
                onClick={nextDialogue}
                variant="outline"
                size="sm"
                className="text-white border-vietnam-gold/50 bg-vietnam-gold/20 hover:bg-vietnam-gold/40 transition-all"
              >
                Thoại tiếp theo
              </Button>
            ) : (
              <span className="text-vietnam-gold text-xs italic">
                Cảnh hoàn tất
              </span>
            )}
          </div>

          <Button
            onClick={nextScene}
            disabled={currentScene >= scenes.length - 1}
            className="bg-gradient-to-r from-vietnam-red to-vietnam-gold hover:from-vietnam-red/90 hover:to-vietnam-gold/90 text-white cinematic-glow disabled:opacity-30"
          >
            Cảnh tiếp theo
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Atmosphere Indicator */}
        <div className="absolute bottom-2 left-6 text-white/50 text-xs cinematic-dialogue">
          🎵 {currentSceneData.atmosphere}
        </div>
      </motion.div>
    </div>
  );
};

export default Cinematic;
