import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";

// Import images
import codang from "@/assets/co-dang.jpg";
import image4111 from "@/assets/4.1.1.jpg";
import image41112 from "@/assets/4.1.1.2.jpg";
import image41113 from "@/assets/4.1.1.3.jpg";
import image41114 from "@/assets/4.1.1.4.jpg";

// Interface for section items
interface SectionItem {
  id: string;
  title: string;
  content: string;
  image?: string;
  imageAlt?: string;
}

const Home = () => {
  // Phần 4.1: Đảng Cộng sản Việt Nam
  const section41Content: SectionItem[] = [
    {
      id: "4.1.1.1",
      title: "Tính tất yếu ra đời của Đảng Cộng sản Việt Nam",
      image: image4111,
      imageAlt: "Hình ảnh minh họa quá trình hình thành Đảng Cộng sản Việt Nam",
      content: `**Bối cảnh lịch sử:**

Vào cuối thế kỷ XIX – đầu thế kỷ XX, xã hội Việt Nam khủng hoảng sâu sắc. Thực dân Pháp áp bức, bóc lột, tước đoạt độc lập dân tộc. Các phong trào yêu nước theo nhiều khuynh hướng khác nhau đã liên tục nổ ra: phong trào Cần Vương, khởi nghĩa Yên Thế, Đông Du, Duy Tân…

Tuy nhiên, tất cả đều thất bại. **Nguyên nhân chủ yếu:** các phong trào này chưa có một đường lối chính trị khoa học, thiếu một tổ chức cách mạng đủ mạnh để lãnh đạo.

**Sự phát triển của phong trào công nhân:**

Đầu thế kỷ XX, giai cấp công nhân Việt Nam ra đời và nhanh chóng trưởng thành. Tuy nhiên, phong trào công nhân lúc này mới mang tính chất tự phát, chưa có tổ chức chính trị đủ sức lãnh đạo, chưa trở thành lực lượng tự giác.

**Vai trò của chủ nghĩa Mác – Lênin:**

Hồ Chí Minh chỉ rõ, chỉ có chủ nghĩa Mác – Lênin mới giải quyết triệt để mâu thuẫn cơ bản của xã hội Việt Nam lúc bấy giờ. Sự truyền bá chủ nghĩa Mác – Lênin vào phong trào công nhân và phong trào yêu nước Việt Nam là điều kiện quyết định để cách mạng Việt Nam có con đường đúng đắn.

**Sự kết hợp ba yếu tố:**
- Chủ nghĩa Mác – Lênin (hệ tư tưởng khoa học, cách mạng)
- Phong trào công nhân (giai cấp tiên phong)
- Phong trào yêu nước (truyền thống quý báu của dân tộc)

Đây chính là cơ sở tất yếu dẫn tới sự ra đời của Đảng Cộng sản Việt Nam năm 1930.

**Kết luận:**

"Cách mạng Việt Nam muốn thắng lợi phải có Đảng lãnh đạo. Đảng ra đời là một tất yếu khách quan, chấm dứt khủng hoảng về đường lối cứu nước và giai cấp lãnh đạo, biến phong trào yêu nước và công nhân từ tự phát thành tự giác, mở ra thời kỳ mới cho cách mạng Việt Nam."`,
    },
    {
      id: "4.1.1.2",
      title: "Vai trò lãnh đạo của Đảng",
      image: image41112,
      imageAlt: "Vai trò lãnh đạo của Đảng Cộng sản Việt Nam trong các giai đoạn lịch sử",
      content: `**Đảng là nhân tố quyết định mọi thắng lợi:**

Từ khi có Đảng, cách mạng Việt Nam giành được những thắng lợi to lớn:
- Lãnh đạo nhân dân giành độc lập dân tộc bằng Cách mạng Tháng Tám 1945
- Lãnh đạo hai cuộc kháng chiến chống thực dân Pháp và đế quốc Mỹ thắng lợi
- Lãnh đạo công cuộc đổi mới đất nước từ năm 1986 đến nay

**Mục tiêu cách mạng mà Đảng lãnh đạo:**
- Giải phóng dân tộc, thống nhất đất nước
- Xây dựng chủ nghĩa xã hội, hướng tới một xã hội công bằng, dân chủ, văn minh
- Đưa Việt Nam phát triển thành nước giàu mạnh, hạnh phúc

**Đảng và nhân dân:**

"Đảng ta không có lợi ích nào khác ngoài lợi ích của nhân dân và dân tộc"

Đảng vừa là người lãnh đạo, vừa là người đầy tớ trung thành của nhân dân. Đảng phải gắn bó mật thiết với nhân dân, coi dân là gốc, dựa vào dân để xây dựng và bảo vệ đất nước.`,
    },
    {
      id: "4.1.1.3",
      title: "Phẩm chất đạo đức cách mạng của Đảng",
      image: image41113,
      imageAlt: "Phẩm chất đạo đức cách mạng - nền tảng của Đảng Cộng sản",
      content: `"Đạo đức cách mạng là gốc, là nền tảng. Nếu thiếu nó thì người cách mạng không thể làm nổi việc lớn"

**Đối với mình:**
- Cán bộ, đảng viên phải khiêm tốn, không tự kiêu, tự đại
- Luôn rèn luyện, tu dưỡng để hoàn thiện bản thân

**Đối với người:**
- Không nịnh hót người trên, không coi thường người dưới
- Giữ tình đồng chí thương yêu lẫn nhau

**Đối với việc:**
- Đặt việc công, việc nước lên trên, trước việc tư, việc nhà
- "Việc thiện thì dù nhỏ mấy cũng làm, việc ác thì dù nhỏ mấy cũng tránh"

**Nguyên tắc cầm quyền:**

"Đảng ta là Đảng cầm quyền. Mỗi đảng viên và cán bộ phải thật sự thấm nhuần đạo đức cách mạng, thật sự cần, kiệm, liêm, chính, chí công vô tư. Phải giữ gìn Đảng ta thật trong sạch, phải xứng đáng là người lãnh đạo, là người đầy tớ thật trung thành của nhân dân"`,
    },
    {
      id: "4.1.1.4",
      title: "Yêu cầu đối với cán bộ, đảng viên",
      image: image41114,
      imageAlt: "Yêu cầu về phẩm chất đạo đức đối với cán bộ, đảng viên",
      content: `**Những yêu cầu cơ bản:**

- **Thấm nhuần đạo đức cách mạng**
- **Thực hành chuẩn mực:** cần, kiệm, liêm, chính, chí công vô tư
- **Gắn bó mật thiết với nhân dân,** chăm lo đời sống nhân dân
- **Xứng đáng** vừa là người lãnh đạo, vừa là người đầy tớ trung thành của nhân dân

**Tiêu chuẩn "Cần, kiệm, liêm, chính":**
- **Cần:** Siêng năng, tích cực trong công việc
- **Kiệm:** Tiết kiệm, không xa hoa, lãng phí
- **Liêm:** Trong sạch, không tham nhũng
- **Chính:** Công tâm, khách quan, đúng đắn

"Cán bộ, đảng viên phải là những người gương mẫu đầu tiên về mọi mặt để nhân dân tin tưởng và noi theo"`,
    },
    {
      id: "4.1.1.5",
      title: "Nguyên tắc đạo đức mà Hồ Chí Minh nhấn mạnh",
      content: `**Thương yêu con người, sống có tình nghĩa:**

"Trong bầu trời không có gì quý bằng nhân dân. Trong thế giới không có gì mạnh bằng lực lượng đoàn kết của nhân dân"

Người yêu thương đặc biệt những người nghèo khổ, bị áp bức, bóc lột.

**Tinh thần quốc tế trong sáng:**
- Đoàn kết với nhân dân các dân tộc bị áp bức
- Đoàn kết với giai cấp vô sản toàn thế giới
- "Bốn phương vô sản đều là anh em"

**Nói đi đôi với làm:**

"Miệng nói, tay làm, nói ít làm nhiều, làm tốt hơn nói"

Phê phán thói quen "nói nhiều làm ít", coi đó là căn bệnh của cán bộ, đảng viên.

**Đạo đức cách mạng phải rèn luyện hằng ngày:**

Không phải tự nhiên có, mà hình thành qua đấu tranh, rèn luyện lâu dài.

"Ngọc càng mài càng sáng, vàng càng luyện càng trong"

**Kết luận:**
Tư tưởng Hồ Chí Minh về tính tất yếu và vai trò lãnh đạo của Đảng Cộng sản Việt Nam cho thấy: Đảng là sản phẩm tất yếu của lịch sử dân tộc và thời đại. Đảng là nhân tố quyết định mọi thắng lợi của cách mạng Việt Nam. Đảng phải thường xuyên rèn luyện, giữ gìn phẩm chất đạo đức cách mạng, gắn bó mật thiết với nhân dân để xứng đáng là người lãnh đạo, người đầy tớ trung thành của nhân dân.`,
    },
    {
      id: "4.1.2.1",
      title: "Đảng là đạo đức, là văn minh",
      content: `Đây là một luận điểm quan trọng và đặc sắc trong tư tưởng Hồ Chí Minh về Đảng Cộng sản.

**Nền tảng của Đảng:**

Tại Lễ Kỷ niệm 30 năm ngày thành lập Đảng (năm 1960), Hồ Chí Minh đã khẳng định: **"Đảng ta là đạo đức, là văn minh"**. Người coi đạo đức là gốc, là nền tảng của người cách mạng và của Đảng.

**Biểu hiện của "đạo đức, văn minh":**

**Mục đích hoạt động:** Mục đích duy nhất của Đảng là lãnh đạo đấu tranh giải phóng dân tộc, giải phóng xã hội, giải phóng giai cấp và con người. Mọi đường lối, chủ trương và hoạt động của Đảng đều phải nhằm mục đích này, vì lợi ích của dân tộc, của nhân dân.

**Đội ngũ đảng viên:** Mỗi đảng viên phải thấm nhuần đạo đức cách mạng, ra sức tu dưỡng, rèn luyện để xứng đáng là người lãnh đạo, người đầy tớ thật trung thành của nhân dân. Hồ Chí Minh nhấn mạnh đảng viên phải có tinh thần đồng chí thương yêu lẫn nhau, trung với Đảng, trung với nước, hiếu với dân, cần, kiệm, liêm, chính, chí công vô tư.

**Sự trong sạch:** Đảng phải luôn giữ gìn sự trong sạch, vững mạnh, làm tròn sứ mệnh lịch sử là lãnh đạo nhân dân giành độc lập cho Tổ quốc và tự do, ấm no, hạnh phúc cho nhân dân. Trong giai đoạn Đảng cầm quyền, Hồ Chí Minh càng nhấn mạnh việc phòng chống các tiêu cực trong Đảng.

**Xây dựng Đảng văn minh:** Đảng phải hoạt động trong khuôn khổ Hiến pháp và pháp luật, không phải là tổ chức đứng trên dân tộc. Đảng văn minh còn thể hiện ở đội ngũ đảng viên gương mẫu, có quan hệ quốc tế trong sáng, vì lợi ích chung của các dân tộc.`,
    },
    {
      id: "4.1.2.2",
      title: "Những vấn đề nguyên tắc trong hoạt động của Đảng",
      content: `Để xây dựng Đảng trong sạch, vững mạnh, Hồ Chí Minh đã nêu ra những nguyên tắc cơ bản, cốt lõi:

**1. Đảng lấy chủ nghĩa Mác - Lênin làm nền tảng tư tưởng và kim chỉ nam cho hành động:**

"Đảng muốn vững thì phải có chủ nghĩa làm cốt... Đảng mà không có chủ nghĩa cũng như người không có trí khôn, tàu không có bàn chỉ nam"

**2. Tập trung dân chủ:** Đây là nguyên tắc tổ chức cơ bản của Đảng. Nguyên tắc này đòi hỏi phải tập trung trên nền tảng dân chủ, phát huy dân chủ để đi đến tập trung. Khi thảo luận, đảng viên được bày tỏ hết ý kiến, nhưng khi đã có nghị quyết thì phải chấp hành nghiêm túc.

**3. Tập thể lãnh đạo, cá nhân phụ trách:** Đây là nguyên tắc lãnh đạo của Đảng. Tập thể lãnh đạo để phát huy trí tuệ của nhiều người, tránh độc đoán, chuyên quyền. Cá nhân phụ trách để đề cao trách nhiệm, tránh dựa dẫm, ỷ lại.

**4. Tự phê bình và phê bình:** Hồ Chí Minh xem đây là quy luật phát triển của Đảng, là "thang thuốc" tốt nhất để làm cho phần tốt trong mỗi người nảy nở, phần xấu bị mất đi. Người cho rằng, tự phê bình và phê bình phải được tiến hành thường xuyên, thẳng thắn, chân thành, có tình đồng chí thương yêu lẫn nhau.

**5. Kỷ luật nghiêm minh, tự giác:** Sức mạnh của Đảng bắt nguồn từ kỷ luật, từ sự thống nhất ý chí và hành động. Kỷ luật của Đảng là kỷ luật sắt, đòi hỏi mọi đảng viên phải chấp hành như nhau, không có ngoại lệ.

**6. Thường xuyên chỉnh đốn Đảng:** Quyền lực của Đảng là do giai cấp công nhân, nhân dân lao động và toàn dân tộc giao phó. Vì vậy, Đảng phải thường xuyên tự chỉnh đốn, loại bỏ những phần tử thoái hóa, biến chất ra khỏi Đảng để làm tròn trách nhiệm trước nhân dân.

**7. Đoàn kết, thống nhất trong Đảng:** Đây là sinh mệnh của Đảng, là nguồn sức mạnh vô địch.

"Nhờ đoàn kết chặt chẽ, một lòng một dạ phục vụ giai cấp, phục vụ nhân dân, phục vụ Tổ quốc, cho nên từ ngày thành lập đến nay, Đảng ta đã đoàn kết, tổ chức và lãnh đạo nhân dân ta hăng hái đấu tranh tiến từ thắng lợi này đến thắng lợi khác"

**8. Đảng phải liên hệ mật thiết với nhân dân:** Đảng Cộng sản Việt Nam là một bộ phận của toàn thể dân tộc Việt Nam, không có lợi ích nào khác ngoài lợi ích của nhân dân, của Tổ quốc. Đảng phải lắng nghe ý kiến của dân, học hỏi dân, dựa vào dân để xây dựng Đảng.

**9. Đoàn kết quốc tế:** Đảng phải giữ vững và tăng cường mối quan hệ quốc tế trong sáng, kết hợp sức mạnh dân tộc với sức mạnh thời đại.`,
    },
    {
      id: "4.1.2.3",
      title: "Xây dựng đội ngũ cán bộ, đảng viên",
      content: `"Cán bộ là cái gốc của mọi công việc", "muôn việc thành công hoặc thất bại, đều do cán bộ tốt hoặc kém"

Yêu cầu đối với đội ngũ cán bộ, đảng viên bao gồm:

**Phải tuyệt đối trung thành với Đảng:** Luôn đặt lợi ích của Đảng và của Tổ quốc lên trên hết, sẵn sàng hy sinh lợi ích cá nhân cho lợi ích chung.

**Phải có năng lực và phẩm chất:** Cán bộ, đảng viên phải vừa có đức, vừa có tài, trong đó đức là gốc. Họ phải không ngừng học tập để nâng cao trình độ về mọi mặt.

**Phải là người lãnh đạo, người đầy tớ trung thành của nhân dân:** Luôn gần dân, trọng dân, lắng nghe dân, học hỏi dân và chịu sự kiểm tra của dân.

**Phải là những chiến sĩ tiên phong, gương mẫu:** Luôn đi trước, làm gương cho quần chúng noi theo. Phải dám chịu trách nhiệm, năng động, sáng tạo.

**Phải kiên quyết chống chủ nghĩa cá nhân và các tiêu cực khác:** 

Hồ Chí Minh coi chủ nghĩa cá nhân là "giặc nội xâm", là kẻ địch bên trong, nguy hiểm hơn giặc ngoại xâm. Phải kiên quyết chống tham ô, lãng phí, quan liêu và các biểu hiện suy thoái về tư tưởng, đạo đức, lối sống.

**Kết luận:**

Tư tưởng Hồ Chí Minh về xây dựng Đảng trong sạch, vững mạnh là một hệ thống quan điểm toàn diện, sâu sắc về Đảng cầm quyền. Những nguyên tắc này không chỉ có giá trị lịch sử mà còn có ý nghĩa thực tiễn sâu sắc cho việc xây dựng Đảng hiện nay.`,
    },
    {
      id: "4.2.1",
      title: "Bản chất giai cấp của nhà nước",
      imageAlt: "Cảnh tượng độc lập - Nhà nước dân chủ nhân dân Việt Nam ra đời",
      content: `Theo Hồ Chí Minh, Nhà nước Việt Nam là một nhà nước dân chủ, nhưng không phải là nhà nước phi giai cấp. Ngay từ khi thành lập, Nhà nước Việt Nam mới mang bản chất của giai cấp công nhân.

**Khẳng định trong Hiến pháp:**

"Nhà nước của ta là Nhà nước dân chủ nhân dân, dựa trên nền tảng liên minh công nông, do giai cấp công nhân lãnh đạo"

**Vai trò của Đảng Cộng sản:**
Bản chất giai cấp công nhân của Nhà nước được thể hiện ở chỗ Đảng Cộng sản Việt Nam giữ vai trò và vị thế cầm quyền. Sự lãnh đạo của Đảng đảm bảo cho Nhà nước mang tính định hướng xã hội chủ nghĩa, phục vụ lợi ích của nhân dân lao động.

**Nguyên tắc tổ chức:**
Nguyên tắc tổ chức và hoạt động cơ bản của Nhà nước là **nguyên tắc tập trung dân chủ**.`,
    },
    {
      id: "4.2.2",
      title: "Nhà nước của nhân dân",
      content: `Luận điểm này thể hiện quyền làm chủ của nhân dân.

**Quyền lực thuộc về nhân dân:**

"Tất cả quyền bính trong nước là của toàn thể nhân dân Việt Nam"

Nhân dân thực thi quyền lực của mình thông qua Quốc hội và Hội đồng nhân dân các cấp do chính nhân dân bầu ra.

**Ủy thác quyền lực:**
Quyền lực nhà nước là do nhân dân ủy thác cho các cơ quan nhà nước. Do đó, các cơ quan nhà nước và cán bộ, công chức chỉ là "công bộc" của dân, có nhiệm vụ "gánh vác việc chung cho dân, chứ không phải để đè đầu dân".

**Quyền giám sát của nhân dân:**
Nhân dân có quyền kiểm soát, giám sát, phê bình nhà nước, có quyền bãi miễn những đại biểu mà họ đã lựa chọn nếu những người đó không xứng đáng với sự tín nhiệm.

"Nếu Chính phủ làm hại dân thì dân có quyền đuổi Chính phủ"`,
    },
    {
      id: "4.2.3",
      title: "Nhà nước do nhân dân",
      content: `Luận điểm này thể hiện vai trò của nhân dân trong việc xây dựng, tổ chức và duy trì hoạt động của Nhà nước.

**Quyền làm chủ của nhân dân:**

"Nước ta là nước dân chủ, nghĩa là nước nhà do nhân dân làm chủ"

**Thành lập nhà nước:**
Nhân dân thành lập nên nhà nước thông qua việc thực hiện quyền bầu cử một cách dân chủ, để lựa chọn ra những người đại diện cho mình vào các cơ quan quyền lực nhà nước.

**Quyền lợi và nghĩa vụ:**
Quyền lợi và nghĩa vụ của người dân luôn đi đôi với nhau. Theo Hồ Chí Minh, khi nhân dân có quyền làm chủ thì cũng có nghĩa vụ làm tròn bổn phận công dân, như tuân thủ pháp luật, đóng thuế để xây dựng và bảo vệ Tổ quốc.

**Trách nhiệm của nhà nước:**
Nhà nước phải có trách nhiệm tạo mọi điều kiện để nhân dân thực thi quyền làm chủ, đồng thời phải tăng cường công tác giáo dục để nâng cao năng lực làm chủ cho nhân dân.`,
    },
    {
      id: "4.2.4",
      title: "Nhà nước vì nhân dân",
      content: `Đây là luận điểm thể hiện mục tiêu hoạt động của Nhà nước.

**Phục vụ lợi ích nhân dân:**
Nhà nước vì nhân dân là nhà nước **phục vụ lợi ích và nguyện vọng của nhân dân**, không có đặc quyền đặc lợi, thực sự trong sạch, cần kiệm liêm chính.

**Mục tiêu duy nhất:**
Mục tiêu duy nhất của Nhà nước là mưu cầu tự do, hạnh phúc cho mọi người. Mọi chủ trương, chính sách của Nhà nước đều phải xuất phát từ lợi ích của dân.

**Cán bộ công chức:**
Cán bộ, công chức nhà nước phải vừa là người lãnh đạo, vừa là **"người đày tớ thật trung thành của nhân dân"**. Họ phải gần dân, lắng nghe dân, hiểu dân và thực sự quan tâm đến đời sống vật chất và tinh thần của nhân dân.`,
    },
    {
      id: "4.2.5",
      title: "Nhà nước hợp hiến, hợp pháp",
      content: `Hồ Chí Minh luôn chú trọng việc xây dựng một nền tảng pháp lý cho Nhà nước Việt Nam mới.

**Tổ chức Tổng tuyển cử:**
Ngay sau khi Tuyên ngôn độc lập được công bố, trong phiên họp đầu tiên của Chính phủ lâm thời (ngày 3-9-1945), Người đã đề nghị phải tổ chức càng sớm càng tốt cuộc **Tổng tuyển cử** để lập ra Quốc hội, rồi từ đó lập ra Chính phủ và soạn thảo Hiến pháp.

**Xây dựng Hiến pháp:**
Cuộc Tổng tuyển cử đầu tiên được tiến hành vào ngày 6-1-1946, và Quốc hội khóa I đã thông qua hai bản **Hiến pháp (năm 1946 và 1959)**, đặt cơ sở pháp lý vững chắc cho sự tồn tại và hoạt động của nhà nước.

**Ý nghĩa:**
Việc xây dựng Hiến pháp và tổ chức Tổng tuyển cử thể hiện tinh thần dân chủ và pháp quyền trong tư tưởng Hồ Chí Minh về xây dựng nhà nước.`,
    },
    {
      id: "4.2.6",
      title: "Nhà nước thượng tôn pháp luật",
      content: `Đây là nhà nước quản lý đất nước bằng bộ máy và các biện pháp được Hiến pháp và pháp luật quy định.

**Nâng cao ý thức pháp luật:**
Hồ Chí Minh đặc biệt chú trọng việc nâng cao trình độ hiểu biết và ý thức tuân thủ pháp luật trong nhân dân. 

"Biết hưởng quyền dân chủ, biết dùng quyền dân chủ của mình, dám nói, dám làm"

**Thực thi pháp luật nghiêm minh:**
Pháp luật phải được thực thi một cách công bằng, nghiêm minh và bình đẳng cho tất cả mọi người, không có ngoại lệ. Người phê phán hiện tượng thiếu tính nghiêm minh của pháp luật: **"thưởng có khi quá rộng, mà phạt thì không nghiêm"**.

**Gương mẫu của lãnh đạo:**
Bản thân Hồ Chí Minh luôn là một tấm gương sáng về việc sống và làm việc theo Hiến pháp và pháp luật.`,
    },
    {
      id: "4.2.7",
      title: "Pháp quyền nhân nghĩa",
      content: `Đây là một đặc điểm độc đáo trong tư tưởng Hồ Chí Minh về nhà nước pháp quyền.

**Tôn trọng quyền con người:**
Pháp quyền nhân nghĩa có nghĩa là nhà nước phải tôn trọng, bảo đảm và thực thi đầy đủ các **quyền con người**, chăm lo đến lợi ích của mọi người.

**Ghi nhận toàn diện quyền con người:**
Hiến pháp và hệ thống pháp luật của Việt Nam ngay từ đầu đã ghi nhận một cách toàn diện quyền con người trên các lĩnh vực chính trị, kinh tế, văn hóa, xã hội.

**Tính nhân văn sâu sắc:**
Nhà nước pháp quyền của Hồ Chí Minh không chỉ là công cụ quản lý mà còn mang tính nhân văn sâu sắc, tuyệt đối chống lại sự chuyên quyền, độc đoán, đối xử với con người một cách có tình có lý, dựa trên nền tảng đạo đức và các giá trị xã hội.

**Xét xử theo pháp luật:**
Ngay cả đối với những phần tử phản bội Tổ quốc, Người cũng tuyên bố sẽ xét xử theo pháp luật chứ không tàn sát một cách bừa bãi.

**Kết luận:**
Tư tưởng Hồ Chí Minh về nhà nước của dân, do dân, vì dân là một hệ thống quan điểm toàn diện về xây dựng nhà nước dân chủ và pháp quyền. Đây là những nguyên tắc cơ bản để xây dựng một nhà nước thực sự phục vụ nhân dân và bảo đảm quyền làm chủ của nhân dân.`,
    },
  ];

  // Phần 4.2: Nhà nước của dân, do dân, vì dân
  const section42Content: SectionItem[] = [
    {
      id: "4.2.1",
      title: "Bản chất giai cấp của nhà nước",
      content: `Theo Hồ Chí Minh, Nhà nước Việt Nam là một nhà nước dân chủ, nhưng không phải là nhà nước phi giai cấp. Ngay từ khi thành lập, Nhà nước Việt Nam mới mang bản chất của giai cấp công nhân.

**Khẳng định trong Hiến pháp:**

"Nhà nước của ta là Nhà nước dân chủ nhân dân, dựa trên nền tảng liên minh công nông, do giai cấp công nhân lãnh đạo"

**Vai trò của Đảng Cộng sản:**
Bản chất giai cấp công nhân của Nhà nước được thể hiện ở chỗ Đảng Cộng sản Việt Nam giữ vai trò và vị thế cầm quyền. Sự lãnh đạo của Đảng đảm bảo cho Nhà nước mang tính định hướng xã hội chủ nghĩa, phục vụ lợi ích của nhân dân lao động.

**Nguyên tắc tổ chức:**
Nguyên tắc tổ chức và hoạt động cơ bản của Nhà nước là **nguyên tắc tập trung dân chủ**.`,
    },
    {
      id: "4.2.2",
      title: "Nhà nước của nhân dân",
      content: `Luận điểm này thể hiện quyền làm chủ của nhân dân.

**Quyền lực thuộc về nhân dân:**

"Tất cả quyền bính trong nước là của toàn thể nhân dân Việt Nam"

Nhân dân thực thi quyền lực của mình thông qua Quốc hội và Hội đồng nhân dân các cấp do chính nhân dân bầu ra.

**Ủy thác quyền lực:**
Quyền lực nhà nước là do nhân dân ủy thác cho các cơ quan nhà nước. Do đó, các cơ quan nhà nước và cán bộ, công chức chỉ là "công bộc" của dân, có nhiệm vụ "gánh vác việc chung cho dân, chứ không phải để đè đầu dân".

**Quyền giám sát của nhân dân:**
Nhân dân có quyền kiểm soát, giám sát, phê bình nhà nước, có quyền bãi miễn những đại biểu mà họ đã lựa chọn nếu những người đó không xứng đáng với sự tín nhiệm.

"Nếu Chính phủ làm hại dân thì dân có quyền đuổi Chính phủ"`,
    },
    {
      id: "4.2.3",
      title: "Nhà nước do nhân dân",
      content: `Luận điểm này thể hiện vai trò của nhân dân trong việc xây dựng, tổ chức và duy trì hoạt động của Nhà nước.

**Quyền làm chủ của nhân dân:**

"Nước ta là nước dân chủ, nghĩa là nước nhà do nhân dân làm chủ"

**Thành lập nhà nước:**
Nhân dân thành lập nên nhà nước thông qua việc thực hiện quyền bầu cử một cách dân chủ, để lựa chọn ra những người đại diện cho mình vào các cơ quan quyền lực nhà nước.

**Quyền lợi và nghĩa vụ:**
Quyền lợi và nghĩa vụ của người dân luôn đi đôi với nhau. Theo Hồ Chí Minh, khi nhân dân có quyền làm chủ thì cũng có nghĩa vụ làm tròn bổn phận công dân, như tuân thủ pháp luật, đóng thuế để xây dựng và bảo vệ Tổ quốc.

**Trách nhiệm của nhà nước:**
Nhà nước phải có trách nhiệm tạo mọi điều kiện để nhân dân thực thi quyền làm chủ, đồng thời phải tăng cường công tác giáo dục để nâng cao năng lực làm chủ cho nhân dân.`,
    },
    {
      id: "4.2.4",
      title: "Nhà nước vì nhân dân",
      content: `Đây là luận điểm thể hiện mục tiêu hoạt động của Nhà nước.

**Phục vụ lợi ích nhân dân:**
Nhà nước vì nhân dân là nhà nước **phục vụ lợi ích và nguyện vọng của nhân dân**, không có đặc quyền đặc lợi, thực sự trong sạch, cần kiệm liêm chính.

**Mục tiêu duy nhất:**
Mục tiêu duy nhất của Nhà nước là mưu cầu tự do, hạnh phúc cho mọi người. Mọi chủ trương, chính sách của Nhà nước đều phải xuất phát từ lợi ích của dân.

**Cán bộ công chức:**
Cán bộ, công chức nhà nước phải vừa là người lãnh đạo, vừa là **"người đày tớ thật trung thành của nhân dân"**. Họ phải gần dân, lắng nghe dân, hiểu dân và thực sự quan tâm đến đời sống vật chất và tinh thần của nhân dân.`,
    },
    {
      id: "4.2.5",
      title: "Nhà nước hợp hiến, hợp pháp",
      content: `Hồ Chí Minh luôn chú trọng việc xây dựng một nền tảng pháp lý cho Nhà nước Việt Nam mới.

**Tổ chức Tổng tuyển cử:**
Ngay sau khi Tuyên ngôn độc lập được công bố, trong phiên họp đầu tiên của Chính phủ lâm thời (ngày 3-9-1945), Người đã đề nghị phải tổ chức càng sớm càng tốt cuộc **Tổng tuyển cử** để lập ra Quốc hội, rồi từ đó lập ra Chính phủ và soạn thảo Hiến pháp.

**Xây dựng Hiến pháp:**
Cuộc Tổng tuyển cử đầu tiên được tiến hành vào ngày 6-1-1946, và Quốc hội khóa I đã thông qua hai bản **Hiến pháp (năm 1946 và 1959)**, đặt cơ sở pháp lý vững chắc cho sự tồn tại và hoạt động của nhà nước.

**Ý nghĩa:**
Việc xây dựng Hiến pháp và tổ chức Tổng tuyển cử thể hiện tinh thần dân chủ và pháp quyền trong tư tưởng Hồ Chí Minh về xây dựng nhà nước.`,
    },
    {
      id: "4.2.6",
      title: "Nhà nước thượng tôn pháp luật",
      content: `Đây là nhà nước quản lý đất nước bằng bộ máy và các biện pháp được Hiến pháp và pháp luật quy định.

**Nâng cao ý thức pháp luật:**
Hồ Chí Minh đặc biệt chú trọng việc nâng cao trình độ hiểu biết và ý thức tuân thủ pháp luật trong nhân dân. 

"Biết hưởng quyền dân chủ, biết dùng quyền dân chủ của mình, dám nói, dám làm"

**Thực thi pháp luật nghiêm minh:**
Pháp luật phải được thực thi một cách công bằng, nghiêm minh và bình đẳng cho tất cả mọi người, không có ngoại lệ. Người phê phán hiện tượng thiếu tính nghiêm minh của pháp luật: **"thưởng có khi quá rộng, mà phạt thì không nghiêm"**.

**Gương mẫu của lãnh đạo:**
Bản thân Hồ Chí Minh luôn là một tấm gương sáng về việc sống và làm việc theo Hiến pháp và pháp luật.`,
    },
    {
      id: "4.2.7",
      title: "Pháp quyền nhân nghĩa",
      content: `Đây là một đặc điểm độc đáo trong tư tưởng Hồ Chí Minh về nhà nước pháp quyền.

**Tôn trọng quyền con người:**
Pháp quyền nhân nghĩa có nghĩa là nhà nước phải tôn trọng, bảo đảm và thực thi đầy đủ các **quyền con người**, chăm lo đến lợi ích của mọi người.

**Ghi nhận toàn diện quyền con người:**
Hiến pháp và hệ thống pháp luật của Việt Nam ngay từ đầu đã ghi nhận một cách toàn diện quyền con người trên các lĩnh vực chính trị, kinh tế, văn hóa, xã hội.

**Tính nhân văn sâu sắc:**
Nhà nước pháp quyền của Hồ Chí Minh không chỉ là công cụ quản lý mà còn mang tính nhân văn sâu sắc, tuyệt đối chống lại sự chuyên quyền, độc đoán, đối xử với con người một cách có tình có lý, dựa trên nền tảng đạo đức và các giá trị xã hội.

**Xét xử theo pháp luật:**
Ngay cả đối với những phần tử phản bội Tổ quốc, Người cũng tuyên bố sẽ xét xử theo pháp luật chứ không tàn sát một cách bừa bãi.`,
    },
  ];

  // Tách các phần 4.1 từ array gốc
  const section41Only = section41Content.filter((item) =>
    item.id.startsWith("4.1")
  );

  return (
    <div className="pt-24 pb-16 min-h-screen bg-gradient-scholarly">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Hero Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative mb-16 rounded-2xl overflow-hidden shadow-elegant"
        >
          <div className="relative h-64 md:h-80 lg:h-96">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            <img
              src={codang}
              alt="Hồ Chí Minh - Tư tưởng về Đảng và Nhà nước"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h3 className="vietnam-heading text-2xl md:text-3xl mb-2">
                Tư Tưởng Hồ Chí Minh
              </h3>
              <p className="text-white/90 text-lg">
                Về xây dựng Đảng và Nhà nước dân chủ
              </p>
            </div>
          </div>
        </motion.div>

        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="vietnam-heading text-4xl md:text-5xl lg:text-6xl text-primary mb-6 leading-tight">
            Chương 4
          </h1>
          <div className="w-20 h-1 bg-gradient-vietnam mx-auto mb-8"></div>
          <h2 className="text-xl md:text-2xl lg:text-3xl text-foreground/90 font-medium leading-relaxed max-w-5xl mx-auto">
            Tư tưởng Hồ Chí Minh về Đảng Cộng sản Việt Nam và Nhà nước của dân,
            do dân, vì dân
          </h2>
          <div className="mt-4 text-base md:text-lg text-foreground/70 font-medium space-y-2">
            <div>
              4.1. Đảng Cộng sản Việt Nam | 4.2. Nhà nước của dân, do dân, vì
              dân
            </div>
            <div className="text-sm text-foreground/60">
              Tính tất yếu, vai trò lãnh đạo, xây dựng Đảng trong sạch vững mạnh
              và nhà nước dân chủ pháp quyền
            </div>
          </div>
        </motion.div>

        {/* Section 4.1: Đảng Cộng sản Việt Nam */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-12"
        >
          <div className="mb-8 text-center">
            <h2 className="vietnam-heading text-2xl md:text-3xl text-primary mb-4">
              4.1. Đảng Cộng sản Việt Nam
            </h2>
            <div className="w-16 h-0.5 bg-gradient-vietnam mx-auto mb-4"></div>
            <p className="text-foreground/70 text-lg font-medium">
              Tính tất yếu, vai trò lãnh đạo và xây dựng Đảng trong sạch, vững
              mạnh
            </p>
          </div>

          <Card className="shadow-elegant border-border/50 bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6 md:p-8">
              <Accordion type="single" collapsible className="space-y-4">
                {section41Only.map((section, index) => (
                  <motion.div
                    key={section.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.05, duration: 0.6 }}
                  >
                    <AccordionItem
                      value={section.id}
                      className="border-border/30"
                    >
                      <AccordionTrigger className="text-left hover:text-primary transition-colors py-6">
                        <div className="flex items-center space-x-4">
                          <span className="bg-gradient-vietnam text-white px-3 py-1 rounded-full text-sm font-medium">
                            {section.id}
                          </span>
                          <span className="vietnam-heading text-lg">
                            {section.title}
                          </span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="accordion-content">
                          {/* Image if available */}
                          {section.image && (
                            <div className="mb-6">
                              <img
                                src={section.image}
                                alt={section.imageAlt || section.title}
                                className="w-full h-48 md:h-64 object-cover rounded-lg shadow-md"
                              />
                            </div>
                          )}
                          {section.content
                            .split("\n\n")
                            .map((paragraph, pIndex) => {
                              // Check if paragraph is a quote (contains quotes)
                              if (
                                paragraph.startsWith('"') &&
                                paragraph.endsWith('"')
                              ) {
                                return (
                                  <blockquote
                                    key={pIndex}
                                    className="vietnam-blockquote"
                                  >
                                    {paragraph}
                                  </blockquote>
                                );
                              }
                              // Check if paragraph is a section heading
                              else if (
                                paragraph.startsWith("**") &&
                                paragraph.includes(":**")
                              ) {
                                return (
                                  <h4
                                    key={pIndex}
                                    className="vietnam-heading text-lg text-primary mt-6 mb-3"
                                  >
                                    {paragraph
                                      .replace(/\*\*/g, "")
                                      .replace(":", "")}
                                  </h4>
                                );
                              }
                              // Check if paragraph contains bullet points (starts with -)
                              else if (paragraph.includes("- ")) {
                                const bulletPoints = paragraph
                                  .split("\n")
                                  .filter((line) =>
                                    line.trim().startsWith("- ")
                                  );
                                const nonBulletText = paragraph
                                  .split("\n")
                                  .filter(
                                    (line) => !line.trim().startsWith("- ")
                                  )
                                  .join("\n");

                                return (
                                  <div key={pIndex} className="mb-4">
                                    {nonBulletText && (
                                      <p className="scholarly-text mb-3">
                                        {nonBulletText
                                          .replace(
                                            /\*\*(.*?)\*\*/g,
                                            "<strong>$1</strong>"
                                          )
                                          .split("<strong>")
                                          .map((part, i) =>
                                            i % 2 === 0 ? (
                                              part
                                            ) : (
                                              <strong
                                                key={i}
                                                className="text-primary font-semibold"
                                              >
                                                {part.replace("</strong>", "")}
                                              </strong>
                                            )
                                          )}
                                      </p>
                                    )}
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                      {bulletPoints.map((bullet, bIndex) => (
                                        <li
                                          key={bIndex}
                                          className="scholarly-text"
                                        >
                                          {bullet
                                            .replace("- ", "")
                                            .replace(
                                              /\*\*(.*?)\*\*/g,
                                              "<strong>$1</strong>"
                                            )
                                            .split("<strong>")
                                            .map((part, i) =>
                                              i % 2 === 0 ? (
                                                part
                                              ) : (
                                                <strong
                                                  key={i}
                                                  className="text-primary font-semibold"
                                                >
                                                  {part.replace(
                                                    "</strong>",
                                                    ""
                                                  )}
                                                </strong>
                                              )
                                            )}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                );
                              }
                              // Regular paragraph with bold formatting
                              else {
                                return (
                                  <p
                                    key={pIndex}
                                    className="scholarly-text mb-4"
                                  >
                                    {paragraph
                                      .replace(
                                        /\*\*(.*?)\*\*/g,
                                        "<strong>$1</strong>"
                                      )
                                      .split("<strong>")
                                      .map((part, i) =>
                                        i % 2 === 0 ? (
                                          part
                                        ) : (
                                          <strong
                                            key={i}
                                            className="text-primary font-semibold"
                                          >
                                            {part.replace("</strong>", "")}
                                          </strong>
                                        )
                                      )}
                                  </p>
                                );
                              }
                            })}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </motion.div>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </motion.div>

        {/* Section 4.2: Nhà nước của dân, do dân, vì dân */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mb-12"
        >
          <div className="mb-8 text-center">
            <h2 className="vietnam-heading text-2xl md:text-3xl text-primary mb-4">
              4.2. Nhà nước của dân, do dân, vì dân
            </h2>
            <div className="w-16 h-0.5 bg-gradient-vietnam mx-auto mb-4"></div>
            <p className="text-foreground/70 text-lg font-medium">
              Nhà nước dân chủ và nhà nước pháp quyền
            </p>
          </div>

          <Card className="shadow-elegant border-border/50 bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6 md:p-8">
              <Accordion type="single" collapsible className="space-y-4">
                {section42Content.map((section, index) => (
                  <motion.div
                    key={section.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.05, duration: 0.6 }}
                  >
                    <AccordionItem
                      value={section.id}
                      className="border-border/30"
                    >
                      <AccordionTrigger className="text-left hover:text-primary transition-colors py-4 md:py-6">
                        <div className="flex items-center space-x-4">
                          <span className="bg-gradient-vietnam text-white px-3 py-1 rounded-full text-sm font-medium">
                            {section.id}
                          </span>
                          <span className="vietnam-heading text-base md:text-lg">
                            {section.title}
                          </span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="accordion-content">
                          {/* Image if available */}
                          {section.image && (
                            <div className="mb-6">
                              <img
                                src={section.image}
                                alt={section.imageAlt || section.title}
                                className="w-full h-64 md:h-64 object-cover rounded-lg shadow-md"
                              />
                            </div>
                          )}
                          {section.content
                            .split("\n\n")
                            .map((paragraph, pIndex) => {
                              // Check if paragraph is a quote (contains quotes)
                              if (
                                paragraph.startsWith('"') &&
                                paragraph.endsWith('"')
                              ) {
                                return (
                                  <blockquote
                                    key={pIndex}
                                    className="vietnam-blockquote"
                                  >
                                    {paragraph}
                                  </blockquote>
                                );
                              }
                              // Check if paragraph is a section heading
                              else if (
                                paragraph.startsWith("**") &&
                                paragraph.includes(":**")
                              ) {
                                return (
                                  <h4
                                    key={pIndex}
                                    className="vietnam-heading text-lg text-primary mt-6 mb-3"
                                  >
                                    {paragraph
                                      .replace(/\*\*/g, "")
                                      .replace(":", "")}
                                  </h4>
                                );
                              }
                              // Check if paragraph contains bullet points (starts with -)
                              else if (paragraph.includes("- ")) {
                                const bulletPoints = paragraph
                                  .split("\n")
                                  .filter((line) =>
                                    line.trim().startsWith("- ")
                                  );
                                const nonBulletText = paragraph
                                  .split("\n")
                                  .filter(
                                    (line) => !line.trim().startsWith("- ")
                                  )
                                  .join("\n");

                                return (
                                  <div key={pIndex} className="mb-4">
                                    {nonBulletText && (
                                      <p className="scholarly-text mb-3">
                                        {nonBulletText
                                          .replace(
                                            /\*\*(.*?)\*\*/g,
                                            "<strong>$1</strong>"
                                          )
                                          .split("<strong>")
                                          .map((part, i) =>
                                            i % 2 === 0 ? (
                                              part
                                            ) : (
                                              <strong
                                                key={i}
                                                className="text-primary font-semibold"
                                              >
                                                {part.replace("</strong>", "")}
                                              </strong>
                                            )
                                          )}
                                      </p>
                                    )}
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                      {bulletPoints.map((bullet, bIndex) => (
                                        <li
                                          key={bIndex}
                                          className="scholarly-text"
                                        >
                                          {bullet
                                            .replace("- ", "")
                                            .replace(
                                              /\*\*(.*?)\*\*/g,
                                              "<strong>$1</strong>"
                                            )
                                            .split("<strong>")
                                            .map((part, i) =>
                                              i % 2 === 0 ? (
                                                part
                                              ) : (
                                                <strong
                                                  key={i}
                                                  className="text-primary font-semibold"
                                                >
                                                  {part.replace(
                                                    "</strong>",
                                                    ""
                                                  )}
                                                </strong>
                                              )
                                            )}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                );
                              }
                              // Regular paragraph with bold formatting
                              else {
                                return (
                                  <p
                                    key={pIndex}
                                    className="scholarly-text mb-4"
                                  >
                                    {paragraph
                                      .replace(
                                        /\*\*(.*?)\*\*/g,
                                        "<strong>$1</strong>"
                                      )
                                      .split("<strong>")
                                      .map((part, i) =>
                                        i % 2 === 0 ? (
                                          part
                                        ) : (
                                          <strong
                                            key={i}
                                            className="text-primary font-semibold"
                                          >
                                            {part.replace("</strong>", "")}
                                          </strong>
                                        )
                                      )}
                                  </p>
                                );
                              }
                            })}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </motion.div>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </motion.div>

        {/* Bottom Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-center mt-16"
        >
          <blockquote className="vietnam-blockquote max-w-3xl mx-auto text-xl">
            "Đảng vững mạnh – Nhân dân tin yêu. Mất lòng tin là mất tất cả."
          </blockquote>
          <footer className="mt-4 text-vietnam-red font-medium">
            — Chủ tịch Hồ Chí Minh
          </footer>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
