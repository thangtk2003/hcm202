import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const CauHoiCuongThi = () => {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-gradient-scholarly">
      <div className="container mx-auto px-6 max-w-5xl">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="vietnam-heading text-3xl md:text-4xl lg:text-5xl text-primary mb-6 leading-tight">
            Câu Hỏi CQ
          </h1>
          <div className="w-20 h-1 bg-gradient-vietnam mx-auto mb-6"></div>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xl md:text-2xl text-foreground/90 font-medium leading-relaxed mb-4">
              Giữ vững niềm tin của nhân dân – Sinh mệnh của Đảng cầm quyền theo tư tưởng Hồ Chí Minh
            </h2>
            <p className="text-lg text-foreground/70 italic">
              "Đảng cầm quyền có thể mất lòng tin của nhân dân – làm sao để tránh nguy cơ này?"
            </p>
          </div>
        </motion.div>

        {/* Đặt vấn đề */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-12"
        >
          <Card className="shadow-elegant border-border/50 bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6 md:p-8">
              <h3 className="vietnam-heading text-2xl text-primary mb-6 border-l-4 border-primary pl-4">
                Đặt vấn đề
              </h3>
              <div className="scholarly-text space-y-4">
                <p>
                  Hồ Chí Minh, người sáng lập và rèn luyện Đảng Cộng sản Việt Nam, đã sớm nhận thấy những thách thức to lớn khi Đảng trở thành đảng cầm quyền. Người đã cảnh báo về những nguy cơ có thể làm xói mòn bản chất cách mạng, làm tổn hại đến uy tín và đặc biệt là làm mất đi niềm tin của nhân dân – yếu tố quyết định sự tồn vong của Đảng và chế độ.
                </p>
                <p>
                  Trong bối cảnh hiện nay, khi Đảng đối mặt với những biểu hiện suy thoái về tư tưởng chính trị, đạo đức, lối sống trong một bộ phận cán bộ, đảng viên, lời cảnh báo của Người càng trở nên sâu sắc.
                </p>
                <div className="bg-accent/20 p-6 rounded-lg border-l-4 border-vietnam-gold">
                  <p className="text-lg font-medium text-primary">
                    <strong>Vấn đề đặt ra:</strong> Đâu là những nguyên tắc cốt lõi theo tư tưởng Hồ Chí Minh để Đảng luôn trong sạch, vững mạnh, giữ trọn niềm tin yêu của nhân dân?
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Phần 1: Tư tưởng HCM về xây dựng Đảng */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mb-12"
        >
          <Card className="shadow-elegant border-border/50 bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6 md:p-8">
              <h3 className="vietnam-heading text-2xl text-primary mb-6 border-l-4 border-primary pl-4">
                1. Tư tưởng Hồ Chí Minh về xây dựng Đảng trong sạch, vững mạnh – Nền tảng của niềm tin
              </h3>
              
              <div className="scholarly-text space-y-6">
                <p>
                  Để củng cố và giữ vững niềm tin của nhân dân, trước hết Đảng phải tự mình trong sạch, vững mạnh. Theo Hồ Chí Minh, điều này được thể hiện qua các luận điểm cốt lõi sau:
                </p>

                {/* Phần a */}
                <div>
                  <h4 className="vietnam-heading text-xl text-primary mb-4 font-semibold">
                    a. Đảng phải là "đạo đức, là văn minh"
                  </h4>
                  <p className="mb-4">
                    Đây là quan điểm đặc sắc, thể hiện tầm nhìn của Hồ Chí Minh về bản chất của một Đảng chân chính cách mạng.
                  </p>
                  
                  <div className="space-y-4 ml-6">
                    <div>
                      <h5 className="font-semibold text-primary mb-2">• Đạo đức là gốc của Đảng:</h5>
                      <blockquote className="vietnam-blockquote text-lg">
                        "Đảng ta là đạo đức, là văn minh"
                      </blockquote>
                      <p>
                        Đạo đức là nền tảng, là sức mạnh của Đảng, là tiêu chuẩn hàng đầu của người đảng viên. Một Đảng có đạo đức là một Đảng hoạt động vì mục tiêu duy nhất là giải phóng dân tộc, giải phóng xã hội và con người, không có lợi ích nào khác ngoài lợi ích của nhân dân, của Tổ quốc.
                      </p>
                    </div>
                    
                    <div>
                      <h5 className="font-semibold text-primary mb-2">• Văn minh là phương thức hoạt động của Đảng:</h5>
                      <p>
                        Đảng văn minh thể hiện ở việc hoạt động trong khuôn khổ Hiến pháp và pháp luật, không phải là tổ chức đứng trên dân tộc. Đội ngũ đảng viên phải gương mẫu, tiên phong, đồng thời có quan hệ quốc tế trong sáng, vì hòa bình và tiến bộ.
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-accent/10 p-4 rounded-lg mt-4">
                    <p className="text-center font-medium text-primary">
                      Khi Đảng là một biểu tượng về đạo đức và văn minh, tự khắc sẽ tạo ra sức hấp dẫn, lan tỏa và củng cố niềm tin vững chắc trong lòng dân.
                    </p>
                  </div>
                </div>

                {/* Phần b */}
                <div>
                  <h4 className="vietnam-heading text-xl text-primary mb-4 font-semibold">
                    b. Những nguyên tắc nền tảng để xây dựng Đảng
                  </h4>
                  <p className="mb-4">
                    Để Đảng luôn trong sạch và vững mạnh, Hồ Chí Minh đã chỉ ra một hệ thống các nguyên tắc tổ chức và hoạt động chặt chẽ, khoa học:
                  </p>
                  
                  <div className="space-y-4">
                    <div className="border-l-4 border-vietnam-gold pl-4">
                      <h5 className="font-semibold text-primary mb-2">1. Liên hệ mật thiết với nhân dân:</h5>
                      <p>
                        Đây là nguyên tắc có ý nghĩa sống còn. Hồ Chí Minh nhấn mạnh Đảng Cộng sản Việt Nam là một bộ phận của toàn thể dân tộc, không có lợi ích nào khác ngoài lợi ích của dân tộc. Quyền lực của Đảng là do nhân dân giao phó, vì vậy Đảng phải luôn lắng nghe dân, học hỏi dân, chịu sự kiểm tra của dân và phục vụ nhân dân vô điều kiện. <strong>Mất liên hệ với dân là mất tất cả.</strong>
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-vietnam-gold pl-4">
                      <h5 className="font-semibold text-primary mb-2">2. Tự phê bình và phê bình:</h5>
                      <p>
                        Người coi đây là <strong>quy luật phát triển của Đảng</strong>, là "thang thuốc" tốt nhất để chữa lành các căn bệnh, làm cho phần tốt nảy nở và phần xấu mất đi. Việc thực hiện tự phê bình và phê bình một cách thường xuyên, thẳng thắn, chân thành, có tình đồng chí là cách tốt nhất để Đảng tự chỉnh đốn, tự làm mình trong sạch hơn.
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-vietnam-gold pl-4">
                      <h5 className="font-semibold text-primary mb-2">3. Kỷ luật nghiêm minh và tự giác:</h5>
                      <p>
                        Sức mạnh của một tổ chức nằm ở kỷ luật. Kỷ luật của Đảng là kỷ luật sắt, đòi hỏi mọi đảng viên, không phân biệt chức vụ, phải tuân thủ nghiêm ngặt. Kỷ luật này phải được xây dựng trên cơ sở sự tự giác của mỗi đảng viên.
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-vietnam-gold pl-4">
                      <h5 className="font-semibold text-primary mb-2">4. Đoàn kết, thống nhất trong Đảng:</h5>
                      <p>
                        Đoàn kết là sinh mệnh của Đảng, là nguồn sức mạnh vô địch để vượt qua mọi khó khăn. Sự đoàn kết phải dựa trên cơ sở Cương lĩnh, đường lối của Đảng và nguyên tắc tập trung dân chủ.
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-vietnam-gold pl-4">
                      <h5 className="font-semibold text-primary mb-2">5. Thường xuyên chỉnh đốn Đảng:</h5>
                      <p>
                        Hồ Chí Minh yêu cầu Đảng phải thường xuyên tự đổi mới, tự chỉnh đốn, kiên quyết loại bỏ những phần tử thoái hóa, biến chất ra khỏi Đảng để giữ cho Đảng luôn trong sạch.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Phần 2: Vận dụng tư tưởng HCM */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mb-12"
        >
          <Card className="shadow-elegant border-border/50 bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6 md:p-8">
              <h3 className="vietnam-heading text-2xl text-primary mb-6 border-l-4 border-primary pl-4">
                2. Vận dụng tư tưởng Hồ Chí Minh: Nhận diện nguy cơ và đề xuất giải pháp củng cố niềm tin nhân dân
              </h3>
              
              <div className="scholarly-text space-y-6">
                
                {/* Phần a: Nhận diện nguy cơ */}
                <div>
                  <h4 className="vietnam-heading text-xl text-primary mb-4 font-semibold">
                    a. Nhận diện các nguy cơ làm suy giảm niềm tin
                  </h4>
                  <p className="mb-4">
                    Dựa trên những lời cảnh báo của Hồ Chí Minh, có thể nhận diện các nguy cơ chính mà Đảng cầm quyền phải đối mặt:
                  </p>
                  
                  <div className="space-y-4">
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                      <h5 className="font-semibold text-red-800 mb-2">• Nguy cơ quan liêu, xa rời nhân dân:</h5>
                      <p className="text-red-700">
                        Đây là nguy cơ hàng đầu. Khi cán bộ, đảng viên mắc bệnh quan liêu, họ sẽ không hiểu dân, không lắng nghe dân, ban hành những chính sách xa rời thực tế, gây phiền hà cho dân. Từ đó, họ biến mình từ "người đày tớ" thành "quan cách mạng", đứng trên dân, coi thường dân. Khoảng cách giữa Đảng và dân ngày càng lớn, niềm tin vì thế mà phai nhạt.
                      </p>
                    </div>
                    
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                      <h5 className="font-semibold text-red-800 mb-2">• Nguy cơ tham ô, lãng phí, tham nhũng:</h5>
                      <p className="text-red-700">
                        Hồ Chí Minh gọi tham ô, lãng phí, quan liêu là <strong>"giặc nội xâm"</strong>, là "kẻ địch bên trong" còn nguy hiểm hơn giặc ngoại xâm. Tham nhũng làm tha hóa cán bộ, làm mục rỗng bộ máy công quyền, gây bất công xã hội và làm tổn hại trực tiếp đến lợi ích của nhân dân. Đây là hành vi phản bội lại lý tưởng của Đảng và là nguyên nhân trực tiếp nhất gây mất lòng tin của nhân dân.
                      </p>
                    </div>
                    
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                      <h5 className="font-semibold text-red-800 mb-2">• Nguy cơ suy thoái về đạo đức, lối sống và "chủ nghĩa cá nhân":</h5>
                      <p className="text-red-700">
                        Chủ nghĩa cá nhân, theo Hồ Chí Minh, là nguồn gốc của mọi thói hư tật xấu. Nó đẻ ra sự kèn cựa địa vị, chạy theo danh lợi, xa hoa, nói không đi đôi với làm, sống ích kỷ, chỉ lo cho lợi ích của bản thân và gia đình mà quên đi lợi ích của tập thể, của nhân dân. Một đảng viên suy thoái về đạo đức sẽ không còn là tấm gương, làm mất đi hình ảnh tiên phong của người cộng sản.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Phần b: Giải pháp */}
                <div>
                  <h4 className="vietnam-heading text-xl text-primary mb-4 font-semibold">
                    b. Giải pháp củng cố niềm tin của nhân dân theo tư tưởng Hồ Chí Minh
                  </h4>
                  <p className="mb-4">
                    Để vượt qua những nguy cơ trên và giữ trọn niềm tin của nhân dân, cần vận dụng sáng tạo các nguyên tắc của Hồ Chí Minh vào thực tiễn:
                  </p>
                  
                  <div className="space-y-6">
                    <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
                      <h5 className="font-semibold text-green-800 mb-3">1. Thực chất hóa việc liên hệ mật thiết với nhân dân:</h5>
                      <ul className="space-y-2 text-green-700 ml-4">
                        <li>• Xây dựng cơ chế để nhân dân thực sự tham gia vào việc xây dựng Đảng, giám sát hoạt động của cán bộ, đảng viên. Cán bộ phải thường xuyên đối thoại, lắng nghe và giải quyết kịp thời những bức xúc chính đáng của người dân.</li>
                        <li>• Mọi chủ trương, đường lối phải xuất phát từ thực tiễn và lợi ích của nhân dân. Như Hồ Chí Minh đã nói, việc gì có lợi cho dân thì phải hết sức làm, việc gì có hại cho dân thì phải hết sức tránh.</li>
                      </ul>
                    </div>
                    
                    <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
                      <h5 className="font-semibold text-green-800 mb-3">2. Đẩy mạnh cuộc đấu tranh chống tham nhũng, tiêu cực một cách không khoan nhượng:</h5>
                      <ul className="space-y-2 text-green-700 ml-4">
                        <li>• Thực hiện nghiêm kỷ luật của Đảng và pháp luật của Nhà nước, xử lý nghiêm minh mọi trường hợp vi phạm, không có "vùng cấm", không có ngoại lệ.</li>
                        <li>• Coi trọng việc rèn luyện đức tính <strong>liêm, chính</strong> cho cán bộ, đảng viên. Liêm là trong sạch, không tham lam; chính là ngay thẳng, không tà. Xây dựng một xã hội mà ở đó "một dân tộc biết cần, kiệm, biết liêm, là một dân tộc giàu về vật chất, mạnh về tinh thần".</li>
                      </ul>
                    </div>
                    
                    <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
                      <h5 className="font-semibold text-green-800 mb-3">3. Nâng cao chất lượng tự phê bình, phê bình và công tác cán bộ:</h5>
                      <ul className="space-y-2 text-green-700 ml-4">
                        <li>• Tự phê bình và phê bình phải được tiến hành thực chất, thẳng thắn, không nể nang, né tránh, nhằm mục đích giúp nhau cùng tiến bộ. Phải chống bệnh giấu giếm khuyết điểm, sợ phê bình.</li>
                        <li>• Tăng cường công tác xây dựng đội ngũ cán bộ, đảng viên có đủ cả <strong>đức và tài, trong đó đức là gốc</strong>. Cán bộ phải là những người vừa có năng lực hoàn thành nhiệm vụ, vừa là tấm gương đạo đức sáng ngời, thực sự là "công bộc" của dân.</li>
                      </ul>
                    </div>
                    
                    <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
                      <h5 className="font-semibold text-green-800 mb-3">4. Phát huy vai trò nêu gương của cán bộ, đảng viên:</h5>
                      <p className="text-green-700">
                        Hồ Chí Minh yêu cầu "đảng viên đi trước, làng nước theo sau". Cán bộ, đảng viên, đặc biệt là người đứng đầu, phải gương mẫu trong mọi việc, từ công tác, lối sống đến đạo đức. Lời nói phải đi đôi với việc làm, tạo ra sự tin cậy và lan tỏa trong xã hội.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Kết luận */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mb-12"
        >
          <Card className="shadow-elegant border-border/50 bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6 md:p-8">
              <h3 className="vietnam-heading text-2xl text-primary mb-6 text-center">
                Kết luận
              </h3>
              
              <div className="scholarly-text space-y-4">
                <p>
                  Niềm tin của nhân dân là tài sản vô giá, là thước đo uy tín và là nền tảng cho sự tồn tại, phát triển của Đảng cầm quyền. Tư tưởng Hồ Chí Minh về xây dựng Đảng trong sạch, vững mạnh không chỉ là di sản lý luận mà còn là kim chỉ nam cho hành động thực tiễn.
                </p>
                <p>
                  Để tránh nguy cơ đánh mất lòng tin của nhân dân, không có con đường nào khác ngoài việc Đảng phải thường xuyên tự soi, tự sửa, kiên quyết đấu tranh với những tiêu cực trong nội bộ, thực sự gắn bó máu thịt với nhân dân, và luôn hành động vì lợi ích tối cao của dân tộc.
                </p>
                
                <blockquote className="vietnam-blockquote text-xl text-center mx-auto max-w-3xl">
                  "Ngoài lợi ích của dân tộc, của Tổ quốc, thì Đảng không có lợi ích gì khác"
                </blockquote>
                <footer className="text-center text-vietnam-red font-medium">
                  — Chủ tịch Hồ Chí Minh
                </footer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default CauHoiCuongThi;