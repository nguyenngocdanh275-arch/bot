const TelegramBot = require('node-telegram-bot-api');
const cron = require('node-cron');

// --- CẤU HÌNH THÔNG TIN ---
const token = '8770964995:AAEt7a2XdpBVUs4FI9hIfLOUBeqFHVfW1EQ';
const chatId = '-2696783571';
const photoUrl = 'https://quantricoincex.top/DMS.jpg';

const bot = new TelegramBot(token, {polling: false});

// Hàm tạo khoảng nghỉ để tin nhắn đi theo đúng thứ tự
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// --- NỘI DUNG TIN NHẮN ---
const text_tin_1 = `[THÔNG BÁO QUAN TRỌNG] V/v: Ngừng hỗ trợ code Coincex và Chuyển đổi sang hệ thống Bingcex

Chào mọi người,

Như một số bạn đã phản hồi trong thời gian qua về việc không lấy được code Coincex trên web. Lý do chính thức là phía sàn Coincex đã ngừng cấp quỹ code mới cho hệ thống.

Để không làm gián đoạn quyền lợi của anh em trong nhóm, team đã đàm phán thành công với đối tác mới và chính thức chuyển đổi hệ thống sang sàn Bingcex kể từ hôm nay.`;

const text_tin_2_caption = `📌 CẬP NHẬT CHÍNH SÁCH MỚI (BINGCEX):

Ở đợt chuyển đổi này, hệ thống đã nạp sẵn 5.000 mã code mới. Phần thưởng sẽ được thanh toán trực tiếp bằng USDT, với giá trị hỗ trợ bám sát theo cấp bậc tài khoản của bạn:

• Mức 1 (Nạp 100K) -> Nhận hỗ trợ: 1 - 3$
• Mức 2 (Nạp 500K) -> Nhận hỗ trợ: 3 - 5$
• Mức 3 (Nạp 1 Triệu) -> Nhận hỗ trợ: 10 - 20$
• Mức 4 (Nạp 3 Triệu) -> Nhận hỗ trợ: 20 - 30$
• Mức 5 (Nạp 5 Triệu) -> Nhận hỗ trợ: 30 - 70$

(Quyền lợi này được kích hoạt vĩnh viễn dựa trên mức giao dịch nạp lần đầu tiên của bạn).

⚠️ QUY ĐỊNH HỆ THỐNG:
Nhằm kiểm soát lượng code và tránh tình trạng spam trục lợi, hệ thống sẽ giới hạn phát ra tối đa 100 code/ngày cho mỗi cấp độ.

📝 HƯỚNG DẪN CẬP NHẬT TÀI KHOẢN:
Mọi người vui lòng chuyển đổi sang sàn mới theo 3 bước sau:

1️⃣ Đăng ký tài khoản Bingcex qua link của nhóm:
👉 [https://bingcex.com/register?code=BZ28245063]

2️⃣ Thực hiện giao dịch nạp lần đầu để hệ thống ghi nhận cấp bậc tài khoản.

3️⃣ Truy cập https://quantricoincex.top -> Nhập UID Bingcex để nhận code mỗi ngày.`;

const text_tin_3 = `Cảm ơn mọi người đã thông cảm cho sự thay đổi này. Nếu trong quá trình chuyển đổi UID gặp lỗi hoặc cần hỗ trợ, mọi người cứ nhắn trực tiếp để mình xử lý nhé!`;

// --- LỊCH TRÌNH CHẠY (00:00 CHỦ NHẬT HÀNG TUẦN) ---
cron.schedule('0 0 * * 0', async () => {
    try {
        console.log("--- Bắt đầu gửi thông báo tự động Bingcex ---");

        // Gửi tin 1
        await bot.sendMessage(chatId, text_tin_1);
        console.log("Đã gửi tin 1.");
        await sleep(4000); // Nghỉ 4 giây

        // Gửi tin 2 (Ảnh + Caption)
        await bot.sendPhoto(chatId, photoUrl, { caption: text_tin_2_caption });
        console.log("Đã gửi tin 2 (Ảnh).");
        await sleep(4000); // Nghỉ 4 giây

        // Gửi tin 3
        await bot.sendMessage(chatId, text_tin_3);
        console.log("Đã gửi tin 3. Hoàn tất!");

    } catch (error) {
        console.error("Lỗi khi gửi bot:", error.message);
    }
}, {
    scheduled: true,
    timezone: "Asia/Ho_Chi_Minh" // Chạy theo giờ Việt Nam
});

console.log("Bot Bingcex đã sẵn sàng. Đang canh đúng 00:00 Chủ Nhật để nổ tin nhắn...");