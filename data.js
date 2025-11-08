// Dữ liệu khóa học mẫu
const coursesData = [
    {
        id: 1,
        title: "Toán Học Vui Vẻ",
        description: "Học đếm số, cộng trừ cùng những trò chơi thú vị!",
        icon: "🔢",
        color: "#A8E6CF",
        lessons: [
            {
                id: 1,
                title: "Đếm Số Từ 1 Đến 10",
                description: "Cùng học cách đếm các con số nhé!",
                sections: [
                    {
                        type: "theory",
                        title: "Làm Quen Với Số",
                        icon: "📚",
                        content: `
                            <h4>Chào bạn nhỏ! 👋</h4>
                            <p>Hôm nay chúng ta sẽ học cách đếm từ 1 đến 10. Đây là những con số cơ bản mà bạn sẽ dùng mỗi ngày đấy!</p>
                            <div style="font-size: 2em; text-align: center; margin: 30px 0; line-height: 1.8;">
                                1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣<br>
                                6️⃣ 7️⃣ 8️⃣ 9️⃣ 🔟
                            </div>
                            <p><strong>Mẹo hay:</strong> Hãy đếm theo ngón tay của bạn nhé! Mỗi ngón tay là một con số.</p>
                        `
                    },
                    {
                        type: "exercise",
                        title: "Bài Tập Thực Hành",
                        icon: "✏️",
                        content: `
                            <div class="exercise-item">
                                <h4>Câu 1: Đếm những con vật này nhé! 🐱</h4>
                                <div style="font-size: 3em; margin: 20px 0;">
                                    🐱 🐱 🐱 🐱 🐱
                                </div>
                                <p><strong>Có bao nhiêu con mèo?</strong></p>
                                <div class="quiz-option">A. 3 con</div>
                                <div class="quiz-option">B. 5 con ✅</div>
                                <div class="quiz-option">C. 7 con</div>
                            </div>
                            <div class="exercise-item">
                                <h4>Câu 2: Đếm những quả táo này nhé! 🍎</h4>
                                <div style="font-size: 3em; margin: 20px 0;">
                                    🍎 🍎 🍎
                                </div>
                                <p><strong>Có bao nhiêu quả táo?</strong></p>
                                <div class="quiz-option">A. 2 quả</div>
                                <div class="quiz-option">B. 3 quả ✅</div>
                                <div class="quiz-option">C. 4 quả</div>
                            </div>
                        `
                    },
                    {
                        type: "theory",
                        title: "Đếm Ngược",
                        icon: "🔄",
                        content: `
                            <h4>Bây giờ chúng ta học đếm ngược nhé! 🚀</h4>
                            <p>Đếm ngược giống như khi bạn đếm trước khi tàu vũ trụ phóng lên trời!</p>
                            <div style="font-size: 2em; text-align: center; margin: 30px 0; line-height: 1.8;">
                                🔟 9️⃣ 8️⃣ 7️⃣ 6️⃣<br>
                                5️⃣ 4️⃣ 3️⃣ 2️⃣ 1️⃣<br>
                                <span style="font-size: 1.5em;">🚀 PHÓNG!</span>
                            </div>
                        `
                    },
                    {
                        type: "exercise",
                        title: "Thực Hành Đếm Ngược",
                        icon: "🎯",
                        content: `
                            <div class="exercise-item">
                                <h4>Câu 3: Số nào đứng trước số 5?</h4>
                                <div class="quiz-option">A. 6</div>
                                <div class="quiz-option">B. 4 ✅</div>
                                <div class="quiz-option">C. 3</div>
                            </div>
                            <div class="exercise-item">
                                <h4>Câu 4: Hãy điền số còn thiếu: 10, 9, __, 7, 6</h4>
                                <div class="quiz-option">A. 7</div>
                                <div class="quiz-option">B. 8 ✅</div>
                                <div class="quiz-option">C. 9</div>
                            </div>
                        `
                    },
                    {
                        type: "test",
                        title: "Kiểm Tra Tổng Kết",
                        icon: "🏆",
                        content: `
                            <h4>Cùng xem bạn đã hiểu bài chưa nhé! 💪</h4>
                            <div class="exercise-item">
                                <h4>Câu 1: Đếm tất cả các ngôi sao ⭐</h4>
                                <div style="font-size: 2.5em; margin: 20px 0;">
                                    ⭐⭐⭐⭐⭐⭐⭐
                                </div>
                                <div class="quiz-option">A. 6 ngôi sao</div>
                                <div class="quiz-option">B. 7 ngôi sao ✅</div>
                                <div class="quiz-option">C. 8 ngôi sao</div>
                            </div>
                            <div class="exercise-item">
                                <h4>Câu 2: Số nào lớn nhất?</h4>
                                <div class="quiz-option">A. 5</div>
                                <div class="quiz-option">B. 8</div>
                                <div class="quiz-option">C. 10 ✅</div>
                            </div>
                            <div class="exercise-item">
                                <h4>Câu 3: Hoàn thành dãy số: 1, 2, 3, __, 5</h4>
                                <div class="quiz-option">A. 3</div>
                                <div class="quiz-option">B. 4 ✅</div>
                                <div class="quiz-option">C. 6</div>
                            </div>
                            <div style="margin-top: 30px; padding: 20px; background: linear-gradient(135deg, #FFD93D, #FFA06B); border-radius: 15px; text-align: center;">
                                <h3>🎉 Chúc mừng bạn đã hoàn thành bài học! 🎉</h3>
                                <p style="font-size: 1.2em; margin-top: 10px;">Bạn thật giỏi! Tiếp tục phát huy nhé! 💪</p>
                            </div>
                        `
                    }
                ]
            },
            {
                id: 2,
                title: "Phép Cộng Đơn Giản",
                description: "Học cách cộng các số với nhau!",
                sections: [
                    {
                        type: "theory",
                        title: "Phép Cộng Là Gì?",
                        icon: "➕",
                        content: `
                            <h4>Chào bạn! Hôm nay ta học phép cộng nhé! ✨</h4>
                            <p>Phép cộng là khi ta gộp các số lại với nhau. Ví dụ:</p>
                            <div style="font-size: 2.5em; text-align: center; margin: 30px 0;">
                                🍎 + 🍎 = 🍎🍎<br>
                                <strong>1 + 1 = 2</strong>
                            </div>
                            <div style="font-size: 2.5em; text-align: center; margin: 30px 0;">
                                🐶🐶 + 🐶 = 🐶🐶🐶<br>
                                <strong>2 + 1 = 3</strong>
                            </div>
                        `
                    },
                    {
                        type: "exercise",
                        title: "Thực Hành Cộng",
                        icon: "✏️",
                        content: `
                            <div class="exercise-item">
                                <h4>Câu 1: 2 + 2 = ?</h4>
                                <div class="quiz-option">A. 3</div>
                                <div class="quiz-option">B. 4 ✅</div>
                                <div class="quiz-option">C. 5</div>
                            </div>
                            <div class="exercise-item">
                                <h4>Câu 2: 🎈🎈🎈 + 🎈🎈 = ?</h4>
                                <div class="quiz-option">A. 4 quả bóng</div>
                                <div class="quiz-option">B. 5 quả bóng ✅</div>
                                <div class="quiz-option">C. 6 quả bóng</div>
                            </div>
                        `
                    },
                    {
                        type: "test",
                        title: "Kiểm Tra Phép Cộng",
                        icon: "🏆",
                        content: `
                            <div class="exercise-item">
                                <h4>Câu 1: 3 + 2 = ?</h4>
                                <div class="quiz-option">A. 4</div>
                                <div class="quiz-option">B. 5 ✅</div>
                                <div class="quiz-option">C. 6</div>
                            </div>
                            <div class="exercise-item">
                                <h4>Câu 2: 1 + 4 = ?</h4>
                                <div class="quiz-option">A. 3</div>
                                <div class="quiz-option">B. 5 ✅</div>
                                <div class="quiz-option">C. 6</div>
                            </div>
                            <div style="margin-top: 30px; padding: 20px; background: linear-gradient(135deg, #A8E6CF, #FFD93D); border-radius: 15px; text-align: center;">
                                <h3>🌟 Xuất sắc! Bạn đã hiểu phép cộng rồi! 🌟</h3>
                            </div>
                        `
                    }
                ]
            }
        ]
    },
    {
        id: 2,
        title: "Tiếng Việt Vui Nhộn",
        description: "Học chữ cái, đọc và viết cùng những câu chuyện thú vị!",
        icon: "📖",
        color: "#FFD93D",
        lessons: [
            {
                id: 1,
                title: "Bảng Chữ Cái A-Z",
                description: "Làm quen với các chữ cái trong bảng chữ cái!",
                sections: [
                    {
                        type: "theory",
                        title: "Học Các Chữ Cái",
                        icon: "🔤",
                        content: `
                            <h4>Chúng ta cùng học bảng chữ cái nhé! 📚</h4>
                            <div style="font-size: 2em; text-align: center; margin: 30px 0; line-height: 2;">
                                <strong>A B C D E F G</strong><br>
                                <strong>H I J K L M N</strong><br>
                                <strong>O P Q R S T U</strong><br>
                                <strong>V W X Y Z</strong>
                            </div>
                            <p>Mỗi chữ cái đều có âm thanh riêng. Hãy đọc to lên nhé!</p>
                        `
                    },
                    {
                        type: "exercise",
                        title: "Nhận Biết Chữ Cái",
                        icon: "✏️",
                        content: `
                            <div class="exercise-item">
                                <h4>Câu 1: Chữ cái nào đứng đầu bảng chữ cái?</h4>
                                <div class="quiz-option">A. A ✅</div>
                                <div class="quiz-option">B. B</div>
                                <div class="quiz-option">C. C</div>
                            </div>
                            <div class="exercise-item">
                                <h4>Câu 2: Chữ cái nào đứng sau chữ M?</h4>
                                <div class="quiz-option">A. L</div>
                                <div class="quiz-option">B. N ✅</div>
                                <div class="quiz-option">C. O</div>
                            </div>
                        `
                    },
                    {
                        type: "theory",
                        title: "Ghép Vần",
                        icon: "🎵",
                        content: `
                            <h4>Học cách ghép các chữ cái thành tiếng! 🎶</h4>
                            <div style="font-size: 1.8em; margin: 30px 0;">
                                <p><strong>B + A = BA</strong> 👏</p>
                                <p><strong>M + A = MA</strong> 👏</p>
                                <p><strong>C + A = CA</strong> 👏</p>
                            </div>
                            <p>Khi ghép chữ cái với nhau, ta tạo thành tiếng. Ghép nhiều tiếng lại ta có từ!</p>
                        `
                    },
                    {
                        type: "exercise",
                        title: "Thực Hành Ghép Vần",
                        icon: "🎯",
                        content: `
                            <div class="exercise-item">
                                <h4>Câu 3: B + O = ?</h4>
                                <div class="quiz-option">A. BA</div>
                                <div class="quiz-option">B. BO ✅</div>
                                <div class="quiz-option">C. BU</div>
                            </div>
                        `
                    },
                    {
                        type: "test",
                        title: "Kiểm Tra Tổng Kết",
                        icon: "🏆",
                        content: `
                            <div class="exercise-item">
                                <h4>Câu 1: Có bao nhiêu chữ cái trong bảng chữ cái tiếng Việt?</h4>
                                <div class="quiz-option">A. 24</div>
                                <div class="quiz-option">B. 26</div>
                                <div class="quiz-option">C. 29 ✅</div>
                            </div>
                            <div class="exercise-item">
                                <h4>Câu 2: M + E = ?</h4>
                                <div class="quiz-option">A. MA</div>
                                <div class="quiz-option">B. ME ✅</div>
                                <div class="quiz-option">C. MI</div>
                            </div>
                            <div style="margin-top: 30px; padding: 20px; background: linear-gradient(135deg, #FFD93D, #A8E6CF); border-radius: 15px; text-align: center;">
                                <h3>🎊 Tuyệt vời! Bạn đã biết chữ rồi đấy! 🎊</h3>
                            </div>
                        `
                    }
                ]
            }
        ]
    },
    {
        id: 3,
        title: "Khoa Học Thú Vị",
        description: "Khám phá thế giới xung quanh với những thí nghiệm đơn giản!",
        icon: "🔬",
        color: "#B2EBF2",
        lessons: [
            {
                id: 1,
                title: "Các Giác Quan",
                description: "Tìm hiểu về 5 giác quan của cơ thể!",
                sections: [
                    {
                        type: "theory",
                        title: "5 Giác Quan Của Chúng Ta",
                        icon: "👁️",
                        content: `
                            <h4>Bạn có biết cơ thể có 5 giác quan không? 🤔</h4>
                            <div style="font-size: 1.5em; margin: 20px 0;">
                                <p>👁️ <strong>Mắt</strong> - để nhìn</p>
                                <p>👂 <strong>Tai</strong> - để nghe</p>
                                <p>👃 <strong>Mũi</strong> - để ngửi</p>
                                <p>👅 <strong>Lưỡi</strong> - để nếm</p>
                                <p>🖐️ <strong>Da</strong> - để chạm và cảm giác</p>
                            </div>
                            <p>Tất cả giác quan giúp chúng ta khám phá thế giới xung quanh!</p>
                        `
                    },
                    {
                        type: "exercise",
                        title: "Nhận Biết Giác Quan",
                        icon: "✏️",
                        content: `
                            <div class="exercise-item">
                                <h4>Câu 1: Giác quan nào giúp ta nhìn thấy cầu vồng? 🌈</h4>
                                <div class="quiz-option">A. Tai</div>
                                <div class="quiz-option">B. Mắt ✅</div>
                                <div class="quiz-option">C. Mũi</div>
                            </div>
                            <div class="exercise-item">
                                <h4>Câu 2: Giác quan nào giúp ta nghe nhạc? 🎵</h4>
                                <div class="quiz-option">A. Tai ✅</div>
                                <div class="quiz-option">B. Mắt</div>
                                <div class="quiz-option">C. Da</div>
                            </div>
                        `
                    },
                    {
                        type: "theory",
                        title: "Thí Nghiệm Vui",
                        icon: "🧪",
                        content: `
                            <h4>Thử nghiệm với giác quan nhé! 🎨</h4>
                            <p><strong>Thí nghiệm 1:</strong> Nhắm mắt lại và để người khác cho bạn ngửi thứ gì đó. Bạn có đoán được đó là gì không?</p>
                            <p><strong>Thí nghiệm 2:</strong> Nhắm mắt và chạm vào các vật khác nhau. Cái nào nhẵn? Cái nào thô?</p>
                            <p>Giác quan giúp ta nhận biết mọi thứ xung quanh!</p>
                        `
                    },
                    {
                        type: "exercise",
                        title: "Bài Tập Áp Dụng",
                        icon: "🎯",
                        content: `
                            <div class="exercise-item">
                                <h4>Câu 3: Giác quan nào giúp biết đồ ăn có ngon không?</h4>
                                <div class="quiz-option">A. Lưỡi ✅</div>
                                <div class="quiz-option">B. Tai</div>
                                <div class="quiz-option">C. Mắt</div>
                            </div>
                        `
                    },
                    {
                        type: "test",
                        title: "Kiểm Tra Tổng Kết",
                        icon: "🏆",
                        content: `
                            <div class="exercise-item">
                                <h4>Câu 1: Cơ thể có bao nhiêu giác quan chính?</h4>
                                <div class="quiz-option">A. 3</div>
                                <div class="quiz-option">B. 5 ✅</div>
                                <div class="quiz-option">C. 7</div>
                            </div>
                            <div class="exercise-item">
                                <h4>Câu 2: Giác quan nào giúp ta cảm nhận lạnh, nóng?</h4>
                                <div class="quiz-option">A. Mũi</div>
                                <div class="quiz-option">B. Tai</div>
                                <div class="quiz-option">C. Da ✅</div>
                            </div>
                            <div style="margin-top: 30px; padding: 20px; background: linear-gradient(135deg, #B2EBF2, #A8E6CF); border-radius: 15px; text-align: center;">
                                <h3>🔬 Tuyệt vời! Bạn đã là nhà khoa học nhí rồi! 🔬</h3>
                            </div>
                        `
                    }
                ]
            }
        ]
    },
    {
        id: 4,
        title: "Tiếng Anh Cơ Bản",
        description: "Học từ vựng và câu tiếng Anh đơn giản mỗi ngày!",
        icon: "🇬🇧",
        color: "#F48FB1",
        lessons: [
            {
                id: 1,
                title: "Chào Hỏi Bằng Tiếng Anh",
                description: "Học cách chào hỏi và giới thiệu bản thân!",
                sections: [
                    {
                        type: "theory",
                        title: "Các Cách Chào",
                        icon: "👋",
                        content: `
                            <h4>Học cách chào hỏi bằng tiếng Anh nhé! 😊</h4>
                            <div style="font-size: 1.8em; margin: 30px 0; line-height: 2;">
                                <p><strong>Hello!</strong> - Xin chào! 👋</p>
                                <p><strong>Hi!</strong> - Chào! ✋</p>
                                <p><strong>Good morning!</strong> - Chào buổi sáng! ☀️</p>
                                <p><strong>Good afternoon!</strong> - Chào buổi chiều! 🌤️</p>
                                <p><strong>Good night!</strong> - Chúc ngủ ngon! 🌙</p>
                            </div>
                        `
                    },
                    {
                        type: "exercise",
                        title: "Thực Hành Chào Hỏi",
                        icon: "✏️",
                        content: `
                            <div class="exercise-item">
                                <h4>Câu 1: Nói gì khi gặp bạn vào buổi sáng?</h4>
                                <div class="quiz-option">A. Good night!</div>
                                <div class="quiz-option">B. Good morning! ✅</div>
                                <div class="quiz-option">C. Goodbye!</div>
                            </div>
                            <div class="exercise-item">
                                <h4>Câu 2: "Xin chào" tiếng Anh là gì?</h4>
                                <div class="quiz-option">A. Bye</div>
                                <div class="quiz-option">B. Hello ✅</div>
                                <div class="quiz-option">C. Thank you</div>
                            </div>
                        `
                    },
                    {
                        type: "theory",
                        title: "Giới Thiệu Bản Thân",
                        icon: "😊",
                        content: `
                            <h4>Học cách giới thiệu tên của mình! 🌟</h4>
                            <div style="font-size: 1.6em; margin: 30px 0;">
                                <p><strong>My name is...</strong> - Tên tôi là...</p>
                                <p><strong>I am...</strong> - Tôi là...</p>
                                <p><strong>Nice to meet you!</strong> - Rất vui được gặp bạn!</p>
                            </div>
                            <p><em>Ví dụ: "Hello! My name is Lười. Nice to meet you!" 🦥</em></p>
                        `
                    },
                    {
                        type: "exercise",
                        title: "Luyện Tập Giới Thiệu",
                        icon: "🎯",
                        content: `
                            <div class="exercise-item">
                                <h4>Câu 3: "Tên tôi là Nam" tiếng Anh là?</h4>
                                <div class="quiz-option">A. My name is Nam ✅</div>
                                <div class="quiz-option">B. I like Nam</div>
                                <div class="quiz-option">C. Hello Nam</div>
                            </div>
                        `
                    },
                    {
                        type: "test",
                        title: "Kiểm Tra Tổng Kết",
                        icon: "🏆",
                        content: `
                            <div class="exercise-item">
                                <h4>Câu 1: Chọn câu chào đúng vào buổi tối trước khi đi ngủ?</h4>
                                <div class="quiz-option">A. Good morning!</div>
                                <div class="quiz-option">B. Good afternoon!</div>
                                <div class="quiz-option">C. Good night! ✅</div>
                            </div>
                            <div class="exercise-item">
                                <h4>Câu 2: "Rất vui được gặp bạn" là câu nào?</h4>
                                <div class="quiz-option">A. Goodbye!</div>
                                <div class="quiz-option">B. Nice to meet you! ✅</div>
                                <div class="quiz-option">C. Thank you!</div>
                            </div>
                            <div style="margin-top: 30px; padding: 20px; background: linear-gradient(135deg, #F48FB1, #FFD93D); border-radius: 15px; text-align: center;">
                                <h3>🎉 Great job! Bạn đã biết chào hỏi tiếng Anh rồi! 🎉</h3>
                            </div>
                        `
                    }
                ]
            }
        ]
    }
];
