const questions = [
  {
    question: "Chủ nghĩa xã hội khoa học được nghiên cứu theo nghĩa nào?",
    options: ["Nghĩa rộng", "Nghĩa hẹp", "Nghĩa chung nhất", "Tất cả các đáp án đều sai"],
    answer: 1
  },
  {
    question: "Chủ nghĩa xã hội khoa học ra đời dựa trên những điều kiện nào? ",
    options: ["Điều kiện kinh tế - xã hội", "Điều kiện văn hóa - con người", "Tiền đề khoa học tự nhiên và tư tưởng lý luận ", "Điều kiện kinh tế - xã hội; Tiền đề khoa học tự nhiên và tư tưởng lý luận "],
    answer: 3
  },
  {
    question: "Những phong trào chính trị - xã hội nào đánh dấu cho sự ra đời của chủ nghĩa xã hội khoa học?",
    options: ["Phong trào Hiến chương Anh (1836-1848)", "Phong trào công nhân dệt thành phố Xilêdi (Đức) 1844", "Phong trào công nhân dệt thành phố Lion (Pháp) (1831-1834)", "Tất cả các đáp án đều đúng"],
    answer: 3
  },
  {
    question: "Tiền đề khoa học tự nhiên có tính cách mạng cho sự ra đời của chủ nghĩa xã hội khoa học là:",
    options: [
    "Học thuyết tiến hóa ",
    "Định luật bảo toàn và chuyển hóa năng lượng",
    "Học thuyết tế bào ",
    "Học thuyết tiến hóa; Định luật bảo toàn và chuyển hóa năng lượng; Học thuyết tế bào "
    ],
    answer: 2
  },
  {
    question: "Tiền đề tư tưởng lý luận cho sự ra đời của chủ nghĩa xã hội khoa học là: ",
    options: [
      "Triết học cổ điển Đức",
      "Kinh tế chính trị học cổ điển Anh",
      "Chủ nghĩa xã hội không tưởng phê phán",
      "Triết học cổ điển Đức, Kinh tế chính trị học cổ điển Anh, Chủ nghĩa xã hội không tưởng phê phán"
    ],
    answer: 3
  },
  {
    question: "Tác phẩm Tuyên ngôn của Đảng Cộng sản do C.Mác và Ph.Ăngghen soạn thảo và công bố trước toàn thế giới vào năm nào? ",
    options: [
    "Năm 1847 ",
    "Năm 1848",
    "Năm 1849 ",
    "Năm 1850"
    ],
    answer: 1
  },
  {
      question: "C.Mác và Ph.Ăngghen phát triển chủ nghĩa xã hội khoa học qua các thời kỳ nào?",
      options: [
      "Thời kỳ từ 1848 đến năm 1852 ",
      "Thời kỳ từ năm 1848 đến Công xã Pari (1871)",
      "Thời kỳ sau Công xã Pari đến năm 1895 ",
      "Thời kỳ từ năm 1848 đến Công xã Pari (1871); Thời kỳ sau Công xã Pari đến năm 1895 "
      ],
      answer: 3
  },
  {
      question: "Từ khi ra đời (1848) đến nay, chủ nghĩa xã hội khoa học phát triển qua bao nhiêu giai đoạn chủ yếu?",
      options: [
      "2 giai đoạn",
      "3 giai đoạn ",
      "4 giai đoạn",
      "5 giai đoạn"
      ],
      answer: 1
  },
  {
        question: "V.I.Lênin vận dụng và phát triển chủ nghĩa xã hội khoa học trong điều kiện mới ở thời kỳ nào?",
        options: [
        "Thời kỳ trước cách mạng Tháng Mười Nga",
        "Thời kỳ từ sau Cách mạng Tháng 10 Nga (1917) đến năm 1924",
        "Thời kỳ từ sau Cách mạng Tháng 10 Nga (1917) đến năm 1921",
        "Thời kỳ trước cách mạng Tháng Mười Nga; Thời kỳ từ sau cách mạng Tháng Mười Nga  (1917) đến năm 1924"
        ],
        answer: 3
    },
  {
        question: "Theo V.I.Lê nin, tác phẩm nào của C.Mác là tác phẩm: trình bày chủ yếu và cơ bản chủ nghĩa xã hội khoa học? ",
        options: [
        "Phê phán Cương lĩnh Gôta",
        "Tuyên ngôn của Đảng Cộng sản",
        "Bộ Tư bản",
        "Hệ Tư tưởng Đức"
        ],
        answer: 2
    },
  {
        question: "Ba phát kiến vĩ đại của C.Mác và Ph.Ăngghen là: ",
        options: [
        "Chủ nghĩa duy vật biện chứng; Học thuyết về giá trị thặng dư; Học thuyết về sứ mệnh lịch sử toàn thế giới của giai cấp công nhân",
        "Chủ nghĩa duy vật lịch sử; Học thuyết về giá trị thặng dư; Học thuyết về sứ mệnh lịch sử toàn thế giới của giai cấp công nhân",
        "Học thuyết về giá trị thặng dư; Học thuyết về sứ mệnh lịch sử toàn thế giới của giai cấp công nhân; Thời kỳ quá độ lên chủ nghĩa xã hội",
        "Chủ nghĩa duy vật lịch sử; Học thuyết về giá trị thặng dư; Quan điểm của chủ nghĩa Mác về mối quan hệ giữa dân tộc và giai cấp"
        ],
        answer: 1
    },
  {
        question: "Tác phẩm kinh điển nào của C.Mác và Ăngghen đánh dấu sự ra đời của chủ nghĩa xã hội khoa học?",
        options: [
        "Tuyên ngôn của Đảng Cộng sản",
        "Bộ Tư bản",
        "Đấu tranh giai cấp ở Pháp",
        "Phê phán Cương lĩnh Gôta"
        ],
        answer: 0
    },
  {
        question: "Biểu hiện vai trò của C.Mác và Ph.Ăngghen trong sự ra đời của chủ nghĩa xã hội khoa học là gì?",
        options: [
        "Sự chuyển biến lập trường triết học và lập trường chính trị",
        "Ba phát kiến vĩ đại của C.Mác và Ph.Ăng ghen",
        "Tuyên ngôn của Đảng Cộng sản đánh dấu sự ra đời của chủ nghĩa xã hội khoa học",
        "Tất cả các đáp án đều đúng"
        ],
        answer: 3
    },
    {
            question: "Phong trào cộng sản và công nhân quốc tế coi tác phẩm Tuyên ngôn của Đảng Cộng sản là:",
            options: [
                "Cương lĩnh chính trị",
                "Tuyên ngôn chính trị",
                "Cương lĩnh đấu tranh",
                "Tuyên ngôn đấu tranh"
            ],
            answer: 0
        },
        {
            question: "Phạm trù nào được coi là cơ bản nhất, là xuất phát điểm của chủ nghĩa xã hội khoa học?",
            options: [
                "Giai cấp công nhân",
                "Sứ mệnh lịch sử của giai cấp công nhân",
                "Chuyên chính vô sản",
                "Xã hội chủ nghĩa"
            ],
            answer: 1
        },
        {
            question: "Theo V.I.Lê nin, chuyên chính vô sản là gì?",
            options: [
                "Là một hình thức chính quyền mới",
                "Là một hình thức dân chủ mới",
                "Là một hình thức quyền lực mới",
                "Là một hình thức nhà nước mới"
            ],
            answer: 3
        },
        {
            question: "Những hạn chế cơ bản của các nhà tư tưởng xã hội chủ nghĩa trước Mác là gì?",
            options: [
                "Chưa thấy được bản chất bóc lột và quá trình phát sinh phát triển và diệt vong tất yếu của chủ nghĩa tư bản",
                "Không dùng bạo lực cách mạng để xoá bỏ chế độ tư bản chủ nghĩa",
                "Không phát hiện được lực lượng xã hội tiên phong có thể thực hiện cuộc chuyển biến cách mạng từ chủ nghĩa tư bản lên chủ nghĩa xã hội và cộng sản chủ nghĩa.",
                "Tất cả các đáp đều đúng"
            ],
            answer: 3
        },
        {
            question: "Công lao của V.I.Lênin là gì?",
            options: [
                "Xây dựng chủ nghĩa xã hội hiện thực, được đánh dấu bằng sự ra đời của Nhà nước xã hội chủ nghĩa đầu tiên trên thế giới - Nhà nước Xô Viết năm 1917",
                "Xây dựng chủ nghĩa xã hội trong thực tế, được đánh dấu bằng sự ra đời của Nhà nước vô sản đầu tiên trên thế giới - Nhà nước Xô Viết năm 1917",
                "Xây dựng chủ nghĩa xã hội trong thực tiễn, được đánh dấu bằng sự ra đời của Nhà nước chuyên chính vô sản đầu tiên trên thế giới - Nhà nước Xô Viết năm 1917",
                "Xây dựng chủ nghĩa xã hội trong thực tại, được đánh dấu bằng sự ra đời của Nhà nước dân chủ xã hội chủ nghĩa đầu tiên trên thế giới - Nhà nước Xô Viết năm 1917"
            ],
            answer: 0
        },
        {
            question: "Hãy chọn đáp án đúng làm rõ quan điểm của V.I.Lênin về thời kỳ quá độ lên chủ nghĩa xã hội ở nước Nga sau cách mạng Tháng Mười:",
            options: [
                "Cần có những khoảng quá độ nhỏ trong thời kỳ quá độ nói chung lên chủ nghĩa xã hội",
                "Cần có những giai đoạn quá độ nhỏ trong thời kỳ quá độ nói chung lên chủ nghĩa xã hội",
                "Cần có những thời kỳ quá độ nhỏ trong thời kỳ quá độ nói chung lên chủ nghĩa xã hội",
                "Cần có những bước quá độ nhỏ trong thời kỳ quá độ nói chung lên chủ nghĩa xã hội"
            ],
            answer: 3
        },
        {
            question: "Đối tượng nghiên cứu của chủ nghĩa xã hội khoa học là:",
            options: [
                "Những quy luật, tính quy luật chính trị - xã hội của quá trình phát sinh, hình thành và phát triển của hình thái kinh tế - xã hội cộng sản chủ nghĩa mà giai đoạn thấp là chủ nghĩa xã hội",
                "Những nguyên tắc cơ bản, những con đường và hình thức, phương pháp đấu tranh cách mạng của giai cấp công nhân và nhân dân lao động",
                "Nhằm hiện thực hóa sự chuyển biến từ chủ nghĩa tư bản lên chủ nghĩa xã hội và chủ nghĩa cộng sản",
                "Tất cả các đáp án đều đúng"
            ],
            answer: 3
        },
        {
                question: "Phương pháp nghiên cứu có tính đặc thù của chủ nghĩa xã hội là:",
                options: [
                    "Phương pháp kết hợp lịch sử và logic",
                    "Phương pháp khảo sát và phân tích về mặt chính trị - xã hội dựa trên các điều kiện kinh tế - xã hội cụ thể",
                    "Phương pháp so sánh",
                    "Các phương pháp có tính liên ngành"
                ],
                answer: 1
            },
            {
                question: "Việc nghiên cứu chủ nghĩa xã hội khoa học có ý nghĩa gì?",
                options: [
                    "Ý nghĩa về mặt lý luận",
                    "Ý nghĩa về mặt thực tiễn",
                    "Ý nghĩa về mặt khoa học",
                    "Ý nghĩa về mặt lý luận; Ý nghĩa về mặt thực tiễn"
                ],
                answer: 3
            },
            {
                question: "Các nhà kinh điển của chủ nghĩa Mác - Lênin coi chủ nghĩa xã hội khoa học là gì của giai cấp công nhân hiện đại?",
                options: [
                    "Vũ khí lý luận",
                    "Công cụ lý luận",
                    "Cơ sở lý luận",
                    "Nền tảng lý luận"
                ],
                answer: 0
            },
            {
                question: "Hãy chọn đáp án đúng về ý nghĩa của chủ nghĩa xã hội khoa học:",
                options: [
                    "Chủ nghĩa xã hội khoa học góp phần quan trọng trong việc giáo dục niềm tin cách mạng cho nhân dân vào mục tiêu, lý tưởng xã hội chủ nghĩa và con đường đi lên chủ nghĩa xã hội",
                    "Chủ nghĩa xã hội khoa học góp phần quan trọng trong việc giáo dục niềm tin lý tưởng cho nhân dân vào mục tiêu, lý tưởng xã hội chủ nghĩa và con đường đi lên chủ nghĩa xã hội",
                    "Chủ nghĩa xã hội khoa học góp phần quan trọng trong việc giáo dục niềm tin khoa học cho nhân dân vào mục tiêu, lý tưởng xã hội chủ nghĩa và con đường đi lên chủ nghĩa xã hội",
                    "Chủ nghĩa xã hội khoa học góp phần quan trọng trong việc giáo dục niềm tin tất thắng cho nhân dân vào mục tiêu, lý tưởng xã hội chủ nghĩa và con đường đi lên chủ nghĩa xã hội"
                ],
                answer: 2
            },
            {
                question: "Hãy điền vào chỗ trống: Phát kiến vĩ đại thứ nhất C.Mác và Ph.Ăng ghen: “là sự khẳng định về mặt triết học sự .............. của chủ nghĩa tư bản và sự ............. của chủ nghĩa xã hội đều tất yếu như nhau”.",
                options: [
                    "sụp đổ.....thắng lợi",
                    "tan vỡ.....chiến thắng",
                    "sụp đổ.....thành công",
                    "thất bại.....chiến thắng"
                ],
                answer: 0
            },
            {
                question: "Chọn từ thích hợp điền vào chỗ trống để hoàn thành câu sau: “Tuyên ngôn của Đảng Cộng sản là tác phẩm....................của chủ nghĩa xã hội khoa học”.",
                options: [
                    "kinh điển quan trọng",
                    "kinh điển cơ bản",
                    "kinh điển tiêu biểu",
                    "kinh điển chủ yếu"
                ],
                answer: 3
            },
            {
                question: "Chọn từ thích hợp điền vào chỗ trống để hoàn thành câu sau: “Những người cộng sản phải tiến hành ..................... nhưng phải có chiến lược, sách lược khôn khéo và kiên quyết”.",
                options: [
                    "cách mạng liên tục",
                    "cách mạng liên tiếp",
                    "cách mạng không ngừng",
                    "cách mạng không dừng"
                ],
                answer: 2
            },
            {
                question: "Chọn từ thích hợp điền vào chỗ trống để hoàn thành câu sau làm rõ quan điểm của V.I.Lênin về chế độ dân chủ: “Chỉ có …………….., không có dân chủ thuần túy hay dân chủ nói chung”.",
                options: [
                    "dân chủ tư sản hoặc dân chủ xã hội chủ nghĩa",
                    "dân chủ tư bản hoặc dân chủ vô sản",
                    "dân chủ tư sản hoặc dân chủ vô sản",
                    "dân chủ tư sản hoặc dân chủ cộng sản"
                ],
                answer: 2
            },
        {
                question: "Chọn từ thích hợp điền vào trống để làm rõ quan điểm của Ph.Ăngghen về nhiệm vụ của chủ nghĩa xã hội khoa học: “Thực hiện sự nghiệp giải phóng thế giới ấy - đó là sứ mệnh lịch sử của .................”.",
                options: [
                    "giai cấp vô sản hiện đại",
                    "giai cấp công nhân",
                    "giai cấp công nhân hiện đại",
                    "giai cấp vô sản"
                ],
                answer: 0
        },
        {
                question: "Chọn từ thích hợp điền vào chỗ trống để hoàn thành câu sau: “Độc lập dân tộc gắn liền với chủ nghĩa xã hội là............của cách mạng Việt Nam, trong điều kiện thời đại ngày nay”.",
                options: [
                    "quy luật khách quan",
                    "quy luật",
                    "tất yếu lịch sử",
                    "tất yếu"
                ],
                answer: 1
        },
        {
                question: "C.Mác và Ph.Ăngghen đã sử dụng những thuật ngữ khác nhau để chỉ giai cấp công nhân là:",
                options: [
                    "Giai cấp vô sản",
                    "Giai cấp vô sản hiện đại",
                    "Giai cấp công nhân hiện đại",
                    "Tất cả các đáp án đều đúng"
                ],
                answer: 3
            },
            {
                question: "Theo các nhà kinh điển của chủ nghĩa Mác - Lênin, giai cấp công nhân đại diện cho:",
                options: [
                    "Lực lượng sản xuất tiên tiến, phương thức sản xuất hiện đại",
                    "Công cụ sản xuất tiên tiến, phương thức sản xuất hiện đại",
                    "Tư liệu sản xuất tiên tiến, phương thức sản xuất hiện đại",
                    "Quan hệ sản xuất tiên tiến, phương thức sản xuất hiện đại"
                ],
                answer: 0
            },
            {
                question: "Giai cấp công nhân được các nhà kinh điển của chủ nghĩa Mác - Lênin xác định trên các phương diện cơ bản:",
                options: [
                    "Kinh tế - xã hội",
                    "Chính trị - xã hội",
                    "Kinh tế - xã hội; Chính trị - xã hội",
                    "Kinh tế - chính trị - xã hội"
                ],
                answer: 2
            },
            {
                question: "Giai cấp công nhân được các nhà kinh điển của chủ nghĩa Mác - Lênin xác định trên mấy phương diện cơ bản?",
                options: [
                    "2 phương diện",
                    "3 phương diện",
                    "4 phương diện",
                    "5 phương diện"
                ],
                answer: 0
            },
            {
                question: "Công nhân nước nào được C.Mác và Ph.Ăngghen coi là đứa con đầu lòng của nền công nghiệp hiện đại?",
                options: [
                    "Công nhân Anh",
                    "Công nhân Pháp",
                    "Công nhân Đức",
                    "Công nhân Nga"
                ],
                answer: 0
            },
            {
                question: "Theo các nhà kinh điển của chủ nghĩa Mác - Lênin, giai cấp công nhân có mấy đặc điểm chủ yếu?",
                options: [
                    "3 đặc điểm",
                    "4 đặc điểm",
                    "5 đặc điểm",
                    "6 đặc điểm"
                ],
                answer: 0
            },
            {
                question: "Câu nói: “Thực hiện sự nghiệp giải phóng thế giới ấy - đó là sứ mệnh lịch sử của giai cấp vô sản hiện đại” là của ai?",
                options: [
                    "Các Mác",
                    "Ph. Ăngghen",
                    "Lênin",
                    "Hồ Chí Minh"
                ],
                answer: 1
            },
            {
                question: "Sứ mệnh lịch sử của giai cấp công nhân được thực hiện trên mấy nội dung?",
                options: [
                    "2 nội dung",
                    "3 nội dung",
                    "4 nội dung",
                    "5 nội dung"
                ],
                answer: 1
            },
            {
                question: "Giải quyết mâu thuẫn cơ bản về kinh tế và chính trị trong lòng phương thức sản xuất tư bản chủ nghĩa chính là sứ mệnh lịch sử của giai cấp:",
                options: [
                    "Nông dân",
                    "Công nhân",
                    "Tư sản",
                    "Tiểu tư sản"
                ],
                answer: 1
            },
            {
                question: "Mục tiêu cao nhất của việc giai cấp công nhân giành lấy quyền lực thống trị xã hội là:",
                options: [
                    "Giải phóng con người",
                    "Giải phóng xã hội",
                    "Mang lại quyền lợi cho giai cấp công nhân",
                    "Mang lại quyền lợi cho giai cấp công nhân và giai cấp nông dân"
                ],
                answer: 0
            },
            {
                question: "Điều kiện quy định sứ mệnh lịch sử của giai cấp công nhân gồm:",
                options: [
                    "Điều kiện khách quan",
                    "Điều kiện chủ quan",
                    "Điều kiện khách quan; Điều kiện chủ quan",
                    "Tất cả các đáp án đều sai"
                ],
                answer: 2
            },
            {
                question: "Điều kiện khách quan quy định sứ mệnh lịch sử của giai cấp công nhân gồm:",
                options: [
                    "Địa vị kinh tế",
                    "Địa vị kinh tế và chính trị - xã hội",
                    "Địa vị chính trị",
                    "Địa vị xã hội"
                ],
                answer: 1
            },
            {
                question: "Theo các nhà kinh điển của chủ nghĩa Mác - Lênin, đảng nào là nhân tố chủ quan quan trọng nhất để giai cấp công nhân thực hiện thắng lợi sứ mệnh lịch sử của mình?",
                options: [
                    "Đảng vô sản",
                    "Đảng Cộng sản",
                    "Đảng Dân chủ",
                    "Đảng Xã hội"
                ],
                answer: 1
            },
            {
                question: "Để thực hiện thắng lợi mục tiêu đưa nước ta trở thành một nước công nghiệp theo hướng hiện đại, xây dựng giai cấp công nhân Việt Nam trong thời kỳ mới cần thực hiện mấy giải pháp chủ yếu?",
                options: [
                    "2 giải pháp",
                    "3 giải pháp",
                    "4 giải pháp",
                    "5 giải pháp"
                ],
                answer: 3
            },
            {
                question: "Định nghĩa đúng nhất về giai cấp công nhân là gì?",
                options: [
                    "Là giai cấp bị áp bức bóc lột nặng nề nhất",
                    "Là giai cấp đông đảo trong dân cư và có khả năng cách mạng to lớn",
                    "Là giai cấp lao động trong nền sản xuất công nghiệp có trình độ kỹ thuật và công nghệ hiện đại",
                    "Là giai cấp ra đời gắn liền với nền sản xuất nông nghiệp của xã hội"
                ],
                answer: 2
            },
            {
                question: "Giai cấp công nhân Việt Nam ra đời:",
                options: [
                    "Cùng với sự ra đời của tư sản dân tộc",
                    "Trước sự ra đời của tư sản dân tộc",
                    "Sau sự ra đời của tư sản dân tộc",
                    "Sau cách mạng tháng Tám năm 1945"
                ],
                answer: 1
            },
            {
                question: "Đảng Cộng sản ra đời là kết quả của sự kết hợp giữa:",
                options: [
                    "Chủ nghĩa Mác - Lênin với phong trào công nhân",
                    "Chủ nghĩa Mác - Lênin với phong trào yêu nước",
                    "Phong trào công nhân với phong trào yêu nước",
                    "Chủ nghĩa Mác - Lênin với phong trào công nhân và phong trào yêu nước"
                ],
                answer: 0
            },
            {
                question: "Giai cấp công nhân Việt Nam ra đời và phát triển gắn liền với:",
                options: [
                    "Triều đình phong kiến nhà Nguyễn",
                    "Chính sách khai thác thuộc địa của thực dân Pháp ở Việt Nam",
                    "Chính sách khai thác thuộc địa của đế quốc Mỹ",
                    "Tất cả các đáp án đều sai"
                ],
                answer: 1
            },
            {
                question: "Giai cấp công nhân xét trên phương diện kinh tế - xã hội, họ là những người:",
                options: [
                    "Là những người lao động trực tiếp hay gián tiếp vận hành những công cụ sản xuất có tính chất công nghiệp ngày càng hiện đại, có trình độ xã hội hóa ngày càng cao",
                    "Là giai cấp của những người lao động không có tư liệu sản xuất chủ yếu của xã hội",
                    "Họ buộc phải bán sức lao động cho nhà tư bản và bị chủ tư bản bóc lột giá trị thặng dư",
                    "Tất cả các đáp án đều đúng"
                ],
                answer: 0
            },
            {
                question: "Giai cấp công nhân xét trên phương diện chính trị - xã hội, họ là những người:",
                options: [
                    "Tạo ra năng suất lao động cao, quá trình lao động mang tính chất xã hội hóa",
                    "Là đại biểu cho lực lượng sản xuất tiên tiến, cho phương thức sản xuất tiên tiến",
                    "Là một giai cấp cách mạng và có tinh thần cách mạng triệt để",
                    "Là giai cấp của những người lao động không có sở hữu tư liệu sản xuất chủ yếu của xã hội. Họ phải bán sức lao động cho nhà tư bản và bị chủ tư bản bóc lột và chiếm đoạt giá trị thặng dư"
                ],
                answer: 3
            },
            {
                question: "Mâu thuẫn cơ bản của phương thức sản xuất tư bản chủ nghĩa là gì?",
                options: [
                    "Mâu thuẫn giữa lực lượng sản xuất xã hội hóa ngày càng rộng lớn với quan hệ sản xuất chủ nghĩa tư bản dựa trên chế độ tư hữu tư bản chủ nghĩa về tư liệu sản xuất",
                    "Mâu thuẫn giữa lực lượng sản xuất xã hội hóa ngày càng rộng lớn với quan hệ sản xuất tư bản chủ nghĩa dựa trên chế độ tư hữu tư bản chủ nghĩa về tư liệu sản xuất",
                    "Mâu thuẫn giữa lực lượng sản xuất xã hội hóa ngày càng rộng lớn với quan hệ sản xuất tư bản chủ nghĩa dựa trên chế độ tư hữu tư bản chủ tư nhân về tư liệu sản xuất",
                    "Mâu thuẫn giữa lực lượng sản xuất phát triển ngày càng rộng lớn với quan hệ sản xuất tư bản chủ nghĩa dựa trên chế độ tư hữu tư bản chủ tư nhân về tư liệu sản xuất"
                ],
                answer: 1
            },
            {
                question: "Ở các nước xã hội chủ nghĩa, giai cấp công nhân là những người:",
                options: [
                    "Không có tư liệu sản xuất chủ yếu",
                    "Đã cùng nhân dân lao động làm chủ những tư liệu sản xuất chủ yếu và cùng nhau hợp tác lao động vì lợi ích chung của toàn xã hội trong đó có lợi ích chính đáng của bản thân họ",
                    "Phải đi bán sức lao động cho giai cấp tư sản",
                    "Không có tư liệu sản xuất chủ yếu và buộc phải đi bán sức lao động cho giai cấp tư sản"
                ],
                answer: 1
            },
            {
                question: "Nội dung sứ mệnh lịch sử của giai cấp công nhân là:",
                options: [
                    "Lãnh đạo và tổ chức nhân dân lao động xóa bỏ chế độ tư bản chủ nghĩa",
                    "Xoá bỏ mọi chế độ áp bức, bóc lột và xây dựng xã hội mới - xã hội tư bản chủ nghĩa",
                    "Xây dựng xã hội xã hội chủ nghĩa, không có người bóc lột người trên cơ sở công hữu về tư liệu sản xuất chủ yếu",
                    "Lãnh đạo và tổ chức nhân dân lao động xóa bỏ các chế độ người bóc lột người, xóa bỏ chủ nghĩa tư bản, giải phóng giai cấp công nhân, nhân dân lao động khỏi mọi sự áp bức, bóc lột, nghèo nàn, lạc hậu, xây dựng xã hội cộng sản chủ nghĩa văn minh"
                ],
                answer: 3
            },
            {
                question: "Nội dung sứ mệnh lịch sử của giai cấp công nhân là:",
                options: [
                    "Lãnh đạo và tổ chức nhân dân lao động xóa bỏ chế độ xã hội chủ nghĩa",
                    "Xây dựng xã hội mới - xã hội tư bản chủ nghĩa",
                    "Lãnh đạo và tổ chức nhân dân lao động xóa bỏ chế độ xã hội chủ nghĩa, xây dựng xã hội mới - xã hội tư bản chủ nghĩa",
                    "Tất cả các đáp án đều sai"
                ],
                answer: 3
            },
            {
                question: "Sứ mệnh lịch sử của giai cấp công nhân được thể hiện trên các nội dung nào?",
                options: [
                    "Nội dung kinh tế",
                    "Nội dung chính trị - xã hội",
                    "Nội dung văn hóa, tư tưởng",
                    "Tất cả các đáp án đều đúng"
                ],
                answer: 3
            },
            {
                question: "Thực hiện sứ mệnh lịch sử của giai cấp công nhân là sự nghiệp cách mạng của:",
                options: [
                    "Bản thân giai cấp công nhân cùng với đông đảo quần chúng",
                    "Bản thân giai cấp công nhân",
                    "Đông đảo quần chúng",
                    "Giai cấp tư sản"
                ],
                answer: 0
            },
            {
                question: "Giai cấp công nhân ở trình độ trưởng thành trong cuộc đấu tranh giai cấp chống chủ nghĩa tư bản là:",
                options: [
                    "Tự phát",
                    "Tự giác",
                    "Đấu tranh chính trị, có Đảng Cộng sản lãnh đạo",
                    "Tất cả các đáp án đều sai"
                ],
                answer: 2
            },
            {
                question: "Những điều kiện thuộc về nhân tố chủ quan để giai cấp công nhân hoàn thành sứ mệnh lịch sử của mình là:",
                options: [
                    "Sự phát triển của bản thân giai cấp công nhân về số lượng và chất lượng",
                    "Có Đảng Cộng sản lãnh đạo",
                    "Có sự liên minh giai cấp giữa giai cấp công nhân với giai cấp nông dân và các tầng lớp lao động khác",
                    "Tất cả các đáp án đều đúng"
                ],
                answer: 3
            },
            {
                question: "Đảng Cộng sản Việt Nam ra đời là sự kết hợp của:",
                options: [
                    "Phong trào công nhân",
                    "Chủ nghĩa Mác – Lênin",
                    "Phong trào yêu nước",
                    "Phong trào công nhân; Chủ nghĩa Mác - Lênin; Phong trào yêu nước"
                ],
                answer: 3
            },
            {
                question: "Những điểm tương đồng của giai cấp công nhân hiện nay với giai cấp công nhân thế kỉ 19 là:",
                options: [
                    "Là lực lượng sản xuất hàng đầu của xã hội hiện đại",
                    "Ở các nước tư bản chủ nghĩa hiện nay, công nhân vẫn bị giai cấp tư sản và chủ nghĩa tư bản bóc lột giá trị thặng dư",
                    "Phong trào cộng sản và công nhân ở nhiều nước vẫn luôn là lực lượng sản xuất đi đầu trong các cuộc đấu tranh vì hòa bình, hợp tác và phát triển, vì dân sinh, dân chủ, tiến bộ xã hội và công bằng xã hội",
                    "Tất cả các đáp án đều đúng"
                ],
                answer: 3
            },
            {
              question: "Theo chủ nghĩa Mác – Lênin, giai cấp công nhân là gì?",
              options: [
                "Giai cấp lao động trực tiếp hay gián tiếp vận hành các công cụ sản xuất có tính chất công nghiệp ngày càng hiện đại, xã hội hoá cao",
                "Giai cấp lao động sản xuất ra của cải vật chất cho xã hội",
                "Giai cấp đại diện cho tiến bộ xã hội",
                "Giai cấp nghèo khổ nhất trong xã hội"
              ],
              answer: 0
            },
            {
              question: "Theo quan điểm của chủ nghĩa Mác – Lênin, giai cấp công nhân ra đời từ:",
              options: [
                "Sự tan rã của giai cấp tư sản",
                "Sự tan rã của các giai cấp phong kiến",
                "Sự phát triển của nền đại công nghiệp tư bản chủ nghĩa",
                "Sự ra đời của quan hệ sản xuất mới trong xã hội xã hội chủ nghĩa"
              ],
              answer: 2
            },
            {
              question: "Đặc điểm nổi bật nhất của giai cấp công nhân trong thời kỳ hiện nay là gì?",
              options: [
                "Đại diện cho lực lượng sản xuất tiên tiến, có tri thức và kỷ luật lao động cao",
                "Là lực lượng đông đảo nhất trong xã hội",
                "Không sở hữu tư liệu sản xuất chủ yếu",
                "Là giai cấp có tinh thần đoàn kết cách mạng"
              ],
              answer: 0
            },
            {
              question: "Nội dung nào sau đây thể hiện sứ mệnh lịch sử của giai cấp công nhân?",
              options: [
                "Xoá bỏ chế độ tư bản chủ nghĩa, xây dựng xã hội mới - xã hội xã hội chủ nghĩa và cộng sản chủ nghĩa",
                "Đấu tranh chống lại giai cấp địa chủ phong kiến",
                "Đấu tranh giành quyền lợi kinh tế cho bản thân",
                "Giúp giai cấp tư sản phát triển lực lượng sản xuất"
              ],
              answer: 0
            },
            {
              question: "Theo Mác, sứ mệnh lịch sử của giai cấp công nhân chỉ có thể thực hiện được khi:",
              options: [
                "Giai cấp công nhân đông đảo nhất",
                "Giai cấp công nhân có hệ tư tưởng riêng – chủ nghĩa Mác – Lênin",
                "Giai cấp công nhân liên minh với nông dân",
                "Nhà nước ủng hộ phong trào công nhân"
              ],
              answer: 1
            },
            {
              question: "Điều kiện khách quan quy định sứ mệnh lịch sử của giai cấp công nhân là:",
              options: [
                "Địa vị kinh tế - xã hội của giai cấp công nhân trong nền sản xuất hiện đại",
                "Trình độ học vấn cao của giai cấp công nhân",
                "Số lượng công nhân đông đảo",
                "Tinh thần đoàn kết của giai cấp công nhân"
              ],
              answer: 0
            },
            {
              question: "Theo chủ nghĩa Mác – Lênin, về mặt chính trị - xã hội, giai cấp công nhân là:",
              options: [
                "Giai cấp có tinh thần quốc tế vô sản cao nhất",
                "Giai cấp tiên phong, lãnh đạo cách mạng xã hội chủ nghĩa",
                "Giai cấp đại diện cho sản xuất nhỏ",
                "Giai cấp nghèo khổ nhất trong xã hội"
              ],
              answer: 1
            },
            {
              question: "Lực lượng có khả năng lãnh đạo cách mạng xã hội chủ nghĩa là:",
              options: [
                "Giai cấp công nhân",
                "Giai cấp nông dân",
                "Giai cấp tư sản",
                "Trí thức"
              ],
              answer: 0
            },
            {
              question: "Liên minh công – nông – trí là:",
              options: [
                "Điều kiện kinh tế - xã hội của chủ nghĩa xã hội",
                "Cơ sở chính trị của chế độ xã hội chủ nghĩa",
                "Cơ sở xã hội của nhà nước xã hội chủ nghĩa",
                "Liên minh tạm thời trong giai đoạn đầu cách mạng"
              ],
              answer: 2
            },
            {
              question: "Giai cấp công nhân thực hiện sứ mệnh lịch sử thông qua:",
              options: [
                "Đấu tranh giai cấp, cách mạng xã hội chủ nghĩa và xây dựng nhà nước kiểu mới",
                "Đấu tranh nghị trường",
                "Đấu tranh kinh tế với giới chủ",
                "Tuyên truyền chủ nghĩa xã hội"
              ],
              answer: 0
            },
            {
              question: "Theo Lênin, nội dung cốt lõi của chuyên chính vô sản là:",
              options: [
                "Đấu tranh giai cấp trong điều kiện mới",
                "Chuyên chính của giai cấp công nhân đối với giai cấp tư sản",
                "Nâng cao dân chủ cho nhân dân lao động",
                "Trấn áp phản cách mạng"
              ],
              answer: 1
            },
            {
              question: "Mục tiêu cuối cùng của sứ mệnh lịch sử giai cấp công nhân là:",
              options: [
                "Xoá bỏ mọi chế độ người bóc lột người, xây dựng xã hội cộng sản chủ nghĩa",
                "Giành chính quyền về tay công nhân",
                "Tăng năng suất lao động",
                "Cải thiện đời sống công nhân"
              ],
              answer: 0
            },
            {
              question: "Cơ sở lý luận của sứ mệnh lịch sử giai cấp công nhân là:",
              options: [
                "Chủ nghĩa Mác – Lênin",
                "Tư tưởng Hồ Chí Minh",
                "Kinh nghiệm cách mạng vô sản thế giới",
                "Các phong trào công nhân quốc tế"
              ],
              answer: 0
            },
            {
              question: "Theo chủ nghĩa Mác – Lênin, điều kiện để giai cấp công nhân hoàn thành sứ mệnh lịch sử là:",
              options: [
                "Có chính đảng tiên phong lãnh đạo – Đảng Cộng sản",
                "Có số lượng đông đảo",
                "Có tinh thần đoàn kết cao",
                "Có trình độ văn hoá cao"
              ],
              answer: 0
            },
            {
              question: "Đặc điểm cơ bản của giai cấp công nhân Việt Nam hiện nay là:",
              options: [
                "Ra đời sớm, trưởng thành trong đấu tranh cách mạng, gắn bó với dân tộc",
                "Chiếm tỷ lệ cao nhất trong dân số",
                "Có tri thức và trình độ kỹ thuật cao nhất",
                "Không có mâu thuẫn với giai cấp tư sản"
              ],
              answer: 0
            },
            {
              question: "Trong điều kiện hiện nay, giai cấp công nhân Việt Nam cần:",
              options: [
                "Nâng cao trình độ chính trị, chuyên môn, tay nghề và ý thức tổ chức kỷ luật",
                "Tăng năng suất lao động",
                "Mở rộng quy mô sản xuất",
                "Tập trung vào lợi ích cá nhân"
              ],
              answer: 0
            },
            {
              question: "Liên minh công – nông – trí ở Việt Nam hiện nay là:",
              options: [
                "Cơ sở xã hội của Nhà nước Cộng hòa Xã hội Chủ nghĩa Việt Nam",
                "Hình thức đoàn kết quốc tế của giai cấp công nhân",
                "Liên minh chính trị tạm thời",
                "Tổ chức nghề nghiệp của người lao động"
              ],
              answer: 0
            },
            {
              question: "Theo Mác, giai cấp công nhân là sản phẩm của:",
              options: [
                "Nền đại công nghiệp tư bản chủ nghĩa",
                "Cuộc cách mạng công nghiệp lần thứ nhất",
                "Sự phát triển của kinh tế tri thức",
                "Sự phát triển của chủ nghĩa xã hội"
              ],
              answer: 0
            },
            {
              question: "Nội dung nào KHÔNG thuộc sứ mệnh lịch sử của giai cấp công nhân?",
              options: [
                "Xoá bỏ chế độ người bóc lột người",
                "Xây dựng xã hội mới – xã hội cộng sản chủ nghĩa",
                "Làm giàu cho giai cấp công nhân",
                "Thực hiện cách mạng xã hội chủ nghĩa"
              ],
              answer: 2
            },
            {
              question: "Theo Lênin, chỉ có giai cấp nào sau đây mới có thể lãnh đạo cách mạng xã hội chủ nghĩa?",
              options: [
                "Giai cấp công nhân",
                "Giai cấp nông dân",
                "Giai cấp tư sản dân tộc",
                "Tầng lớp trí thức"
              ],
              answer: 0
            },
            {
              question: "Ở Việt Nam, giai cấp công nhân có vai trò:",
              options: [
                "Là giai cấp lãnh đạo cách mạng thông qua đội tiên phong là Đảng Cộng sản Việt Nam",
                "Là lực lượng sản xuất chủ yếu",
                "Là lực lượng đông đảo nhất",
                "Là tầng lớp trí thức tiên tiến"
              ],
              answer: 0
            },
            {
              question: "Theo Mác – Lênin, đặc trưng của giai cấp công nhân là:",
              options: [
                "Không sở hữu tư liệu sản xuất chủ yếu",
                "Sở hữu tư liệu sản xuất tập thể",
                "Làm việc tự do, có quyền tư hữu",
                "Là tầng lớp trung gian trong xã hội"
              ],
              answer: 0
            },
            {
              question: "Sự khác biệt giữa giai cấp công nhân và các giai cấp khác là:",
              options: [
                "Có tính tổ chức, kỷ luật, tri thức và tinh thần quốc tế cao",
                "Có quyền sở hữu tư liệu sản xuất",
                "Không tham gia đấu tranh chính trị",
                "Là giai cấp nhỏ lẻ, phân tán"
              ],
              answer: 0
            },
            {
              question: "Ở Việt Nam hiện nay, xây dựng giai cấp công nhân vững mạnh là:",
              options: [
                "Nhiệm vụ chiến lược, lâu dài của cách mạng Việt Nam",
                "Nhiệm vụ của riêng các doanh nghiệp",
                "Trách nhiệm của giai cấp công nhân",
                "Mục tiêu trước mắt của Đảng"
              ],
              answer: 0
            },
            {
              question: "Theo Lênin, giai cấp công nhân là lực lượng duy nhất có khả năng:",
              options: [
                "Lãnh đạo cách mạng xã hội chủ nghĩa đến thắng lợi cuối cùng",
                "Tổ chức sản xuất hiệu quả nhất",
                "Thực hiện dân chủ tư sản",
                "Làm chủ khoa học kỹ thuật"
              ],
              answer: 0
            },
            {
              question: "Ở Việt Nam, Đảng Cộng sản Việt Nam ra đời là:",
              options: [
                "Sự kết hợp chủ nghĩa Mác – Lênin với phong trào công nhân và phong trào yêu nước",
                "Sự ra đời của giai cấp công nhân",
                "Kết quả của cuộc khởi nghĩa Xô viết Nghệ Tĩnh",
                "Kết quả của cuộc cách mạng Tháng Mười Nga"
              ],
              answer: 0
            },
            {
              question: "Mối quan hệ giữa giai cấp công nhân và Đảng Cộng sản là:",
              options: [
                "Đảng Cộng sản là đội tiên phong chính trị của giai cấp công nhân",
                "Đảng là tổ chức nghề nghiệp của công nhân",
                "Công nhân là cơ sở kinh tế của Đảng",
                "Đảng là tổ chức xã hội của giai cấp công nhân"
              ],
              answer: 0
            },
            {
              question: "Giai cấp công nhân Việt Nam hiện nay có đặc điểm nổi bật là:",
              options: [
                "Ra đời trước giai cấp tư sản dân tộc",
                "Chiếm đa số trong dân cư",
                "Không có mâu thuẫn với nông dân",
                "Chưa có kinh nghiệm đấu tranh cách mạng"
              ],
              answer: 0
            },
            {
              question: "Theo tư tưởng Hồ Chí Minh, giai cấp công nhân Việt Nam có sứ mệnh:",
              options: [
                "Lãnh đạo cách mạng thông qua đội tiên phong là Đảng Cộng sản Việt Nam",
                "Trực tiếp xây dựng chủ nghĩa xã hội bằng tay nghề cao",
                "Đấu tranh chống phong kiến",
                "Đấu tranh vì quyền lợi giai cấp"
              ],
              answer: 0
            },
            {
              question: "Chủ nghĩa xã hội được tiếp cận từ mấy góc độ?",
              options: [
                "3 góc độ",
                "4 góc độ",
                "5 góc độ",
                "6 góc độ"
              ],
              answer: 1
            },
            {
              question: "Chủ nghĩa xã hội ra đời từ những điều kiện nào?",
              options: [
                "Điều kiện kinh tế",
                "Điều kiện chính trị - xã hội",
                "Điều kiện văn hóa - xã hội",
                "Điều kiện kinh tế; Điều kiện chính trị - xã hội"
              ],
              answer: 3
            },
            {
              question: "Hai tiền đề vật chất quan trọng nhất của cuộc cách mạng xã hội chủ nghĩa là gì?",
              options: [
                "Sự phát triển của phương thức sản xuất và sự lớn mạnh của của giai cấp công nhân",
                "Sự phát triển của công cụ sản xuất và sự phát triển của giai cấp công nhân",
                "Sự phát triển của quan hệ sản xuất và sự trưởng thành của giai cấp công nhân",
                "Sự phát triển của lực lượng sản xuất và sự trưởng thành của giai cấp công nhân"
              ],
              answer: 3
            },
            {
              question: "Theo các nhà sáng lập chủ nghĩa xã hội khoa học, chủ nghĩa xã hội có mấy đặc trưng bản chất?",
              options: [
                "4 đặc trưng",
                "5 đặc trưng",
                "6 đặc trưng",
                "7 đặc trưng"
              ],
              answer: 2
            },
            {
              question: "Theo quan điểm của chủ nghĩa Mác - Lênin, có mấy hình thức quá độ lên chủ nghĩa xã hội?",
              options: [
                "1 hình thức",
                "2 hình thức",
                "3 hình thức",
                "4 hình thức"
              ],
              answer: 1
            },
            {
              question: "Quan điểm: “Giữa xã hội tư bản chủ nghĩa và xã hội cộng sản chủ nghĩa là một thời kì cải biến cách mạng... không thể là cái gì khác hơn là nền chuyên chính cách mạng của giai cấp vô sản” là của ai?",
              options: [
                "C.Mác",
                "Ph.Ăng ghen",
                "C.Mác và Ph.Ăng ghen",
                "V.I.Lênin"
              ],
              answer: 0
            },
            {
              question: "Đặc điểm của thời kỳ quá độ lên chủ nghĩa xã hội được thể hiện trên mấy lĩnh vực cơ bản?",
              options: [
                "2 lĩnh vực",
                "3 lĩnh vực",
                "4 lĩnh vực",
                "5 lĩnh vực"
              ],
              answer: 2
            },
            {
              question: "Ai là người đưa ra tư tưởng độc lập dân tộc gắn liền với chủ nghĩa xã hội?",
              options: [
                "V.I. Lênin",
                "Hồ Chí Minh",
                "Đặng Tiểu Bình",
                "Phạm Văn Đồng"
              ],
              answer: 1
            },
            {
              question: "Câu nói: “Tôi coi sự phát triển của những hình thái kinh tế xã hội là một quá trình lịch sử tự nhiên” là của ai?",
              options: [
                "C.Mác",
                "Ph.Ăng ghen",
                "C.Mác và Ph.Ăng ghen",
                "V.I.Lênin"
              ],
              answer: 0
            },
            {
              question: "Thời kỳ quá độ lên chủ nghĩa xã hội ở trên phạm vi cả nước ta bắt đầu từ khi nào?",
              options: [
                "Năm 1945",
                "Năm 1954",
                "Năm 1975",
                "Năm 1986"
              ],
              answer: 2
            },
            {
              question: "Chủ nghĩa xã hội có nhà nước kiểu mới mang bản chất giai cấp nào?",
              options: [
                "Nông dân",
                "Công nhân",
                "Tư sản",
                "Địa chủ phong kiến"
              ],
              answer: 1
            },
            {
              question: "Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên chủ nghĩa xã hội được Đảng ta nêu ra ở Đại hội nào?",
              options: [
                "Đại hội V",
                "Đại hội VI",
                "Đại hội VII",
                "Đại hội VIII"
              ],
              answer: 2
            },
            {
              question: "Chủ nghĩa xã hội là chế độ xã hội do ai làm chủ?",
              options: [
                "Giai cấp công nhân",
                "Giai cấp nông dân",
                "Tầng lớp trí thức",
                "Nhân dân lao động"
              ],
              answer: 3
            },
            {
              question: "Theo học thuyết hình thái kinh tế - xã hội của chủ nghĩa Mác - Lênin, lịch sử xã hội loài người đã trải qua mấy kiểu hình thái kinh tế - xã hội?",
              options: [
                "3 hình thái",
                "4 hình thái",
                "5 hình thái",
                "6 hình thái"
              ],
              answer: 2
            },
            {
              question: "“Thời kì phát triển mới - đẩy mạnh công nghiệp hoá, hiện đại hoá đất nước” được Đảng ta nêu ra ở Đại hội nào?",
              options: [
                "Đại hội VI",
                "Đại hội VII",
                "Đại hội VIII",
                "Đại hội IX"
              ],
              answer: 2
            },
            {
              question: "Đặc điểm quá độ lên chủ nghĩa xã hội ở Việt Nam là bỏ qua chế độ tư bản chủ nghĩa có bao nhiêu nội dung cơ bản?",
              options: [
                "3 nội dung",
                "4 nội dung",
                "5 nội dung",
                "6 nội dung"
              ],
              answer: 1
            },
            {
              question: "Theo quan điểm của Đảng ta trong công cuộc đổi mới hiện nay, xã hội xã hội chủ nghĩa mà nhân dân ta đang xây dựng có mấy đặc trưng bản chất?",
              options: [
                "5 đặc trưng",
                "6 đặc trưng",
                "7 đặc trưng",
                "8 đặc trưng"
              ],
              answer: 3
            },
            {
              question: "Phương hướng xây dựng chủ nghĩa xã hội ở Việt Nam hiện nay có mấy nội dung cơ bản?",
              options: [
                "5 nội dung",
                "6 nội dung",
                "7 nội dung",
                "8 nội dung"
              ],
              answer: 3
            },
            {
              question: "Theo quan điểm của chủ nghĩa Mác - Lênin, điều kiện quyết định nhất cho sự xuất hiện hình thái kinh tế - xã hội cộng sản chủ nghĩa là:",
              options: [
                "Sự phát triển mạnh của lực lượng sản xuất dưới chủ nghĩa tư bản",
                "Mâu thuẫn giữa giai cấp công nhân với giai cấp tư sản trở nên gay gắt",
                "Xây dựng được Đảng Cộng sản",
                "Dưới sự lãnh đạo của Đảng Cộng sản, giai cấp công nhân lật đổ được giai cấp thống trị, giành được chính quyền"
              ],
              answer: 0
            },
            {
              question: "Chủ nghĩa xã hội khoa học được hiểu là:",
              options: [
                "Chủ nghĩa xã hội khoa học là chủ nghĩa Mác - Lênin, luận giải từ các giác độ triết học, kinh tế học chính trị và chính trị - xã hội về sự chuyển biến tất yếu của xã hội loài người từ chủ nghĩa tư bản lên chủ nghĩa xã hội và chủ nghĩa cộng sản",
                "Chủ nghĩa xã hội khoa học là một trong ba bộ phận hợp thành chủ nghĩa Mác - Lênin",
                "Chủ nghĩa xã hội khoa học là chủ nghĩa Mác - Lênin, luận giải từ các giác độ triết học, kinh tế học chính trị và chính trị - xã hội",
                "Chủ nghĩa xã hội khoa học là chủ nghĩa Mác - Lênin, luận giải từ các giác độ triết học, kinh tế học chính trị và chính trị - xã hội về sự chuyển biến tất yếu của xã hội loài người từ chủ nghĩa tư bản lên chủ nghĩa xã hội và chủ nghĩa cộng sản; Chủ nghĩa xã hội khoa học là một trong ba bộ phận hợp thành chủ nghĩa Mác - Lênin"
              ],
              answer: 3
            },
            {
              question: "Theo quan điểm của chủ nghĩa Mác - Lênin, cách mạng vô sản là cuộc cách mạng của:",
              options: [
                "Giai cấp nông dân và nhân dân lao động",
                "Giai cấp công nhân và những người lao động",
                "Giai cấp công nhân và nhân dân lao động",
                "Tầng lớp trí thức và nhân dân lao động"
              ],
              answer: 2
            },
            {
              question: "V.I.Lênin nêu khả năng xuất hiện hình thái kinh tế - xã hội cộng sản chủ nghĩa ở những loại nước nào?",
              options: [
                "Các nước tư bản chủ nghĩa phát triển",
                "Các nước tư bản chủ nghĩa phát triển ở trình độ trung bình và thấp",
                "Các nước thuộc địa giành được chính quyền do giai cấp công nhân lãnh đạo",
                "Tất cả các đáp án đều đúng"
              ],
              answer: 3
            },
            {
              question: "Những nội dung cơ bản về chủ nghĩa xã hội trong môn chủ nghĩa xã hội khoa học gồm:",
              options: [
                "Chủ nghĩa xã hội giai đoạn đầu của hình thái kinh tế - xã hội cộng sản chủ nghĩa",
                "Điều kiện ra đời chủ nghĩa xã hội",
                "Những đặc trưng bản chất của chủ nghĩa xã hội",
                "Tất cả các đáp án đều đúng"
              ],
              answer: 3
            },
            {
              question: "Theo quan điểm của chủ nghĩa Mác - Lênin, tiền đề kinh tế - xã hội dẫn tới sự sụp đổ không tránh khỏi của chủ nghĩa tư bản là:",
              options: [
                "Sự lớn mạnh của lực lượng sản xuất và sự trưởng thành của giai cấp công nhân",
                "Sự phát triển về lực lượng sản xuất và sự trưởng thành của giai cấp công nhân",
                "Sự phát triển về lực lượng sản xuất và sự phát triển của giai cấp công nhân",
                "Sự lớn mạnh của lực lượng sản xuất và sự lớn mạnh của giai cấp công nhân"
              ],
              answer: 1
            },
            {
              question: "Theo quan điểm của chủ nghĩa Mác - Lênin, một trong những đặc trưng cơ bản của chủ nghĩa xã hội là:",
              options: [
                "Chủ nghĩa xã hội giải phóng dân tộc, giải phóng giai cấp, giải phóng xã hội, giải phóng con người, tạo điều kiện để con người phát triển toàn diện",
                "Chủ nghĩa xã hội giải phóng xã hội, giải phóng con người, giải phóng dân tộc, giải phóng giai cấp, tạo điều kiện để con người phát triển toàn diện",
                "Chủ nghĩa xã hội giải phóng giai cấp, giải phóng dân tộc, giải phóng xã hội, giải phóng con người, tạo điều kiện để con người phát triển toàn diện",
                "Chủ nghĩa xã hội giải phóng con người, giải phóng dân tộc, giải phóng giai cấp, giải phóng xã hội, tạo điều kiện để con người phát triển toàn diện"
              ],
              answer: 2
            },
            {
              question: "Theo V.I.Lênin, mục đích cao nhất, cuối cùng của những cải tạo xã hội chủ nghĩa là gì?",
              options: [
                "Thực hiện nguyên tắc: làm theo năng lực, hưởng theo lao động",
                "Thực hiện nguyên tắc: làm theo khả năng, hưởng theo lao động",
                "Thực hiện nguyên tắc: làm theo khả năng, hưởng theo nhu cầu",
                "Thực hiện nguyên tắc: làm theo năng lực, hưởng theo nhu cầu"
              ],
              answer: 3
            },
            {
              question: "Theo quan điểm của V.I.Lênin, mục đích cao cả của chủ nghĩa xã hội cần đạt đến là gì?",
              options: [
                "Xóa bỏ sự phân chia xã hội thành giai cấp, biến tất cả các thành viên trong xã hội thành người lao động, tiêu diệt cơ sở của mọi tình trạng bóc lột người",
                "Xóa bỏ sự phân chia xã hội thành tầng lớp, biến tất cả các thành viên trong xã hội thành người lao động, tiêu diệt nền tảng của mọi tình trạng bóc lột người",
                "Xóa bỏ sự phân chia xã hội thành giai cấp, biến tất cả mọi người trong xã hội thành người lao động, tiêu diệt cơ sở của mọi tình trạng bóc lột người",
                "Xóa bỏ sự phân chia xã hội thành giai cấp, biến tất cả các giai cấp, tầng lớp trong xã hội thành người lao động, tiêu diệt cơ sở của mọi tình trạng bóc lột người"
              ],
              answer: 0
            },
            {
              question: "Thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam thuộc loại quá độ nào sau đây?",
              options: [
                "Quá độ trực tiếp",
                "Quá độ gián tiếp",
                "Quá độ đặc biệt",
                "Tất cả các đáp án đều sai"
              ],
              answer: 1
            },
            {
              question: "Hình thái kinh tế - xã hội cộng sản chủ nghĩa bắt đầu và kết thúc khi nào?",
              options: [
                "Từ khi Đảng Cộng sản ra đời và xây dựng xong chủ nghĩa xã hội",
                "Bắt đầu từ thời kỳ quá độ cho đến khi xây dựng xong giai đoạn cao của xã hội cộng sản",
                "Bắt đầu từ giai đoạn cao của xã hội cộng sản và kết thúc ở giai đoạn cao của xã hội cộng sản",
                "Tất cả các đáp án đều sai"
              ],
              answer: 1
            },
            {
              question: "Theo quan điểm của chủ nghĩa Mác - Lênin, nguyên tắc phân phối nào là chủ đạo trong thời kỳ quá độ lên chủ nghĩa xã hội?",
              options: [
                "Phân phối theo mức độ góp vốn",
                "Phân phối theo nhu cầu",
                "Phân phối theo lao động",
                "Phân phối theo quyền sở hữu tư liệu sản xuất"
              ],
              answer: 2
            },
            {
              question: "Quá độ lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa là bỏ qua yếu tố nào của chủ nghĩa tư bản?",
              options: [
                "Bỏ qua nhà nước của giai cấp tư sản",
                "Bỏ qua cơ sở kinh tế của chủ nghĩa tư bản",
                "Bỏ qua việc xác lập vị trí thống trị của quan hệ sản xuất và kiến trúc thượng tầng tư tưởng tư bản chủ nghĩa",
                "Bỏ qua chế độ áp bức bóc lột của giai cấp tư sản"
              ],
              answer: 2
            },
            {
              question: "Sự thay đổi căn bản, toàn diện và triệt để một hình thái kinh tế - xã hội này bằng một hình thái kinh tế - xã hội khác là:",
              options: [
                "Cách mạng xã hội",
                "Đột biến xã hội",
                "Cải cách xã hội",
                "Tiến bộ xã hội"
              ],
              answer: 0
            },
            {
              question: "Theo Hồ Chí Minh, về bước đi trong thời kỳ quá độ, chúng ta phải:",
              options: [
                "Trải qua nhiều bước",
                "Làm thật mau và rầm rộ",
                "Tiến nhanh lên Chủ nghĩa xã hội",
                "Tất cả các đáp án đều sai"
              ],
              answer: 0
            },
            {
              question: "Theo Hồ Chí Minh, đặc điểm lớn nhất của thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam là:",
              options: [
                "Bị chiến tranh tàn phá nặng nề",
                "Từ một nước nông nghiệp lạc hậu tiến thẳng lên chủ nghĩa xã hội, không phải kinh qua giai đoạn phát triển tư bản chủ nghĩa",
                "Từ một nước nông nghiệp độc canh lúa tiến lên chủ nghĩa xã hội",
                "Từ một nước công nghiệp phát triển tiến thẳng lên chủ nghĩa xã hội"
              ],
              answer: 1
            },
            {
              question: "Hồ Chí Minh lý giải: Việt Nam “tiến thẳng lên chủ nghĩa xã hội từ một nước nông nghiệp lạc hậu, không phải kinh qua giai đoạn phát triển tư bản chủ nghĩa” có nghĩa là:",
              options: [
                "Bỏ qua lực lượng sản xuất của tư bản chủ nghĩa",
                "Bỏ qua tư liệu sản xuất của tư bản chủ nghĩa",
                "Bỏ qua quan hệ sản xuất của tư bản chủ nghĩa",
                "Bỏ qua phương thức sản xuất tư bản chủ nghĩa"
              ],
              answer: 2
            },
            {
              question: "Hãy chọn đáp án đúng theo quan điểm của Đảng ta về quá độ bỏ qua:",
              options: [
                "Quá độ lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa, tức là bỏ qua việc xác lập vị trí thống trị của giai cấp tư sản và chủ nghĩa tư bản",
                "Quá độ lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa, tức là bỏ qua việc xác lập vị trí thống trị của quan hệ sản xuất và kiến trúc thượng tầng tư bản chủ nghĩa",
                "Quá độ lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa, tức là bỏ qua việc xác lập vị trí thống trị của quan hệ sản xuất tư bản chủ nghĩa và giai cấp tư sản",
                "Quá độ lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa, tức là bỏ qua việc xác lập vị trí thống trị của quan hệ sản xuất và nhà nước tư sản"
              ],
              answer: 1
            },
            {
              question: "Trong Văn kiện Đại hội IX, Đảng ta xác định phải tiếp thu và kế thừa những gì của chủ nghĩa tư bản trong thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam?",
              options: [
                "Tiếp thu, kế thừa những thành tựu mà nhân loại đã đạt được dưới chế độ tư bản chủ nghĩa, đặc biệt về khoa học và công nghệ, để phát triển nhanh lực lượng sản xuất, xây dựng nền kinh tế hiện đại.",
                "Tiếp thu, kế thừa mô hình quản lý kinh tế - xã hội và thành tựu khoa học công nghệ.",
                "Tiếp thu, kế thừa những giá trị kinh tế, chính trị, văn hoá - xã hội và pháp luật trong chủ nghĩa tư bản.",
                "Tất cả các đáp án đều sai"
              ],
              answer: 0
            },
            {
              question: "Nội dung của đặc điểm cơ bản thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam là:",
              options: [
                "Xuất phát từ xã hội thuộc địa nửa phong kiến, lực lượng sản xuất rất thấp, trải qua chiến tranh kéo dài để lại hậu quả nặng nề, các thế lực thù địch thường xuyên tìm cách phá hoại chế độ và nền độc lập của nhân dân ta",
                "Cuộc cách mạng khoa học và công nghệ hiện đại đang diễn ra mạnh mẽ, nền sản xuất vật chất và đời sống xã hội đang trong quá trình quốc tế hóa sâu sắc",
                "Thời đại ngày nay vẫn là thời đại quá độ từ chủ nghĩa tư bản lên chủ nghĩa xã hội",
                "Tất cả các đáp án đều đúng"
              ],
              answer: 3
            },
            {
              question: "Trong thời kỳ quá độ lên chủ nghĩa xã hội ở nước ta hiện nay, thành phần kinh tế nào ngày càng trở thành nền tảng của nền kinh tế quốc dân?",
              options: [
                "Kinh tế nhà nước và kinh tế cá thể",
                "Kinh tế nhà nước và kinh tế tập thể",
                "Kinh tế nhà nước và kinh tế tư bản tư nhân",
                "Kinh tế nhà nước và kinh tế có vốn đầu tư trực tiếp nước ngoài"
              ],
              answer: 1
            },
            {
              question: "Thực chất của thời kỳ quá độ lên chủ nghĩa xã hội của Việt Nam là:",
              options: [
                "Thời kỳ cải tạo cách mạng từ xã hội tiền tư bản chủ nghĩa và tư bản chủ nghĩa sang xã hội xã hội chủ nghĩa",
                "Thời kỳ cải cách cách mạng từ xã hội tiền tư bản chủ nghĩa và tư bản chủ nghĩa sang xã hội xã hội chủ nghĩa",
                "Thời kỳ cải biến cách mạng từ xã hội tiền tư bản chủ nghĩa và tư bản chủ nghĩa sang xã hội xã hội chủ nghĩa",
                "Thời kỳ cải tổ cách mạng từ xã hội tiền tư bản chủ nghĩa và tư bản chủ nghĩa sang xã hội xã hội chủ nghĩa"
              ],
              answer: 2
            },
            {
              question: "Điều kiện chính trị - xã hội để dẫn đến sự ra đời của chủ nghĩa xã hội là:",
              options: [
                "Mâu thuẫn giữa tính chất xã hội hóa của công cụ sản xuất với chế độ chiếm hữu tư nhân tư bản chủ nghĩa đối với tư liệu sản xuất trở thành mâu thuẫn kinh tế cơ bản của chủ nghĩa tư bản, biểu hiện về mặt xã hội là mâu thuẫn giữa giai cấp công nhân hiện đại với giai cấp tư sản lỗi thời",
                "Mâu thuẫn giữa tính chất xã hội hóa của lực lượng sản xuất với chế độ chiếm hữu tư nhân tư bản chủ nghĩa đối với tư liệu sản xuất trở thành mâu thuẫn cơ bản của chủ nghĩa tư bản, biểu hiện về mặt xã hội là mâu thuẫn giữa giai cấp công nhân hiện đại với giai cấp tư sản lỗi thời",
                "Mâu thuẫn giữa tính chất xã hội hóa của lực lượng sản xuất với chế độ chiếm hữu tư bản chủ nghĩa đối với tư liệu sản xuất trở thành mâu thuẫn kinh tế cơ bản của tư bản chủ nghĩa, biểu hiện về mặt xã hội là mâu thuẫn giữa giai cấp công nhân hiện đại với giai cấp tư sản lỗi thời",
                "Mâu thuẫn giữa tính chất xã hội hóa của lực lượng sản xuất với chế độ chiếm hữu tư nhân tư bản chủ nghĩa đối với tư liệu sản xuất trở thành mâu thuẫn kinh tế cơ bản của chủ nghĩa tư bản, biểu hiện về mặt xã hội là mâu thuẫn giữa giai cấp công nhân hiện đại với giai cấp tư sản lỗi thời"
              ],
              answer: 3
            },
            {
              question: "Điều kiện kinh tế dẫn đến sự ra đời của chủ nghĩa xã hội là:",
              options: [
                "Những bước tiến to lớn của lực lượng sản xuất, biểu hiện tập trung nhất là sự ra đời của công nghiệp cơ khí",
                "Những bước tiến to lớn của công cụ sản xuất, biểu hiện tập trung nhất là sự ra đời của công nghiệp cơ khí",
                "Những bước tiến to lớn của lao động sản xuất, biểu hiện tập trung nhất là sự ra đời của công nghiệp cơ khí",
                "Những bước tiến to lớn của lực lượng sản xuất, biểu hiện tập trung nhất là sự ra đời của công nghiệp cơ khí chế tạo"
              ],
              answer: 0
            },
            {
              question: "Đặc trưng về phương diện kinh tế của chủ nghĩa xã hội là:",
              options: [
                "Có nền kinh tế phát triển dựa trên lực lượng sản xuất hiện đại và chế độ công hữu về tư liệu sản xuất chủ yếu",
                "Có nền kinh tế phát triển cao dựa trên lực lượng sản xuất hiện đại và chế độ công hữu về tư liệu sản xuất chủ yếu",
                "Có nền kinh tế phát triển hiện đại dựa trên lực lượng sản xuất tiên tiến và chế độ công hữu về tư liệu sản xuất chủ yếu",
                "Có nền kinh tế phát triển mạnh mẽ dựa trên lực lượng sản xuất hiện đại và chế độ công hữu về tư liệu sản xuất cơ bản"
              ],
              answer: 1
            },
            {
              question: "Đặc trưng thể hiện thuộc tính bản chất của chủ nghĩa xã hội là:",
              options: [
                "Chế độ xã hội do nhân dân làm chủ",
                "Chế độ xã hội do người lao động làm chủ",
                "Chế độ xã hội do nhân dân lao động làm chủ",
                "Chế độ xã hội do liên minh công - nông làm chủ"
              ],
              answer: 2
            },
            {
              question: "Đặc trưng về văn hóa - tinh thần của chủ nghĩa xã hội là:",
              options: [
                "Có nền văn hóa phát triển, kế thừa và phát huy những tinh hoa văn hóa dân tộc và tinh hoa văn hóa nhân loại",
                "Có nền văn hóa tiên tiến, kế thừa và phát huy những giá trị văn hóa dân tộc và tinh hoa văn hóa nhân loại",
                "Có nền văn hóa hiện đại, kế thừa và phát huy những giá trị văn hóa dân tộc và tinh hoa văn hóa nhân loại",
                "Có nền văn hóa phát triển cao, kế thừa và phát huy những giá trị văn hóa dân tộc và tinh hoa văn hóa nhân loại"
              ],
              answer: 3
            },
            {
              question: "Đặc điểm quá độ lên chủ nghĩa xã hội ở Việt Nam là:",
              options: [
                "Bỏ qua chế độ tư bản chủ nghĩa",
                "Không trải qua chế độ tư bản chủ nghĩa",
                "Không kinh qua chế độ tư bản chủ nghĩa",
                "Bỏ qua chế độ chủ nghĩa tư bản"
              ],
              answer: 0
            },
            {
              question: "Mô hình chủ nghĩa xã hội Việt Nam có đặc trưng về văn hóa là:",
              options: [
                "Có nền văn hóa hiện đại, đậm đà bản sắc dân tộc",
                "Có nền văn hóa tiên tiến, đậm đà bản sắc dân tộc",
                "Có nền văn hóa phát triển, đậm đà bản sắc dân tộc",
                "Có nền văn hóa phát triển cao, đậm đà bản sắc dân tộc"
              ],
              answer: 1
            },
            {
              question: "Một trong những phương hướng xây dựng đất nước ta mà Đại hội Đảng toàn quốc lần thứ XI nêu ra là:",
              options: [
                "Phát triển nền kinh tế hàng hóa định hướng xã hội chủ nghĩa",
                "Phát triển nền kinh tế tri thức định hướng xã hội chủ nghĩa",
                "Phát triển nền kinh tế thị trường định hướng xã hội chủ nghĩa",
                "Phát triển nền kinh tế số định hướng xã hội chủ nghĩa"
              ],
              answer: 2
            },
            {
              question: "Hãy chọn phương án đúng để hoàn thiện câu sau: “Chủ nghĩa xã hội, giai đoạn đầu của hình thái kinh tế - xã hội...................”",
              options: [
                "cộng sản chủ nghĩa",
                "tư bản chủ nghĩa",
                "chủ nghĩa tư bản",
                "chủ nghĩa cộng sản"
              ],
              answer: 0
            },
            {
              question: "Hãy chọn phương án đúng để hoàn thiện câu sau về học thuyết hình thái kinh tế - xã hội: “Học thuyết vạch rõ những………….. của vận động xã hội, chỉ ra phương pháp khoa học để giải thích lịch sử”.",
              options: [
                "quy luật quan trọng",
                "quy luật tất yếu",
                "quy luật cơ bản",
                "quy luật chính trị"
              ],
              answer: 2
            },
            {
              question: "Hãy điền vào chỗ trống trong câu sau: “Bằng lý luận hình thái kinh tế - xã hội, C.Mác đã đi sâu phân tích, tìm ra quy luật vận động của hình thái kinh tế - xã hội tư bản chủ nghĩa, từ đó cho phép ông dự báo khoa học về sự ra đời và tương lai của hình thái kinh tế - xã hội …………”.",
              options: [
                "chủ nghĩa cộng sản",
                "cộng sản chủ nghĩa",
                "cộng sản",
                "cộng sản tương lai"
              ],
              answer: 1
            },
            {
              question: "Hãy hoàn thiện câu sau của C.Mác trong tác phẩm Phê phán cương lĩnh Gôta: “Giữa xã hội tư bản chủ nghĩa và xã hội cộng sản chủ nghĩa là một thời kỳ …………từ xã hội nọ sang xã hội kia”.",
              options: [
                "cải tạo cách mạng",
                "cải biến cách mạng",
                "cải tạo xã hội",
                "cải biến xã hội"
              ],
              answer: 1
            },
            {
              question: "Chọn từ thích hợp điền vào chỗ trống trong câu sau: “Học thuyết hình thái kinh tế - xã hội của C.Mác không chỉ làm rõ những yếu tố cấu thành hình thái kinh tế - xã hội mà còn xem xét xã hội trong quá trình biến đổi và phát triển ………”.",
              options: [
                "liên tục",
                "không ngừng",
                "không gián đoạn",
                "liên tiếp"
              ],
              answer: 1
            },
            {
              question: "Chọn từ thích hợp điền vào chỗ trống trong câu sau: “……… hình thái kinh tế - xã hội của chủ nghĩa Mác - Lênin đã chỉ ra tính tất yếu sự thay thế hình thái kinh tế - xã hội cộng sản chủ nghĩa, đó là quá trình lịch sử tự nhiên”.",
              options: [
                "học thuyết",
                "quy luật",
                "luận thuyết",
                "lý thuyết"
              ],
              answer: 0
            },
            {
              question: "Hãy hoàn thành câu sau: C.Mác đã cho rằng: “Giữa xã hội tư bản chủ nghĩa và xã hội cộng sản chủ nghĩa là một thời kỳ …………. từ xã hội nọ sang xã hội kia”.",
              options: [
                "tiến hành cách mạng",
                "cải biến cách mạng",
                "thực hiện cách mạng",
                "cải tạo cách mạng"
              ],
              answer: 1
            },
            {
              question: "Chọn từ thích hợp điền vào chỗ trống trong câu sau để làm rõ quan điểm của V.I.Lênin: “Người ta chỉ có thể trở thành người ……… khi biết làm giàu trí óc của mình bằng sự hiểu biết tất cả những kho tàng tri thức mà nhân loại đã tạo ra”.",
              options: [
                "cách mạng",
                "cộng sản",
                "cán bộ",
                "lãnh đạo"
              ],
              answer: 1
            },
            {
              question: "Chủ trương phát triển nền kinh tế mà hiện nay Việt Nam đang hướng tới là: “Phát triển nền kinh tế ................... theo định hướng xã hội chủ nghĩa, vận hành theo cơ chế thị trường có sự quản lý của nhà nước”.",
              options: [
                "hàng hóa nhiều thành phần",
                "hàng hóa ít thành phần",
                "hàng hóa đa dạng",
                "hàng hóa phong phú"
              ],
              answer: 0
            },
            {
              question: "Chọn phương án đúng để hoàn thiện câu sau: “Đặc điểm cơ bản của thời kỳ quá độ lên ………… là thời kỳ cải tạo cách mạng sâu sắc, triệt để xã hội tư bản chủ nghĩa trên tất cả các lĩnh vực...”.",
              options: [
                "xã hội chủ nghĩa",
                "chủ nghĩa xã hội",
                "chủ nghĩa cộng sản",
                "cộng sản chủ nghĩa"
              ],
              answer: 1
            },
            {
              question: "Chọn từ thích hợp điền vào chỗ trống trong câu sau: “Đặc điểm cơ bản của thời kỳ quá độ lên chủ nghĩa xã hội là thời kỳ …………… sâu sắc, triệt để xã hội tư bản chủ nghĩa trên tất cả các lĩnh vực, kinh tế, chính trị, văn hóa, xã hội, xây dựng từng bước cơ sở vật chất – kỹ thuật và đời sống tinh thần của ……….”.",
              options: [
                "cải biến cách mạng….chủ nghĩa xã hội",
                "cải tổ xã hội….xã hội chủ nghĩa",
                "cải cách xã hội…..xã hội chủ nghĩa",
                "cải tạo cách mạng….chủ nghĩa xã hội"
              ],
              answer: 3
            },
            {
              question: "Đặc trưng về kinh tế của Việt Nam trong thời kỳ quá độ lên chủ nghĩa xã hội do Đảng ta xác định tại Đại hội Đảng toàn quốc lần thứ XI (năm 2011) là: “Có nền kinh tế ………… cao dựa trên lực lượng sản xuất hiện đại và quan hệ sản xuất ........... phù hợp”.",
              options: [
                "phát triển....tiến bộ",
                "tăng trưởng....tiên tiến",
                "lớn mạnh....hiện đại",
                "vững mạnh.....tiến bộ"
              ],
              answer: 0
            },
            {
                question: "Thuật ngữ dân chủ ra đời vào thời gian nào?",
                options: [
                  "Thế kỷ IX – VIII trước Công nguyên",
                  "Thế kỷ VIII – VII trước Công nguyên",
                  "Thế kỷ VII – VI trước Công nguyên",
                  "Thế kỷ VI – V trước Công nguyên"
                ],
                answer: 2
              },
              {
                question: "Dân chủ là gì?",
                options: [
                  "Là quyền lực thuộc về nhân dân",
                  "Là quyền của con người",
                  "Là quyền tự do của mỗi người",
                  "Là trật tự xã hội"
                ],
                answer: 0
              },
              {
                question: "Theo quan điểm của chủ nghĩa Mác - Lênin, dân chủ có mấy nội dung cơ bản?",
                options: ["2 nội dung", "3 nội dung", "4 nội dung", "5 nội dung"],
                answer: 1
              },
              {
                question: "Lịch sử nhân loại đã và đang trải qua bao nhiêu hình thức dân chủ?",
                options: ["2 hình thức", "3 hình thức", "4 hình thức", "5 hình thức"],
                answer: 1
              },
              {
                question: "Phạm trù dân chủ xuất hiện khi nào?",
                options: [
                  "Ngay từ khi xuất hiện loài người",
                  "Khi có nhà nước",
                  "Khi có nhà nước vô sản",
                  "Khi có nhà nước tư sản"
                ],
                answer: 1
              },
              {
                question: "Dân chủ được xem xét dưới góc độ nào?",
                options: [
                  "Phạm trù chính trị",
                  "Phạm trù lịch sử",
                  "Phạm trù văn hóa",
                  "Tất cả các đáp án đều sai"
                ],
                answer: 0
              },
              {
                question: "Nhà nước chủ nô quy định dân là ai?",
                options: [
                  "Những người nô lệ",
                  "Chủ nô, quý tộc, tăng lữ, thương gia",
                  "Chủ nô, quý tộc, tăng lữ, thương gia, trí thức, một số người tự do",
                  "Những người nô lệ, trí thức, một số người tự do"
                ],
                answer: 2
              },
              {
                question: "Theo quan điểm của chủ nghĩa Mác - Lênin, hai lĩnh vực quan trọng hàng đầu và nổi bật nhất là dân chủ trong lĩnh vực nào?",
                options: [
                  "Dân chủ trong kinh tế và dân chủ trong chính trị",
                  "Dân chủ trong kinh tế và dân chủ trong xã hội",
                  "Dân chủ trong kinh tế và dân chủ trong văn hóa",
                  "Dân chủ trong kinh tế và dân chủ trong chính trị - xã hội"
                ],
                answer: 0
              },
              {
                question: "Giá trị nổi bật của nền dân chủ tư sản là:",
                options: [
                  "Quyền tự do, bình đẳng, bác ái",
                  "Quyền con người, bình đẳng, dân chủ",
                  "Quyền dân tộc, bình đẳng, dân chủ",
                  "Quyền tự do, bình đẳng, dân chủ"
                ],
                answer: 3
              },
              {
                question: "Theo quan điểm của chủ nghĩa Mác - Lênin, đỉnh cao trong toàn bộ lịch sử tiến hóa của dân chủ là:",
                options: [
                  "Dân chủ chủ nô",
                  "Dân chủ tư sản",
                  "Dân chủ xã hội chủ nghĩa",
                  "Tất cả các đáp án đều sai"
                ],
                answer: 2
              },
              {
                question: "Nhà nước xã hội chủ nghĩa ra đời do:",
                options: [
                  "Khát vọng về một xã hội công bằng, dân chủ, bình đẳng và bác ái",
                  "Nguyện vọng của nhân dân lao động muốn thoát khỏi sự áp bức, bất công",
                  "Kết quả của cuộc cách mạng do giai cấp vô sản và nhân dân lao động tiến hành dưới sự lãnh đạo của Đảng Cộng sản",
                  "Ước mơ xây dựng một xã hội dân chủ, công bằng"
                ],
                answer: 2
              },
              {
                question: "Về chính trị, Nhà nước xã hội chủ nghĩa mang bản chất của:",
                options: [
                  "Giai cấp nông dân",
                  "Giai cấp công nhân",
                  "Tầng lớp trí thức",
                  "Giai cấp tư sản"
                ],
                answer: 1
              },
              {
                question: "Bản chất kinh tế của nhà nước xã hội chủ nghĩa là:",
                options: [
                  "Chế độ sở hữu riêng về tư liệu sản xuất",
                  "Chế độ sở hữu chung về tư liệu sản xuất",
                  "Chế độ sở hữu xã hội về tư liệu sản xuất là chủ yếu",
                  "Chế độ sở hữu nhà nước về tư liệu sản xuất chủ yếu"
                ],
                answer: 2
              },
              {
                question: "Đại hội Đảng lần thứ mấy yêu cầu Đảng phải quán triệt tư tưởng «lấy dân làm gốc»?",
                options: ["Đại hội V", "Đại hội VI", "Đại hội VII", "Đại hội VIII"],
                answer: 1
              },
              {
                question: "Đại hội Đảng Cộng sản Việt Nam đề ra đường lối đổi mới toàn diện đất nước, trong đó nhấn mạnh phát huy dân chủ để tạo ra một động lực mạnh mẽ cho phát triển đất nước là:",
                options: ["Đại hội VI", "Đại hội VII", "Đại hội VIII", "Đại hội IX"],
                answer: 0
              },
              {
                question: "Quan điểm của Đảng ta về những đặc trưng cơ bản của chủ nghĩa xã hội lần đầu tiên được thông qua tại:",
                options: ["Đại hội VI", "Đại hội VII", "Đại hội VIII", "Đại hội IX"],
                answer: 1
              },
              {
                question: "Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam có mấy đặc điểm?",
                options: ["4 đặc điểm", "5 đặc điểm", "6 đặc điểm", "7 đặc điểm"],
                answer: 2
              },
              {
                question: "Hệ thống chính trị ở Việt Nam hiện nay ra đời từ khi nào?",
                options: ["Năm 1930", "Năm 1945", "Năm 1954", "Năm 1975"],
                answer: 1
              },
              {
                question: "So với các nền dân chủ trước đây, dân chủ xã hội chủ nghĩa có điểm khác biệt cơ bản là:",
                options: [
                  "Không còn mang tính giai cấp",
                  "Là nền dân chủ phi lịch sử",
                  "Là nền dân chủ thuần túy",
                  "Là nền dân chủ rộng rãi cho giai cấp công nhân và nhân dân lao động"
                ],
                answer: 3
              },
              {
                question: "Theo quan điểm của chủ nghĩa Mác - Lênin, về phương diện quyền lực dân chủ là:",
                options: [
                  "Quyền lực thuộc về nhân dân, nhân dân là chủ nhân của nhà nước",
                  "Quyền hành thuộc về nhân dân, nhân dân là chủ nhân của nhà nước",
                  "Quyền bính thuộc về nhân dân, nhân dân là chủ nhân của nhà nước",
                  "Quyền lực thuộc về nhân dân lao động, nhân dân lao động là chủ nhân của nhà nước"
                ],
                answer: 0
              },
              {
                question: "Bản chất chính trị của nền dân chủ xã hội chủ nghĩa được thể hiện như thế nào?",
                options: [
                  "Là sự lãnh đạo của giai cấp công nhân thông qua Đảng của nó đối với toàn xã hội, để thực hiện quyền lực và lợi ích của toàn thể nhân dân lao động, trong đó có giai cấp công nhân",
                  "Là sự thực hiện quyền lực của giai cấp công nhân thông qua chính Đảng của nó để cải tạo xã hội cũ và xây dựng xã hội mới",
                  "Là sự lãnh đạo của giai cấp công nhân và nhân dân lao động đối với toàn xã hội",
                  "Là sự thực hiện quyền lực của giai cấp công nhân thông qua Đảng của nó đối với toàn xã hội"
                ],
                answer: 0
              },
              {
                question: "Theo quan điểm của chủ nghĩa Mác - Lênin, điểm khác biệt với nền dân chủ tư sản, bản chất của nền kinh tế xã hội chủ nghĩa là:",
                options: [
                  "Thực hiện chế độ công hữu về tư liệu sản xuất chủ yếu và thực hiện chế độ phân phối lợi ích theo nhu cầu là chủ yếu",
                  "Thực hiện chế độ công hữu về tư liệu sản xuất chủ yếu và thực hiện chế độ phân phối lợi ích theo kết quả lao động là chủ yếu",
                  "Thực hiện chế độ tư hữu tư nhân về tư liệu sản xuất chủ yếu và thực hiện chế độ phân phối lợi ích theo lao động là chủ yếu",
                  "Tất cả đáp án đều sai"
                ],
                answer: 1
              },
              {
                question: "Cấu trúc cơ bản của hệ thống chính trị xã hội chủ nghĩa bao gồm:",
                options: [
                  "Đảng Cộng sản, Nhà nước xã hội chủ nghĩa",
                  "Đảng Cộng sản, Nhà nước xã hội chủ nghĩa, hệ thống pháp luật",
                  "Đảng Cộng sản Việt Nam, Nhà nước xã hội chủ nghĩa, các tổ chức chính trị - xã hội và các đoàn thể của quần chúng nhân dân",
                  "Tất cả các đáp án đều sai"
                ],
                answer: 2
              },
              {
                question: "Xét về bản chất chính trị nền dân chủ xã hội chủ nghĩa có:",
                options: [
                  "Bản chất của giai cấp công nhân",
                  "Tính nhân dân rộng rãi",
                  "Tính dân tộc sâu sắc",
                  "Tất cả các đáp án đều đúng"
                ],
                answer: 3
              },
              {
                question: "Bản chất của nền dân chủ xã hội chủ nghĩa là:",
                options: [
                  "Về chính trị: dân chủ xã hội chủ nghĩa vừa có bản chất giai cấp công nhân, vừa có tính nhân dân rộng rãi, tính dân tộc sâu sắc",
                  "Về kinh tế: thực hiện chế độ công hữu về tư liệu sản xuất chủ yếu và thực hiện chế độ phân phối lợi ích theo kết quả lao động là chủ yếu",
                  "Về tư tưởng - văn hóa - xã hội: nhân dân được làm chủ những giá trị văn hóa tinh thần; có điều kiện phát triển cá nhân; có sự kết hợp hài hòa về lợi ích giữa cá nhân, tập thể và lợi ích của toàn xã hội",
                  "Tất cả các đáp án đều đúng"
                ],
                answer: 3
              },
              {
                question: "Theo quan điểm của chủ nghĩa Mác - Lênin, nhà nước xã hội chủ nghĩa ra đời là kết quả của cuộc cách mạng nào?",
                options: [
                  "Cuộc cách mạng do giai cấp vô sản và nhân dân lao động tiến hành dưới sự lãnh đạo của Đảng Cộng sản",
                  "Cuộc cách mạng do giai cấp công nhân và nhân dân lao động tiến hành dưới sự lãnh đạo của Đảng Cộng sản",
                  "Cuộc cách mạng do giai cấp vô sản và người lao động tiến hành dưới sự lãnh đạo của Đảng Tư sản",
                  "Cuộc cách mạng do giai cấp tư sản và nhân dân lao động tiến hành dưới sự lãnh đạo của Đảng Cộng sản"
                ],
                answer: 0
              },
              {
                question: "Bản chất tư tưởng văn hóa - xã hội của nền dân chủ xã hội chủ nghĩa là:",
                options: [
                  "Nền dân chủ xã hội chủ nghĩa lấy chủ nghĩa Mác - Lênin - hệ tư tưởng của giai cấp công nhân, làm chủ đạo đối với mọi hình thái ý thức xã hội khác trong xã hội mới",
                  "Nền dân chủ xã hội chủ nghĩa lấy hệ tư tưởng Mác - Lênin - hệ tư tưởng của giai cấp vô sản, làm chủ đạo đối với mọi hình thái ý thức xã hội khác trong xã hội mới",
                  "Nền dân chủ xã hội chủ nghĩa lấy chủ nghĩa Mác - Lênin - hệ tư tưởng của giai cấp vô sản, làm chủ đạo đối với mọi hình thái ý thức xã hội khác trong xã hội mới",
                  "Nền dân chủ xã hội chủ nghĩa lấy hệ tư tưởng Mác - Lênin - hệ tư tưởng của giai cấp công nhân, làm chủ đạo đối với mọi hình thái ý thức xã hội khác trong xã hội mới"
                ],
                answer: 3
              },
              {
                question: "Đặc điểm chung giữa các nhà nước xã hội chủ nghĩa là:",
                options: [
                  "Tổ chức thực hiện quyền lực của nhân dân",
                  "Là cơ quan đại diện cho ý chí của nhân dân",
                  "Thực hiện việc tổ chức quản lý kinh tế, văn hóa, xã hội của nhân dân đặt dưới sự lãnh đạo của Đảng Cộng sản",
                  "Tất cả các đáp án đều đúng"
                ],
                answer: 3
              },
              {
                question: "Bản chất văn hóa, xã hội của nhà nước xã hội chủ nghĩa được xây dựng trên:",
                options: [
                  "Nền tảng tinh thần là lý luận của chủ nghĩa Mác - Lênin",
                  "Những bản sắc riêng của dân tộc",
                  "Những giá trị văn hóa tiên tiến, tiến bộ của nhân loại",
                  "Tất cả các đáp án đều đúng"
                ],
                answer: 3
              },
              {
                question: "Căn cứ vào phạm vi tác động của quyền lực nhà nước, chức năng của nhà nước được chia thành:",
                options: [
                  "Chức năng chính trị, kinh tế, văn hóa, xã hội...",
                  "Chức năng đối nội và chức năng đối ngoại",
                  "Chức năng giai cấp (trấn áp) và chức năng xã hội (tổ chức và xây dựng)",
                  "Tất cả các đáp án đều sai"
                ],
                answer: 1
              },
              {
                question: "Căn cứ vào lĩnh vực tác động của quyền lực nhà nước, chức năng của nhà nước xã hội chủ nghĩa được chia thành:",
                options: [
                  "Chức năng chính trị, kinh tế, văn hóa, xã hội...",
                  "Chức năng đối nội và chức năng đối ngoại",
                  "Chức năng giai cấp (trấn áp) và chức năng xã hội (tổ chức và xây dựng)",
                  "Tất cả các đáp án đều đúng"
                ],
                answer: 0
              },
              {
                question: "Căn cứ vào tính chất của quyền lực nhà nước, chức năng của nhà nước được chia thành:",
                options: [
                  "Chức năng chính trị, kinh tế, văn hóa, xã hội...",
                  "Chức năng đối nội và chức năng đối ngoại",
                  "Chức năng giai cấp (trấn áp) và chức năng xã hội (tổ chức và xây dựng)",
                  "Tất cả các đáp án đều sai"
                ],
                answer: 2
              },
              {
                question: "Theo quan điểm của chủ nghĩa Mác – Lênin, nội dung chủ yếu và mục đích cuối cùng của nhà nước xã hội chủ nghĩa là:",
                options: [
                  "Cải biến xã hội cũ, xây dựng thành công xã hội mới là nội dung chủ yếu và mục đích cuối cùng của nhà nước xã hội chủ nghĩa",
                  "Cải tạo xã hội cũ, phát triển thành công xã hội mới là nội dung chủ yếu và mục đích cuối cùng của nhà nước xã hội chủ nghĩa",
                  "Cải cách xã hội cũ, xây dựng thành công xã hội mới là nội dung chủ yếu và mục đích cuối cùng của nhà nước xã hội chủ nghĩa",
                  "Cải tạo xã hội cũ, xây dựng thành công xã hội mới là nội dung chủ yếu và mục đích cuối cùng của nhà nước xã hội chủ nghĩa"
                ],
                answer: 3
              },
              {
                question: "Hình thức dân chủ trực tiếp được thể hiện ở việc nhân dân:",
                options: [
                  "Được quyền thông tin về hoạt động của nhà nước",
                  "Được bàn bạc về công việc của nhà nước và cộng đồng dân cư",
                  "Được bàn đến những quyết định về dân chủ cơ sở và kiểm tra, giám sát hoạt động của cơ quan nhà nước từ Trung ương đến cơ sở",
                  "Tất cả các đáp án đều đúng"
                ],
                answer: 3
              },
              {
                question: "Nhà nước pháp quyền xã hội chủ nghĩa quản lý mọi mặt của đời sống xã hội bằng gì?",
                options: [
                  "Đường lối chính sách",
                  "Hiến pháp, pháp luật",
                  "Tuyên truyền, giáo dục",
                  "Tất cả các đáp án đều đúng"
                ],
                answer: 1
              },
              {
                question: "Tổ chức nào đóng vai trò trụ cột trong hệ thống chính trị ở nước ta hiện nay?",
                options: [
                  "Đảng Cộng sản Việt Nam",
                  "Nhà nước xã hội chủ nghĩa",
                  "Mặt trận Tổ quốc",
                  "Các đoàn thể nhân dân"
                ],
                answer: 1
              },
              {
                question: "Bản chất của nhà nước xã hội chủ nghĩa là:",
                options: [
                  "Mang bản chất của giai cấp công nhân",
                  "Mang bản chất của đa số nhân dân lao động",
                  "Mang bản chất của giai cấp công nhân, tính nhân dân rộng rãi và tính dân tộc sâu sắc",
                  "Vừa mang bản chất của giai cấp công nhân, vừa mang bản chất của nhân dân lao động và tính dân tộc sâu sắc"
                ],
                answer: 2
              },
              {
              question: "Nhà nước pháp quyền được hiểu là nhà nước mà ở đó:",
              options: [
              "Tất cả mọi công dân đều được giáo dục pháp luật và phải được hiểu biết pháp luật, tuân thủ pháp luật, pháp luật phải đảm bảo tính nghiêm minh",
              "Trong hoạt động của các cơ quan nhà nước, phải có sự kiểm soát lẫn nhau, tất cả vì mục tiêu phục vụ nhân dân",
              "Các cơ quan của nhà nước được phân quyền rõ ràng và được mọi người chấp nhận trên nguyên tắc bình đẳng của các thế lực, giai cấp và tầng lớp trong xã hội",
              "Tất cả mọi công dân đều được giáo dục pháp luật và phải được hiểu biết pháp luật, tuân thủ pháp luật, pháp luật phải đảm bảo tính nghiêm minh; Trong hoạt động của các cơ quan nhà nước, phải có sự kiểm soát lẫn nhau, tất cả vì mục tiêu phục vụ nhân dân"
              ],
              answer: 3
              },
              {
              question: "Nhà nước pháp quyền xã hội chủ nghĩa ở Việt Nam là nhà nước:",
              options: [
              "Mang bản chất giai cấp công nhân, đồng thời cũng gắn bó chặt chẽ với dân tộc, với nhân dân",
              "Mang bản chất của giai cấp nông dân",
              "Mang bản chất của các tầng lớp nhân dân lao động",
              "Mang bản chất của tầng lớp trí thức"
              ],
              answer: 0
              },
              {
              question: "Những xã hội nào đã thừa nhận chế độ dân chủ?",
              options: [
              "Xã hội chiếm hữu nô lệ",
              "Xã hội chiếm hữu nô lệ, xã hội tư bản chủ nghĩa, xã hội xã hội chủ nghĩa",
              "Xã hội chiếm hữu nô lệ, xã hội phong kiến",
              "Xã hội chiếm hữu nô lệ, xã hội phong kiến, xã hội tư bản chủ nghĩa, xã hội xã hội chủ nghĩa"
              ],
              answer: 1
              },
              {
              question: "Nhà nước pháp trị và Nhà nước pháp quyền có điểm nào giống nhau?",
              options: [
              "Dùng pháp luật để quản lý xã hội",
              "Khẳng định quyền lực tối cao của pháp luật",
              "Khẳng định mối quan hệ trách nhiệm giữa nhà nước và công dân, công dân và nhà nước",
              "Quan chức nhà nước do nhân dân bầu ra và bãi miễn"
              ],
              answer: 0
              },
              {
              question: "So với các nền dân chủ trước đây, dân chủ xã hội chủ nghĩa có điểm khác biệt cơ bản nào?",
              options: [
              "Không còn mang tính giai cấp",
              "Là nền dân chủ phi lịch sử",
              "Là nền dân chủ thuần tuý",
              "Là nền dân chủ rộng rãi cho giai cấp công nhân và nhân dân lao động"
              ],
              answer: 3
              },
              {
              question: "Trong công cuộc đổi mới đất theo định hướng xã hội chủ nghĩa, khi nhấn mạnh phát huy dân chủ để tạo ra một động lực mạnh mẽ cho sự phát triển đất nước, Đảng ta đã khẳng định điều gì?",
              options: [
              "Trong toàn bộ hoạt động của mình, Đảng phải quán triệt tư tưởng «lấy dân làm cơ sở», xây dựng và phát huy quyền làm chủ của nhân dân lao động",
              "Trong toàn bộ hoạt động của mình, Đảng phải quán triệt tư tưởng «lấy dân làm gốc», xây dựng và phát huy quyền làm chủ của nhân dân lao động",
              "Trong toàn bộ hoạt động của mình, Đảng phải quán triệt tư tưởng «lấy dân làm nền tảng», xây dựng và phát huy quyền làm chủ của nhân dân lao động",
              "Trong toàn bộ hoạt động của mình, Đảng phải quán triệt tư tưởng «lấy dân làm nòng cốt», xây dựng và phát triển quyền làm chủ của nhân dân lao động"
              ],
              answer: 1
              },
              {
              question: "Điều kiện tiên quyết để xây dựng nền dân chủ xã hội chủ nghĩa Việt Nam là:",
              options: [
              "Xây dựng Đảng cầm quyền trong sạch, vững mạnh",
              "Xây dựng Nhà nước pháp quyền xã hội chủ nghĩa",
              "Xây dựng Đảng Cộng sản Việt Nam trong sạch, vững mạnh",
              "Xây dựng Nhà nước của nhân dân, do nhân dân, vì nhân dân"
              ],
              answer: 2
              },
              {
              question: "Hình thức dân chủ gián tiếp là:",
              options: [
              "Hình thức dân chủ đại diện, được thực hiện do người lao động «ủy quyền», giao quyền lực của mình cho tổ chức mà người lao động trực tiếp bầu ra",
              "Hình thức dân chủ đại diện, được thực hiện do nhân dân lao động «ủy quyền», giao quyền lực của mình cho tổ chức mà nhân dân lao động trực tiếp bầu ra",
              "Hình thức dân chủ đại diện, được thực hiện do nhân dân «ủy quyền», giao quyền hành của mình cho tổ chức mà nhân dân trực tiếp bầu ra",
              "Hình thức dân chủ đại diện, được thực hiện do nhân dân «ủy quyền», giao quyền lực của mình cho tổ chức mà nhân dân trực tiếp bầu ra"
              ],
              answer: 3
              },
              {
              question: "Điều kiện để thực thi nền dân chủ xã hội chủ nghĩa là:",
              options: [
              "Xây dựng Nhà nước pháp quyền xã hội chủ nghĩa vững mạnh với tư cách điều kiện để thực thi dân chủ xã hội chủ nghĩa",
              "Xây dựng Nhà nước xã hội chủ nghĩa vững mạnh với tư cách điều kiện để thực thi dân chủ xã hội chủ nghĩa",
              "Xây dựng Nhà nước pháp quyền xã hội chủ nghĩa vững mạnh với tư cách điều kiện để thực hành dân chủ xã hội chủ nghĩa",
              "Xây dựng Nhà nước pháp quyền xã hội chủ nghĩa vững chắc với tư cách điều kiện cơ bản để thực thi dân chủ xã hội chủ nghĩa"
              ],
              answer: 0
              },
              {
              question: "Hãy chọn đáp án đúng với quan điểm Đại hội XIII của Đảng về quyền lực nhà nước:",
              options: [
              "Quyền lực nhà nước là nhất quán, có sự phân công rành mạch, phối hợp chặt chẽ và tăng cường kiểm soát quyền lực nhà nước",
              "Quyền lực nhà nước là thống nhất, có sự phân công rành mạch, phối hợp chặt chẽ và tăng cường kiểm soát quyền lực nhà nước",
              "Quyền lực nhà nước là thống nhất, có sự phân công rõ ràng, phối hợp chặt chẽ và tăng cường kiểm sát quyền lực nhà nước",
              "Quyền lực nhà nước là thống nhất, có sự phân công rành mạch, kết hợp chặt chẽ và tăng cường kiểm soát quyền lực nhà nước"
              ],
              answer: 1
              },
              {
              question: "Cơ sở kinh tế vững chắc cho xây dựng dân chủ xã hội chủ nghĩa là:",
              options: [
              "Xây dựng, hoàn thiện thể chế kinh tế hàng hóa định hướng xã hội chủ nghĩa",
              "Xây dựng, hoàn thiện thể chế kinh tế thị trường xã hội chủ nghĩa",
              "Xây dựng, hoàn thiện thể chế kinh tế thị trường định hướng xã hội chủ nghĩa",
              "Xây dựng, phát triển thể chế kinh tế thị trường định hướng chủ nghĩa xã hội"
              ],
              answer: 2
              },
              {
              question: "Hãy điền vào chỗ trống để hoàn thiện câu: “về phương diện quyền lực, dân chủ là ............ thuộc về nhân dân, nhân dân là chủ nhân của nhà nước”.",
              options: [
              "quyền hành",
              "quyền bính",
              "quyền lực",
              "quyền lợi"
              ],
              answer: 2
              },
              {
              question: "Chọn từ thích hợp điền vào chỗ trống: «Dân chủ có nghĩa là mọi ……….. đều thuộc về nhân dân. Dân phải thực sự là ……… của xã hội và hơn nữa, dân phải được làm chủ một cách toàn diện».",
              options: [
              "quyền lợi….chủ nhân",
              "quyền hành…chủ quản",
              "quyền hạn….chủ thể",
              "quyền lực….người chủ"
              ],
              answer: 2
              },
              {
              question: "Chọn từ thích hợp điền vào chỗ trống để hoàn thành câu: « Dân chủ là một …………, một chế độ xã hội »",
              options: [
              "thiết chế chính trị",
              "thiết chế đặc thù",
              "thể chế chính trị - xã hội",
              "thể chế chính trị"
              ],
              answer: 3
              },
              {
              question: "Hãy điền vào chỗ trống để làm rõ quan niệm về dân chủ: «Dân chủ là một………… phản ánh những quyền cơ bản của con người; là một hình thức tổ chức nhà nước của giai cấp cầm quyền; có quá trình ra đời, phát triển cùng với lịch sử xã hội nhân loại».",
              options: [
              "giá trị vĩnh viễn",
              "giá trị nhân loại",
              "giá trị xã hội",
              "giá trị chính trị"
              ],
              answer: 2
              },
              {
              question: "Tìm từ còn thiếu: «Nhà nước xã hội chủ nghĩa vừa có bản chất …………., vừa có tính nhân dân rộng rãi và tính …… sâu sắc».",
              options: [
              "giai cấp công nhân….giai cấp",
              "giai cấp vô sản…. nhân đạo",
              "giai cấp công nhân….dân tộc",
              "giai cấp vô sản….cộng đồng"
              ],
              answer: 2
              },
              {
              question: "Tìm từ còn thiếu trong diễn đạt của V.I. Lênin: «Chế độ …………..so với bất cứ chế độ dân chủ tư sản nào, cũng dân chủ hơn gấp ……...».",
              options: [
              "dân chủ vô sản….trăm lần",
              "dân chủ xã hội chủ nghĩa….nghìn lần",
              "dân chủ vô sản….triệu lần",
              "dân chủ xã hội chủ nghĩa….vạn lần"
              ],
              answer: 2
              },
              {
              question: "Hãy hoàn thiện câu: «dân chủ xã hội chủ nghĩa và …….. về chính trị, bảo đảm vai trò lãnh đạo ……… của Đảng Cộng sản không loại trừ nhau mà ngược lại, chính sự lãnh đạo của Đảng là điều kiện cho dân chủ xã hội chủ nghĩa ra đời, tồn tại và phát triển».",
              options: [
              "nhất nguyên….duy nhất",
              "đa nguyên….cao nhất",
              "nhất nguyên….lớn nhất",
              "nhất nguyên….quan trọng nhất"
              ],
              answer: 0
              },
              {
              question: "Hãy điền vào chỗ trống: «nhà nước xã hội chủ nghĩa là một kiểu nhà nước mà ở đó, sự thống trị thuộc về ……………, do cách mạng xã hội chủ nghĩa sản sinh ra và có sứ mệnh xây dựng thành công chủ nghĩa xã hội, đưa nhân dân lao động lên địa vị làm chủ trên tất cả các mặt của đời sống xã hội trong một xã hội phát triển cao - xã hội xã hội chủ nghĩa».",
              options: [
              "giai cấp vô sản hiện đại",
              "giai cấp công nhân",
              "giai cấp vô sản",
              "giai cấp công nhân hiện đại"
              ],
              answer: 1
              },
              {
              question: "Hãy điền vào chỗ trống để làm rõ quan điểm của Hồ Chí Minh về dân chủ trên lĩnh vực chính trị: «Trong chế độ dân chủ xã hội chủ nghĩa thì bao nhiêu ………. đều là của dân, bao nhiêu sức mạnh đều ở nơi dân, bao nhiêu ………. đều là vì dân».",
              options: [
              "quyền lợi…..ích lợi",
              "quyền hành…lợi ích",
              "quyền lực… lợi ích",
              "quyền lực…ích lợi"
              ],
              answer: 2
              },
              {
              question: "Chọn từ thích hợp điền vào chỗ trống để làm rõ bản chất của nhà nước xã hội chủ nghĩa về chính trị : «nhà nước xã hội chủ nghĩa mang bản chất ……., giai cấp có lợi ích phù hợp với lợi ích chung của quần chúng nhân dân lao động».",
              options: [
              "giai cấp vô sản",
              "giai cấp công nhân hiện đại",
              "giai cấp công nhân",
              "giai cấp tư sản"
              ],
              answer: 2
              },
              {
              question: "Hãy hoàn thiện câu: «Về văn hóa, xã hội, nhà nước xã hội chủ nghĩa được xây dựng trên nền tảng tinh thần là lý luận của chủ nghĩa Mác - Lênin và những…………tiên tiến, tiến bộ của nhân loại, đồng thời mang những bản sắc riêng của dân tộc».",
              options: [
              "giá trị văn hóa",
              "tư tưởng văn hóa",
              "tinh hoa văn hóa",
              "thành tựu văn hóa"
              ],
              answer: 0
              },
              {
              question: "Hãy điền vào chỗ trống để làm rõ quan niệm chung về nhà nước pháp quyền xã hội chủ nghĩa ở Việt Nam: «nhà nước pháp quyền là nhà nước ……… pháp luật, nhà nước hướng tới những vấn đề về phúc lợi cho mọi người, tạo điều kiện cho cá nhân được tự do, bình đẳng, phát huy hết năng lực của chính mình».",
              options: [
              "thượng tôn",
              "đề cao",
              "tôn vinh",
              "đề xuất"
              ],
              answer: 0
    },
    {
    question: "Môn chủ nghĩa xã hội khoa học tập trung nghiên cứu loại cơ cấu xã hội nào?",
    options: [
    "Cơ cấu xã hội - dân cư",
    "Cơ cấu xã hội - giai cấp",
    "Cơ cấu xã hội - nghề nghiệp",
    "Cơ cấu xã hội - dân tộc"
    ],
    answer: 1
    },
    {
    question: "Trong xã hội có giai cấp, cơ cấu xã hội có vị trí quyết định nhất, chi phối các loại hình cơ cấu xã hội khác là:",
    options: [
    "Cơ cấu xã hội - nghề nghiệp",
    "Cơ cấu xã hội - dân số",
    "Cơ cấu xã hội - giai cấp",
    "Cơ cấu xã hội - dân tộc"
    ],
    answer: 2
    },
    {
    question: "Sự biến đổi của cơ cấu xã hội - giai cấp gắn liền và được quy định bởi sự biến động của cơ cấu nào?",
    options: [
    "Cơ cấu xã hội - dân số",
    "Cơ cấu xã hội - kinh tế",
    "Cơ cấu xã hội - dân tộc",
    "Cơ cấu xã hội - dân cư"
    ],
    answer: 1
    },
    {
    question: "Sự biến đổi phức tạp, đa dạng của cơ cấu xã hội - giai cấp dẫn đến xuất hiện điều gì?",
    options: [
    "Các giai cấp mới",
    "Tầng lớp mới",
    "Tầng lớp xã hội mới",
    "Các nhóm xã hội mới"
    ],
    answer: 2
    },
    {
    question: "Cơ cấu xã hội - giai cấp biến đổi trong mối quan hệ như thế nào?",
    options: [
    "Vừa đấu tranh, vừa hợp tác",
    "Vừa đấu tranh, vừa gắn bó",
    "Vừa đấu tranh, vừa liên hệ",
    "Vừa đấu tranh, vừa liên minh"
    ],
    answer: 3
    },
    {
    question: "Trong thời kỳ quá độ lên chủ nghĩa xã hội, giai cấp công nhân có vai trò như thế nào trong cơ cấu xã hội - giai cấp?",
    options: [
    "Chủ đạo, tiên phong",
    "Chủ đạo, đi đầu",
    "Chủ đạo, định hướng",
    "Chủ đạo, dẫn đường"
    ],
    answer: 0
    },
    {
    question: "Ở thời kỳ quá độ lên chủ nghĩa xã hội, trong cơ cấu xã hội - giai cấp, giai cấp nào là lực lượng tiêu biểu cho phương thức sản xuất mới giữ vai trò chủ đạo, tiên phong trong quá trình công nghiệp hóa, hiện đại hóa đất nước, cải tạo xã hội cũ, xây dựng xã hội mới?",
    options: [
    "Giai cấp vô sản",
    "Giai cấp công nhân",
    "Giai cấp nông dân",
    "Tất cả các đáp án đều sai"
    ],
    answer: 1
    },
    {
    question: "Trong một chế độ xã hội nhất định, cuộc đấu tranh giai cấp của các giai cấp có lợi ích đối lập nhau đặt ra nhu cầu tất yếu khách quan mỗi giai cấp đứng ở vị trí trung tâm đều phải tìm cách làm gì với các giai cấp, tầng lớp xã hội khác?",
    options: [
    "Hợp tác",
    "Đoàn kết",
    "Liên kết",
    "Liên minh"
    ],
    answer: 3
    },
    {
    question: "V.I.Lênin đã xem liên minh giữa giai cấp công nhân với giai cấp nông dân và các tầng lớp xã hội khác trong bước đầu của thời kỳ quá độ lên chủ nghĩa xã hội là gì?",
    options: [
    "Là một hình thức liên kết đặc biệt",
    "Là một hình thức liên doanh đặc biệt",
    "Là một hình thức liên minh đặc biệt",
    "Là một hình thức liên hệ đặc biệt"
    ],
    answer: 2
    },
    {
    question: "Trong thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam, cơ cấu xã hội - giai cấp có mấy đặc điểm cơ bản?",
    options: [
    "2 đặc điểm",
    "3 đặc điểm",
    "4 đặc điểm",
    "5 đặc điểm"
    ],
    answer: 0
    },
    {
    question: "Trong quá trình xây dựng chủ nghĩa xã hội, liên minh giữa giai cấp công nhân, giai cấp nông dân và tầng lớp trí thức dưới góc độ nào giữ vai trò quyết định?",
    options: [
    "Chính trị",
    "Kinh tế",
    "Văn hoá",
    "Tư tưởng"
    ],
    answer: 1
    },
    {
    question: "Có mấy phương hướng cơ bản để xây dựng cơ cấu xã hội - giai cấp và tăng cường liên minh giai cấp, tầng lớp trong thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam?",
    options: [
    "4 phương hướng",
    "5 phương hướng",
    "6 phương hướng",
    "7 phương hướng"
    ],
    answer: 1
    },
    {
    question: "Trong thời kỳ quá độ lên chủ nghĩa xã hội, cơ cấu xã hội giai cấp là:",
    options: [
    "Hệ thống các giai cấp, nhóm cá nhân",
    "Hệ thống các giai cấp, nhóm nghề nghiệp",
    "Tổng thể các giai cấp, tầng lớp, các nhóm xã hội",
    "Hệ thống các giai cấp, tầng lớp"
    ],
    answer: 2
    },
    {
    question: "Theo quan điểm của Đảng Cộng sản Việt Nam, cơ cấu xã hội - giai cấp của Việt Nam ở thời kỳ quá độ lên chủ nghĩa xã hội bao gồm:",
    options: [
    "Giai cấp công nhân, tầng lớp nông dân, đội ngũ trí thức, tầng lớp doanh nhân",
    "Giai cấp vô sản, giai cấp nông dân, tầng lớp trí thức, đội ngũ doanh nhân",
    "Giai cấp công nhân, giai cấp nông dân, tầng lớp lao động trí óc, tầng lớp doanh nhân",
    "Giai cấp công nhân, giai cấp nông dân, đội ngũ trí thức, đội ngũ doanh nhân"
    ],
    answer: 3
    },
    {
    question: "Cơ cấu xã hội giai cấp biến đổi như thế nào trong thời kỳ quá độ lên chủ nghĩa xã hội?",
    options: [
    "Cơ cấu xã hội - giai cấp biến đổi gắn liền và bị tác động bởi thành phần kinh tế của thời kỳ quá độ lên chủ nghĩa xã hội",
    "Cơ cấu xã hội - giai cấp biến đổi gắn liền và bị quy định bởi cơ cấu kinh tế của thời kỳ quá độ lên chủ nghĩa xã hội",
    "Cơ cấu xã hội - giai cấp biến đổi gắn liền và bị ảnh hưởng bởi ngành kinh tế của thời kỳ quá độ lên chủ nghĩa xã hội",
    "Cơ cấu xã hội - giai cấp biến đổi gắn liền và bị chi phối bởi thể chế kinh tế của thời kỳ quá độ lên chủ nghĩa xã hội"
    ],
    answer: 1
    },
    {
    question: "Theo C.Mác và Ph.Ăngghen, nguyên nhân dẫn đến thất bại trong cuộc đấu tranh của giai cấp công nhân chống lại sự áp bức, bóc lột của giai cấp tư sản ở châu Âu là:",
    options: [
    "Do giai cấp vô sản 'đơn độc' vì đã không tổ chức đoàn kết với 'người bạn đồng minh tự nhiên' của mình là giai cấp nông dân",
    "Do giai cấp công nhân 'đơn độc' vì đã không tổ chức liên minh với 'người bạn đồng minh tự nhiên' của mình là giai cấp nông dân",
    "Do giai cấp công nhân 'đơn độc' vì đã không tổ chức hợp tác với 'người bạn liên minh tự nhiên' của mình là giai cấp tư sản",
    "Do giai cấp công nhân 'đơn độc' vì đã không tổ chức liên kết với 'người bạn đồng minh tự nhiên' của mình là giai cấp tiểu tư sản"
    ],
    answer: 1
    },
    {
    question: "Xét từ góc độ kinh tế, trong thời kỳ quá độ lên chủ nghĩa xã hội, việc hình thành khối liên minh giai cấp công nhân với giai cấp nông dân và đội ngũ trí thức xuất phát từ đâu?",
    options: [
    "Xuất phát từ chính nhu cầu và quyền lợi kinh tế của họ",
    "Xuất phát từ chính nhu cầu và lợi ích kinh tế của họ",
    "Xuất phát từ chính nhu cầu và ích lợi kinh tế của họ",
    "Tất cả các đáp án đều sai"
    ],
    answer: 1
    },
    {
    question: "V.I.Lênin đã chủ trương mở rộng khối liên minh giữa giai cấp công nhân với giai cấp, tầng lớp nào trong bước đầu của thời kỳ quá độ lên chủ nghĩa xã hội?",
    options: [
    "Giai cấp tư sản và các tầng lớp xã hội khác",
    "Tầng lớp trí thức và các tầng lớp xã hội khác",
    "Giai cấp nông dân và các tầng lớp xã hội khác",
    "Tất cả các đáp án đều sai"
    ],
    answer: 2
    },
    {
    question: "V.I.Lênin đã coi chuyên chính vô sản là gì trong liên minh giai cấp giữa giai cấp vô sản, đội tiền phong của những người lao động, với đông đảo những tầng lớp lao động không phải vô sản?",
    options: [
    "Hình thái đặc biệt",
    "Mối liên hệ đặc biệt",
    "Trạng thái đặc biệt",
    "Hình thức đặc biệt"
    ],
    answer: 3
    },
    {
    question: "Yếu tố quyết định sự liên minh giữa giai cấp công nhân, giai cấp nông dân và tầng lớp trí thức là:",
    options: [
    "Do giai cấp công nhân mong muốn",
    "Do có cùng một kẻ thù là giai cấp tư sản",
    "Do có những lợi ích cơ bản thống nhất với nhau",
    "Do mục tiêu về chính trị của giai cấp công nhân"
    ],
    answer: 2
    },
    {
    question: "Trong thời kỳ quá độ lên chủ nghĩa xã hội, các nhà kinh điển của chủ nghĩa Mác - Lênin đã coi nhân tố quyết định nhất cho sự thắng lợi hoàn toàn của chủ nghĩa xã hội là:",
    options: [
    "Tính tất yếu chính trị của liên minh",
    "Tính tất yếu văn hóa của liên minh",
    "Tính tất yếu kinh tế của liên minh",
    "Tất cả các đáp án đều sai"
    ],
    answer: 2
    },
    {
    question: "Trong thời kỳ quá độ lên chủ nghĩa xã hội, hình thành liên minh giữa giai cấp công nhân với giai cấp nông dân và tầng lớp trí thức là do:",
    options: [
    "Do mong muốn của công nhân",
    "Yêu cầu của nông dân",
    "Yêu cầu của trí thức",
    "Do đòi hỏi khách quan của cả công nhân, nông dân và trí thức"
    ],
    answer: 3
    },
    {
    question: "Trong thời kỳ quá độ lên chủ nghĩa xã hội, yếu tố đã và đang từng bước thúc đẩy tăng cường khối liên minh giữa giai cấp công nhân với giai cấp nông dân, đội ngũ trí thức và các tầng lớp xã hội khác là:",
    options: [
    "Những biến đổi trong cơ cấu kinh tế",
    "Những biến đổi trong cơ cấu nghề nghiệp",
    "Những biến đổi trong cơ cấu giai cấp",
    "Những biến đổi trong cơ cấu dân cư"
    ],
    answer: 0
    },
    {
    question: "Trong thời kỳ quá độ lên chủ nghĩa xã hội, cần thực hiện khối liên minh giữa giai cấp công nhân với giai cấp, tầng lớp nào để tạo cơ sở chính trị - xã hội vững chắc cho khối đại đoàn kết toàn dân?",
    options: [
    "Giai cấp nông dân, đội ngũ doanh nhân",
    "Giai cấp nông dân, đội ngũ trí thức",
    "Giai cấp nông dân, sinh viên",
    "Giai cấp nông dân, tầng lớp tiểu chủ"
    ],
    answer: 1
    },
    {
    question: "Trong liên minh giai cấp, tầng lớp ở Việt Nam trong thời kỳ quá độ lên chủ nghĩa xã hội, giai cấp công nhân có vai trò:",
    options: [
    "Là giai cấp tiên phong",
    "Là giai cấp đi đầu",
    "Là giai cấp lãnh đạo",
    "Là giai cấp nòng cốt"
    ],
    answer: 2
    },
    {
    question: "Trong thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam hiện nay, đội ngũ trí thức là:",
    options: [
    "Lao động sáng tạo đặc biệt quan trọng",
    "Lao động sáng tạo cá nhân",
    "Lao động sáng tạo đỉnh cao",
    "Lao động có hàm lượng trí tuệ cao"
    ],
    answer: 0
    },
    {
    question: "Hiện nay, ở Việt Nam đội ngũ doanh nhân phát triển như thế nào?",
    options: [
    "Phát triển mạnh mẽ về số lượng, chất lượng với vai trò không ngừng tăng lên",
    "Phát triển nhanh về số lượng và quy mô với vai trò không ngừng tăng lên",
    "Phát triển mạnh về đội ngũ và chất lượng với vai trò không ngừng tăng lên",
    "Phát triển thần tốc về số lượng với vai trò không ngừng tăng lên"
    ],
    answer: 1
    },
    {
    question: "Nội dung liên minh giai cấp, tầng lớp trong thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam là:",
    options: [
    "Nội dung kinh tế",
    "Nội dung chính trị",
    "Nội dung văn hóa - xã hội",
    "Tất cả các đáp án đều đúng"
    ],
    answer: 3
    },
    {
    question: "Nội dung cơ bản quyết định nhất, là cơ sở vật chất - kỹ thuật của liên minh giai cấp, tầng lớp trong thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam hiện nay là:",
    options: [
    "Nội dung kinh tế của liên minh",
    "Nội dung chính trị của liên minh",
    "Nội dung văn hóa - xã hội của liên minh",
    "Tất cả các đáp án đều đúng"
    ],
    answer: 0
    },
    {
    question: "Đặc điểm cơ cấu xã hội - giai cấp trong thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam là:",
    options: [
    "Sự biến đổi cơ cấu xã hội - giai cấp vừa đảm bảo tính quy luật phổ biến vừa mang tính đặc thù của xã hội Việt Nam",
    "Trong sự biến đổi của cơ cấu xã hội - giai cấp, vị trí, vai trò của các giai cấp, tầng lớp xã hội ngày càng được khẳng định",
    "Sự biến đổi cơ cấu xã hội - giai cấp vừa đảm bảo tính quy luật phổ biến vừa mang tính đặc thù của xã hội Việt Nam; Trong sự biến đổi của cơ cấu xã hội - giai cấp, vị trí, vai trò của các giai cấp, tầng lớp xã hội ngày càng được khẳng định",
    "Tất cả các đáp án đều sai"
    ],
    answer: 2
    },
    {
        question: "Ở nước ta, nội dung chính trị của liên minh thể hiện:",
        options: [
          "Thể hiện ở việc giữ vững quan điểm chính trị - tư tưởng của giai cấp công nhân, đồng thời giữ vững vai trò lãnh đạo của Đảng Cộng sản Việt Nam đối với khối liên minh và đối với toàn xã hội…",
          "Thể hiện ở việc giữ vững tư tưởng chính trị - tư tưởng của giai cấp công nhân, đồng thời giữ vững vai trò lãnh đạo của Đảng Cộng sản Việt Nam đối với khối liên minh và đối với toàn xã hội…",
          "Thể hiện ở việc giữ vững hệ tư tưởng chính trị - tư tưởng của giai cấp công nhân, đồng thời giữ vững vai trò lãnh đạo của Đảng Cộng sản Việt Nam đối với khối liên minh và đối với toàn xã hội…",
          "Thể hiện ở việc giữ vững lập trường chính trị - tư tưởng của giai cấp công nhân, đồng thời giữ vững vai trò lãnh đạo của Đảng Cộng sản Việt Nam đối với khối liên minh và đối với toàn xã hội…"
        ],
        answer: 3
      },
      {
        question: "Trong các nội dung của liên minh giai cấp, tầng lớp ở Việt Nam trong thời kỳ quá độ lên chủ nghĩa xã hội, nội dung nào được coi là nội dung cơ bản, lâu dài tạo điều kiện cho liên minh giai cấp, tầng lớp phát triển bền vững?",
        options: [
          "Nội dung kinh tế",
          "Nội dung chính trị",
          "Nội dung văn hóa - xã hội",
          "Nội dung quốc phòng và an ninh"
        ],
        answer: 2
      },
      {
        question: "Sự biến đổi … tất yếu sẽ ảnh hưởng đến sự biến đổi của các cơ cấu xã hội khác và tác động đến sự biến đổi của toàn bộ cơ cấu xã hội.",
        options: [
          "cơ cấu xã hội giai cấp",
          "cơ cấu xã hội nghề nghiệp",
          "cơ cấu xã hội - kinh tế",
          "cơ cấu xã hội - dân tộc"
        ],
        answer: 0
      },
      {
        question: "Cơ cấu xã hội - giai cấp biến đổi trong mối quan hệ vừa … vừa …, từng bước xóa bỏ bất bình đẳng xã hội dẫn đến sự xích lại gần nhau.",
        options: [
          "mâu thuẫn…liên minh",
          "đấu tranh…hợp tác",
          "đấu tranh...liên minh",
          "đấu tranh…liên hiệp"
        ],
        answer: 2
      },
      {
        question: "V.I.Lênin cũng khẳng định … là vấn đề mang tính nguyên tắc để đảm bảo cho thắng lợi của cuộc cách mạng xã hội chủ nghĩa Tháng Mười Nga năm 1917.",
        options: [
          "liên minh công, nông",
          "liên kết công, nông",
          "đoàn kết",
          "gắn kết công, nông"
        ],
        answer: 0
      },
      {
        question: "Nguyên tắc cao nhất của chuyên chính là duy trì khối … giữa giai cấp vô sản và nông dân để giai cấp vô sản có thể giữ được vai trò lãnh đạo và chính quyền nhà nước.",
        options: [
          "liên kết",
          "đoàn kết",
          "hợp tác",
          "liên minh"
        ],
        answer: 3
      },
      {
        question: "C.Mác và Ph.Ăngghen cho rằng, cách mạng … phải tiến hành triệt để.",
        options: [
          "vô sản",
          "xã hội chủ nghĩa",
          "chủ nghĩa xã hội",
          "chuyên chính vô sản"
        ],
        answer: 1
      },
      {
        question: "Trước sự liên minh của các …, giai cấp vô sản và giới kỹ thuật, không một thế lực đen tối nào đứng vững được.",
        options: [
          "đại biểu khoa học",
          "nhà khoa học",
          "chuyên gia khoa học",
          "nhà nghiên cứu khoa học"
        ],
        answer: 0
      },
      {
        question: "Giai cấp nông dân cùng với nông nghiệp, nông thôn có vị trí chiến lược trong sự nghiệp … nông nghiệp, nông thôn gắn với xây dựng nông thôn mới, góp phần xây dựng và bảo vệ Tổ quốc.",
        options: [
          "đổi mới",
          "phát triển",
          "xây dựng",
          "công nghiệp hóa, hiện đại hóa"
        ],
        answer: 3
      },
      {
        question: "Xây dựng và thực hiện hệ thống chính sách xã hội tổng thể nhằm tạo sự biến đổi tích cực cơ cấu xã hội, nhất là các chính sách liên quan đến …",
        options: [
          "cơ cấu xã hội giai cấp",
          "cơ cấu xã hội - kinh tế",
          "cơ cấu xã hội - dân tộc",
          "Tất cả các đáp án đều sai"
        ],
        answer: 0
      },
    {
        question: "Dân tộc được hiểu theo mấy nghĩa cơ bản:",
        options: ["Một", "Hai", "Ba", "Bốn"],
        answer: 1
      },
      {
        question: "Khái niệm dân tộc được hiểu theo nghĩa:",
        options: ["Nghĩa rộng", "Nghĩa hẹp", "Nghĩa chung nhất", "Nghĩa rộng; nghĩa hẹp"],
        answer: 3
      },
      {
        question: "Dân tộc hay quốc gia dân tộc có mấy đặc trưng cơ bản?",
        options: ["2 đặc trưng", "3 đặc trưng", "4 đặc trưng", "5 đặc trưng"],
        answer: 3
      },
      {
        question: "Dân tộc - tộc người có những đặc trưng cơ bản nào dưới đây?",
        options: ["Cộng đồng về ngôn ngữ", "Cộng đồng về văn hóa", "Ý thức tự giác tộc người", "Tất cả các đáp án đều đúng"],
        answer: 3
      },
      {
        question: "Các dân tộc ở Việt Nam phân bố chủ yếu ở địa bàn có vị trí chiến lược quan trọng là:",
        options: ["Miền Bắc", "Miền Trung", "Miền Nam", "Thiểu số"],
        answer: 3
      },
      {
        question: "Đối với các Đảng Cộng sản trên thế giới, Cương lĩnh dân tộc của chủ nghĩa Mác - Lênin là:",
        options: ["Cơ sở lý thuyết quan trọng", "Cơ sở thực tiễn quan trọng", "Vừa là cơ sở lý luận vừa là cơ sở thực tiễn quan trọng", "Là cơ sở lý luận quan trọng"],
        answer: 3
      },
      {
        question: "Dân tộc ở Việt Nam có bao nhiêu đặc điểm cơ bản?",
        options: ["4 đặc điểm", "5 đặc điểm", "6 đặc điểm", "7 đặc điểm"],
        answer: 2
      },
      {
        question: "Tính chất chính trị của tôn giáo chỉ xuất hiện khi nào?",
        options: ["Khi xã hội chưa phân chia giai cấp", "Khi xã hội có áp bức giai cấp", "Khi xã hội đã phân chia giai cấp", "Khi xã hội có mâu thuẫn giai cấp"],
        answer: 2
      },
      {
        question: "Có bao nhiêu nguyên tắc giải quyết vấn đề tôn giáo trong thời kỳ quá độ lên chủ nghĩa xã hội?",
        options: ["3 nguyên tắc", "4 nguyên tắc", "5 nguyên tắc", "6 nguyên tắc"],
        answer: 1
      },
      {
        question: "Tôn giáo ở Việt Nam có mấy đặc điểm cơ bản?",
        options: ["3 đặc điểm", "4 đặc điểm", "6 đặc điểm", "7 đặc điểm"],
        answer: 2
      },
      {
        question: "Nội dung cốt lõi của công tác tôn giáo là:",
        options: ["Vận động quần chúng", "Vận động nhân dân", "Vận động đồng bào", "Vận động các giai cấp, tầng lớp"],
        answer: 0
      },
      {
        question: "Hàng ngũ chức sắc các tôn giáo có vai trò, vị trí như thế nào trong Giáo hội?",
        options: ["Quan trọng", "Đặc biệt", "To lớn", "Rất quan trọng"],
        answer: 0
      },
      {
        question: "Giữa chủ nghĩa Mác - Lênin và hệ tư tưởng tôn giáo khác nhau ở điểm nào?",
        options: ["Khác nhau về thế giới quan", "Khác nhau về nhân sinh quan", "Khác nhau ở con đường mưu cầu hạnh phúc cho nhân dân", "Tất cả các đáp án đều đúng"],
        answer: 3
      },
      {
        question: "Quan hệ dân tộc và tôn giáo ở Việt Nam có bao nhiêu đặc điểm cơ bản?",
        options: ["3 đặc điểm", "4 đặc điểm", "5 đặc điểm", "6 đặc điểm"],
        answer: 0
      },
      {
        question: "Chính sách dân tộc ở Việt Nam hiện nay tập trung ở mấy nội dung cơ bản?",
        options: ["4 nội dung", "5 nội dung", "6 nội dung", "7 nội dung"],
        answer: 1
      },
      {
        question: "Các thế lực thù địch thường xuyên lợi dụng vấn đề dân tộc và vấn đề tôn giáo nhằm thực hiện “diễn biến hòa bình”, tập trung ở mấy khu vực trọng điểm?",
        options: ["2 khu vực", "3 khu vực", "4 khu vực", "5 khu vực"],
        answer: 2
      },
      {
        question: "Công tác tôn giáo là trách nhiệm của tổ chức nào?",
        options: ["Đảng Cộng sản", "Hệ thống chính trị", "Nhà nước xã hội chủ nghĩa", "Mặt trận Tổ quốc"],
        answer: 1
      },
      {
        question: "Có bao nhiêu định hướng giải quyết mối quan hệ dân tộc và tôn giáo ở Việt Nam hiện nay?",
        options: ["2 định hướng", "3 định hướng", "4 định hướng", "5 định hướng"],
        answer: 1
      },
      {
        question: "Dân tộc - tộc người có những đặc trưng cơ bản là:",
        options: ["Cộng đồng về ngôn ngữ", "Cộng đồng về văn hóa", "Ý thức tự giác tộc người", "Tất cả các đáp án đều đúng"],
        answer: 3
      },
      {
        question: "Nội dung Cương lĩnh dân tộc của chủ nghĩa Mác - Lênin gồm:",
        options: ["Các dân tộc hoàn toàn bình đẳng, các dân tộc được quyền tự quyết, liên hiệp công nhân tất cả các dân tộc", "Các dân tộc hoàn toàn bình đẳng, các dân tộc được quyền tự quyết", "Liên hiệp công nhân tất cả các dân tộc", "Tất cả các đáp án đều sai"],
        answer: 0
      },
      {
        question: "Một trong những đặc điểm nổi bật dân tộc Việt Nam là:",
        options: ["Có sự chênh lệch về số dân giữa các tộc người", "Không có sự chênh lệch về số dân giữa các tộc người", "Các dân tộc ở Việt Nam có trình độ phát triển đồng đều", "Các dân tộc ở Việt Nam có trình độ phát triển không đều"],
        answer: 0
      },
      {
        question: "Nội dung nào trong Cương lĩnh dân tộc của chủ nghĩa Mác - Lênin vừa là nội dung chủ yếu, vừa là giải pháp quan trọng để liên kết các nội dung của Cương lĩnh dân tộc thành một chỉnh thể?",
        options: ["Các dân tộc hoàn toàn bình đẳng", "Các dân tộc được quyền tự quyết", "Liên hiệp công nhân tất cả các dân tộc", "Tất cả các đáp án đều sai"],
        answer: 2
      },
      {
        question: "Một trong những đặc điểm dân tộc ở Việt Nam là:",
        options: ["Các dân tộc cư trú xen kẽ nhau", "Các dân tộc cư trú đan xen vào nhau", "Các dân tộc cư trú hòa lẫn vào nhau", "Các dân tộc cư trú đan cài vào nhau"],
        answer: 0
      },
      {
        question: "Mỗi dân tộc ở Việt Nam có điểm gì riêng?",
        options: ["Phong tục tập quán", "Đời sống tinh thần", "Bản sắc văn hóa", "Văn hóa đời sống"],
        answer: 2
      },
      {
        question: "Chính sách dân tộc cơ bản của Đảng và Nhà nước ta hiện nay được thể hiện cụ thể ở những nội dung nào sau đây?",
        options: ["Về chính trị", "Về kinh tế", "Về an ninh quốc phòng", "Về chính trị, về kinh tế, về văn hóa, xã hội, về an ninh quốc phòng"],
        answer: 3
      },
      {
        question: "Chủ nghĩa Mác - Lênin có quan điểm như thế nào về bản chất của tôn giáo?",
        options: ["Tôn giáo là một hiện tượng xã hội - văn hóa do con người sáng tạo ra", "Tôn giáo do tự nhiên tạo ra", "Tôn giáo là một hiện tượng tự nhiên", "Tất cả các đáp án đều sai"],
        answer: 0
      },
      {
        question: "Theo quan điểm của chủ nghĩa Mác - Lênin, nhân tố quyết định sự tồn tại và phát triển của các hình thái ý thức xã hội, trong đó có tôn giáo là:",
        options: ["Đời sống vật chất, các quan hệ kinh tế", "Nhu cầu vật chất, các quan hệ kinh tế", "Sản xuất vật chất, các quan hệ kinh tế", "Mức thụ hưởng vật chất, các quan hệ kinh tế"],
        answer: 2
      },
      {
        question: "Hãy chọn đáp án đúng về tín ngưỡng và tôn giáo:",
        options: ["Tôn giáo và tín ngưỡng đồng nhất", "Tôn giáo và tín ngưỡng không đồng nhất, nhưng có giao thoa nhất định", "Tôn giáo và tín ngưỡng không có giao thoa", "Tất cả các đáp án đều sai"],
        answer: 1
      },
      {
        question: "Theo quan điểm của chủ nghĩa Mác - Lênin, mê tín dị đoan là:",
        options: [
          "Niềm tin của con người vào các lực lượng siêu nhiên, thần thánh đến mức độ mê muội, cuồng tín, dẫn đến những hành vi cực đoan, sai lệch quá mức, trái với các giá trị văn hóa, đạo đức, pháp luật",
          "Gây tổn hại cho cá nhân, xã hội và cộng đồng",
          "Không gây tổn hại cho cá nhân, xã hội và cộng đồng",
          "Niềm tin của con người vào các lực lượng siêu nhiên, thần thánh đến mức độ mê muội, cuồng tín, dẫn đến những hành vi cực đoan, sai lệch quá mức, trái với các giá trị văn hóa, đạo đức, pháp luật; Gây tổn hại cho cá nhân, xã hội và cộng đồng"
        ],
        answer: 3
      },
      {
        question: "Tôn giáo có nguồn gốc gì?",
        options: ["Nguồn gốc tự nhiên, kinh tế - xã hội", "Nguồn gốc nhận thức", "Nguồn gốc tâm lý", "Tất cả các đáp án đều đúng"],
        answer: 3
      },
      {
        question: "Tôn giáo có tính chất gì?",
        options: ["Tính lịch sử", "Tính quần chúng", "Tính chính trị", "Tất cả các đáp án đều đúng"],
        answer: 3
      },
    {
        question: "Tính lịch sử của tôn giáo, tính quần chúng của tôn giáo và tính chính trị của tôn giáo thuộc nội dung nào?",
        options: ["Nguồn gốc của tôn giáo", "Tính chất của tôn giáo", "Đặc điểm của tôn giáo", "Tất cả các đáp án đều sai"],
        answer: 1
      },
      {
        question: "Tôn giáo là sản phẩm của những điều kiện kinh tế - xã hội, phản ánh lợi ích, nguyện vọng của các giai cấp khác nhau trong cuộc đấu tranh giai cấp, đấu tranh dân tộc, vì vậy:",
        options: ["Tôn giáo mang tính quần chúng", "Tôn giáo không có tính lịch sử", "Tôn giáo mang tính chính trị", "Tôn giáo không mang tính quần chúng"],
        answer: 2
      },
      {
        question: "Một trong những nguyên tắc giải quyết vấn đề tôn giáo trong thời kỳ quá độ lên chủ nghĩa xã hội là:",
        options: [
          "Phân biệt hai mặt chính trị và tư tưởng; tín ngưỡng, tôn giáo và lợi dụng tín ngưỡng, tôn giáo trong quá trình giải quyết vấn đề tôn giáo",
          "Không phân biệt hai mặt chính trị và tư tưởng; tín ngưỡng, tôn giáo và lợi dụng tín ngưỡng, tôn giáo trong quá trình giải quyết vấn đề tôn giáo",
          "Chỉ phân biệt mặt chính trị",
          "Tất cả các đáp án đều sai"
        ],
        answer: 0
      },
      {
        question: "Nội dung: Cần có quan điểm lịch sử cụ thể trong giải quyết vấn đề tín ngưỡng, tôn giáo thuộc một trong những:",
        options: ["Tính chất tôn giáo", "Nguyên tắc giải quyết vấn đề tôn giáo trong thời kỳ quá độ lên chủ nghĩa xã hội", "Nguồn gốc tôn giáo", "Tất cả các đáp án đều sai"],
        answer: 1
      },
      {
        question: "Tôn giáo ở Việt Nam đa dạng, đan xen, chung sống hòa bình và không có xung đột, chiến tranh tôn giáo là một trong những:",
        options: ["Nguồn gốc tôn giáo", "Nguyên tắc giải quyết tôn giáo", "Đặc điểm tôn giáo ở Việt Nam", "Đặc trưng tôn giáo ở Việt Nam"],
        answer: 2
      },
      {
        question: "Trong quan điểm, chính sách của Đảng và Nhà nước Việt Nam, tín ngưỡng, tôn giáo là:",
        options: [
          "Nhu cầu vật chất",
          "Nhu cầu tinh thần của một bộ phận nhân dân, đang và sẽ tồn tại cùng dân tộc trong quá trình xây dựng chủ nghĩa xã hội ở nước ta",
          "Nhu cầu tinh thần của một bộ phận nhân dân không tồn tại trong quá trình xây dựng chủ nghĩa xã hội ở nước ta",
          "Tất cả đáp án đều sai"
        ],
        answer: 1
      },
      {
        question: "Đảng, Nhà nước thực hiện nhất quán chính sách đại đoàn kết dân tộc, nghĩa là:",
        options: [
          "Chỉ đoàn kết đồng bào theo tôn giáo",
          "Chỉ đoàn kết đồng bào không theo tôn giáo",
          "Không có đáp án đúng",
          "Đoàn kết đồng bào theo các tôn giáo khác nhau; đoàn kết đồng bào theo tôn giáo và đồng bào không theo tôn giáo"
        ],
        answer: 3
      },
      {
        question: "Quan hệ dân tộc và tôn giáo được biểu hiện dưới:",
        options: ["Nhiều cấp độ, hình thức", "Phạm vi khác nhau", "Mức độ, phạm vi", "Nhiều cấp độ, hình thức; Phạm vi khác nhau"],
        answer: 3
      },
      {
        question: "Việt Nam là một quốc gia đa dân tộc, đa tôn giáo; quan hệ dân tộc và tôn giáo được thiết lập và củng cố trên cơ sở:",
        options: [
          "Cộng đồng quốc gia - dân tộc thống nhất",
          "Cuộc đấu tranh giữa lực lượng sản xuất và quan hệ sản xuất",
          "Cuộc đấu tranh giữa cơ sở hạ tầng và kiến trúc thượng tầng",
          "Tất cả các đáp án đều đúng"
        ],
        answer: 0
      },
      {
        question: "Quan hệ dân tộc và tôn giáo ở Việt Nam chịu sự chi phối mạnh mẽ bởi:",
        options: ["Thói quen", "Tín ngưỡng truyền thống", "Biến đổi của lịch sử", "Tất cả các đáp án đều sai"],
        answer: 1
      },
      {
        question: "Các hiện tượng tôn giáo mới có xu hướng phát triển mạnh làm ảnh hưởng đến:",
        options: ["Đời sống cộng đồng", "Khối đại đoàn kết toàn dân tộc", "Trật tự an toàn xã hội", "Đời sống cộng đồng; Khối đại đoàn kết toàn dân tộc"],
        answer: 3
      },
      {
        question: "Tăng cường mối quan hệ tốt đẹp giữa dân tộc và tôn giáo, củng cố khối đại đoàn kết toàn dân tộc và đoàn kết tôn giáo là:",
        options: [
          "Vấn đề chiến lược, cơ bản, lâu dài",
          "Cấp bách của cách mạng Việt Nam",
          "Vấn đề chiến lược, cơ bản, lâu dài; Cấp bách của cách mạng Việt Nam",
          "Tất cả các đáp án đều sai"
        ],
        answer: 2
      },
      {
        question: "Một trong những khu vực trọng điểm các thế lực thù địch thường xuyên lợi dụng vấn đề dân tộc và vấn đề tôn giáo nhằm thực hiện “diễn biến hòa bình” là:",
        options: ["Bắc Trung Bộ", "Tây Bắc", "Nam Trung Bộ", "Tây Bắc, Nam Trung Bộ"],
        answer: 1
      },
      {
        question: "Một trong những khu vực trọng điểm các thế lực thù địch thường xuyên lợi dụng vấn đề dân tộc và vấn đề tôn giáo nhằm thực hiện “diễn biến hòa bình” là:",
        options: ["Tây Nam Bộ", "Bắc Trung Bộ", "Tây Nguyên", "Không có đáp án đúng"],
        answer: 2
      },
      {
        question: "Theo quan điểm của chủ nghĩa Mác - Lênin, tôn trọng tự do, tín ngưỡng cũng chính là:",
        options: [
          "Tôn trọng quyền công dân, thể hiện bản chất ưu việt của chế độ xã hội chủ nghĩa",
          "Tôn trọng quyền trẻ em, thể hiện bản chất ưu việt của chế độ xã hội chủ nghĩa",
          "Tôn trọng quyền bình đẳng giới, thể hiện bản chất ưu việt của chế độ xã hội chủ nghĩa",
          "Tôn trọng quyền con người, thể hiện bản chất ưu việt của chế độ xã hội chủ nghĩa"
        ],
        answer: 3
      },
      {
        question: "Quan điểm của chủ nghĩa Mác - Lênin cho rằng, trong xã hội công xã nguyên thủy, tín ngưỡng, tôn giáo chỉ biểu hiện thuần túy về:",
        options: ["Tư tưởng", "Tinh thần", "Ý thức", "Nhận thức"],
        answer: 0
      },
      {
        question: "Định hướng giải quyết mối quan hệ dân tộc và tôn giáo ở Việt Nam hiện nay là:",
        options: [
          "Tăng cường mối quan hệ tốt đẹp giữa dân tộc và tôn giáo, củng cố khối đại đoàn kết toàn dân tộc và đoàn kết tôn giáo là vấn đề chiến lược, cơ bản, lâu dài và cấp bách của cách mạng Việt Nam",
          "Giải quyết mối quan hệ dân tộc và tôn giáo phải đặt trong mối quan hệ với cộng đồng quốc gia - dân tộc thống nhất, theo định hướng xã hội chủ nghĩa",
          "Giải quyết mối quan hệ dân tộc và tôn giáo phải bảo đảm quyền tự do tín ngưỡng, tôn giáo của nhân dân, quyền của các dân tộc thiểu số, đồng thời kiên quyết đấu tranh chống lợi dụng vấn đề dân tộc, tôn giáo vào mục đích chính trị",
          "Tất cả các đáp án đều đúng"
        ],
        answer: 3
      },
      {
        question: "“Dân tộc - …… là cộng đồng người được hình thành lâu dài trong lịch sử và có ba đặc trưng cơ bản: cộng đồng về ngôn ngữ; cộng đồng về văn hóa và ý thức tự giác tộc người”. Từ cần điền là:",
        options: ["quốc gia", "thiểu số", "tộc người", "Tất cả các đáp án đều sai"],
        answer: 2
      },
      {
        question: "“Cộng đồng dân cư muốn………để hình thành cộng đồng……….độc lập”. Hãy chọn cụm từ thích hợp:",
        options: ["nhập vào….tộc người", "tách ra….dân tộc", "liên hiệp lại….dân tộc", "Tất cả các đáp án đều sai"],
        answer: 1
      },
      {
        question: "“Vấn đề dân tộc và đoàn kết dân tộc là vấn đề ………………. đồng thời cũng là vấn đề cấp bách hiện nay của cách mạng Việt Nam”.",
        options: ["sách lược, cơ bản, trước mắt", "chiến lược, chủ yếu, lâu dài", "chiến lược, cơ bản, lâu dài", "sách lược, chủ yếu, trước mắt"],
        answer: 2
      },
      {
        question: "“Các ……… trong từng quốc gia, thậm chí các dân tộc ở nhiều quốc gia muốn ……… với nhau”.",
        options: ["dân tộc….tách ra", "tộc người….nhập vào", "dân tộc….liên hiệp lại", "Tất cả đáp án trên đều sai"],
        answer: 2
      },
      {
        question: "“Cương lĩnh dân tộc của chủ nghĩa Mác - Lênin là …………. quan trọng để các Đảng Cộng sản vận dụng thực hiện chính sách dân tộc trong quá trình đấu tranh giành độc lập dân tộc và xây dựng chủ nghĩa xã hội”.",
        options: ["nền tảng lý luận", "cơ sở lý luận", "nền tảng lý thuyết", "nguồn gốc lý luận"],
        answer: 1
      },
      {
        question: "“Hai xu hướng khách quan của sự phát triển dân tộc có ……………. với nhau trong tiến trình phát triển của mỗi quốc gia và của toàn nhân loại”.",
        options: ["sự thống nhất biện chứng", "mối quan hệ mật thiết", "mối quan hệ tác động qua lại", "sự thống nhất tuyệt đối"],
        answer: 0
      },
      {
        question: "Việt Nam “có sự ………… về số dân giữa các ……..”.",
        options: ["khác biệt….dân tộc", "khác nhau….tộc người", "cách biệt….dân tộc", "chênh lệch….tộc người"],
        answer: 3
      },
      {
        question: "“Các dân tộc Việt Nam có truyền thống ……., gắn bó lâu đời trong cộng đồng …………..”.",
        options: ["yêu nước….dân tộc - tộc người", "đoàn kết….dân tộc - quốc gia", "cố kết cộng đồng….dân tộc - tộc người", "đấu tranh anh dũng….quốc gia"],
        answer: 1
      },
      {
        question: "“Tăng cường công tác………….. đối với các tôn giáo và đấu tranh với hoạt động ……….. gây phương hại đến lợi ích Tổ quốc và dân tộc”.",
        options: [
          "quản lý nhà nước….đội lốt tôn giáo",
          "quản lý….chia rẽ tôn giáo",
          "kiểm soát nhà nước…..kích động tôn giáo",
          "quản lý nhà nước….lợi dụng tôn giáo"
        ],
        answer: 3
      },
      {
        question: "Quan hệ dân tộc và tôn giáo ở Việt Nam chịu sự chi phối mạnh mẽ bởi ...............",
        options: ["văn hóa truyền thống", "tôn giáo truyền thống", "đạo đức truyền thống", "tín ngưỡng truyền thống"],
        answer: 3
      },
      {
        question: "“Giải quyết mối quan hệ dân tộc và tôn giáo phải đặt trong mối .............. với cộng đồng quốc gia - dân tộc thống nhất, theo ........... xã hội chủ nghĩa”.",
        options: ["quan hệ....định hướng", "liên hệ....con đường", "liên lạc.....mục tiêu", "gắn kết....định hướng"],
        answer: 0
      },
      {
        question: "“Khắc phục dần những ảnh hưởng ………… của tôn giáo phải gắn liền với quá trình ……………, xây dựng xã hội mới”.",
        options: ["tích cực….cải cách xã hội cũ", "xấu…..cải biến xã hội cũ", "tiêu cực….cải tạo xã hội cũ", "Tất cả các đáp án đều sai"],
        answer: 2
      },
    {
    question: "Gia đình được hình thành dựa trên những mối quan hệ cơ bản nào?",
    options: ["Quan hệ hôn nhân (vợ và chồng)", "Quan hệ huyết thống (cha mẹ và con cái...)", "Quan hệ xã hội", "Quan hệ hôn nhân và quan hệ huyết thống"],
    answer: 3
    },
    {
    question: "Quan hệ được coi là cơ sở, nền tảng hình thành nên các mối quan hệ khác trong gia đình, là cơ sở pháp lý cho sự tồn tại của mỗi gia đình là:",
    options: ["Quan hệ huyết thống", "Quan hệ nuôi dưỡng", "Quan hệ hôn nhân", "Quan hệ cá nhân"],
    answer: 2
    },
    {
    question: "Quan hệ cơ bản nhất trong gia đình là:",
    options: ["Quan hệ hôn nhân", "Quan hệ hôn nhân và huyết thống", "Quan hệ quần tụ trong một không gian sinh tồn", "Quan hệ nuôi dưỡng"],
    answer: 1
    },
    {
    question: "Tác phẩm “Nguồn gốc của gia đình, của chế độ tư hữu và của Nhà nước” là của ai?",
    options: ["C.Mác", "C.Mác & Ph.Ăng ghen", "Ph.Ăng ghen", "V.I. Lênin"],
    answer: 2
    },
    {
    question: "Chức năng đặc thù của gia đình là:",
    options: ["Tái sản xuất ra con người", "Kinh tế và tổ chức tiêu dùng", "Nuôi dưỡng, giáo dục gia đình", "Thoả mãn nhu cầu tâm sinh lý, duy trì tình cảm gia đình"],
    answer: 0
    },
    {
    question: "Cơ sở kinh tế - xã hội để xây dựng gia đình trong thời kỳ quá độ lên chủ nghĩa xã hội là:",
    options: ["Xoá bỏ chế độ tư hữu, xác lập chế độ công hữu về tư liệu sản xuất", "Phát triển kinh tế - xã hội", "Nhà nước xã hội chủ nghĩa ban hành và thực hiện luật Hôn nhân và nâng cao trình độ văn hoá và dân trí cho mọi người dân", "Tất cả các đáp án đều sai"],
    answer: 0
    },
    {
    question: "Cơ sở văn hóa để xây dựng gia đình trong thời kỳ quá độ lên chủ nghĩa xã hội là:",
    options: ["Nâng cao trình độ văn hoá và dân trí cho mọi người dân", "Xoá bỏ chế độ tư hữu, xác lập chế độ công hữu về tư liệu sản xuất", "Thiết lập chính quyền nhà nước của giai cấp công nhân và nhân dân lao động, nhà nước xã hội chủ nghĩa", "Nhà nước xã hội chủ nghĩa ban hành và thực hiện luật Hôn nhân và gia đình cùng với hệ thống chính sách xã hội đảm bảo lợi ích của công dân"],
    answer: 0
    },
    {
    question: "Sự biến đổi của gia đình Việt Nam trong thời kỳ quá độ lên chủ nghĩa xã hội:",
    options: ["Được coi là “gia đình quá độ”", "Gia đình biến đổi", "Gia đình “tiếp biến”", "Gia đình tiếp nối"],
    answer: 0
    },
    {
    question: "Cơ sở xây dựng gia đình trong thời kỳ quá độ lên chủ nghĩa xã hội là:",
    options: ["Cơ sở kinh tế - xã hội", "Cơ sở chính trị - xã hội", "Cơ sở văn hóa và hôn nhân tự nguyện", "Tất cả các đáp án đều đúng"],
    answer: 3
    },
    {
    question: "Chức năng thỏa mãn nhu cầu tâm sinh lý, duy trì tình cảm gia đình là:",
    options: ["Chức năng phổ biến của gia đình", "Chức năng thường xuyên của gia đình", "Chức năng không thường xuyên của gia đình", "Chức năng không phổ biến của gia đình"],
    answer: 1
    },
    {
    question: "Nội dung cơ bản và trực tiếp để xây dựng gia đình ở Việt Nam hiện nay là:",
    options: ["Phát triển kinh tế - xã hội", "Nâng cao trình độ dân trí cho nhân dân lao động", "Xây dựng gia đình no ấm, bình đẳng, tiến bộ và hạnh phúc", "Giải phóng người phụ nữ"],
    answer: 2
    },
    {
    question: "Có bao nhiêu phương hướng cơ bản xây dựng và phát triển gia đình Việt Nam trong thời kỳ quá độ lên chủ nghĩa xã hội?",
    options: ["3 phương hướng", "4 phương hướng", "5 phương hướng", "6 phương hướng"],
    answer: 1
    },
    {
    question: "Theo quan điểm của chủ nghĩa Mác - Lênin, gia đình là:",
    options: ["Là một hình thức cộng đồng xã hội đặc biệt", "Được hình thành, duy trì và củng cố chủ yếu dựa trên cơ sở hôn nhân, quan hệ huyết thống và quan hệ nuôi dưỡng", "Cùng với những quy định về về quyền và nghĩa vụ của các thành viên trong gia đình.", "Tất cả các đáp án đều đúng"],
    answer: 3
    },
    {
    question: "Vị trí của gia đình trong xã hội:",
    options: ["Gia đình là tổ ấm, mang lại các giá trị hạnh phúc, sự hài hòa trong đời sống cá nhân của mỗi thành viên; Gia đình là cầu nối giữa cá nhân với xã hội", "Gia đình là tế bào của xã hội; Gia đình là tổ ấm, mang lại các giá trị hạnh phúc, sự hài hòa trong đời sống cá nhân của mỗi thành viên; Gia đình là cầu nối giữa cá nhân với xã hội", "Gia đình là tế bào của xã hội; Gia đình là tổ ấm; Gia đình là cầu nối giữa cá nhân với xã hội", "Tất cả các đáp án đều sai"],
    answer: 1
    },
    {
    question: "Chọn từ thích hợp điền vào chỗ trống trong câu sau: “gia đình tham gia…………vào quá trình sản xuất và tái sản xuất ra tư liệu sản xuất và tư liệu tiêu dùng”.",
    options: ["trực tiếp", "gián tiếp", "từ đầu", "liên tục"],
    answer: 0
    },
    {
    question: "Hãy điền vào chỗ trống trong câu sau: “quan tâm xây dựng quan hệ xã hội,.................. bình đẳng, hạnh phúc là vấn đề hết sức............ trong cách mạng xã hội chủ nghĩa”.",
    options: [
    "quan hệ gia đình...quan trọng",
    "quan hệ tập thể...cần thiết",
    "quan hệ cá nhân...cấp thiết",
    "quan hệ dân tộc...cấp bách"
    ],
    answer: 0
    },
    {
    question: "Cơ sở chính trị - xã hội để xây dựng gia đình trong thời kỳ quá độ lên chủ nghĩa xã hội là:",
    options: [
    "Xoá bỏ chế độ tư hữu, xác lập chế độ công hữu về tư liệu sản xuất",
    "Thiết lập chính quyền nhà nước của giai cấp công nhân và nhân dân lao động, nhà nước xã hội chủ nghĩa",
    "Nhà nước xã hội chủ nghĩa ban hành và thực hiện luật Hôn nhân và gia đình cùng với hệ thống chính sách xã hội đảm bảo lợi ích của công dân",
    "Tất cả các đáp án đều đúng"
    ],
    answer: 2
    },
    {
    question: "Chế độ hôn nhân tiến bộ bao gồm:",
    options: [
    "Hôn nhân tự nguyện",
    "Hôn nhân một vợ một chồng, vợ chồng bình đẳng",
    "Hôn nhân được đảm bảo về pháp lý",
    "Tất cả các đáp án  đều đúng"
    ],
    answer: 3
    },
    {
    question: "Hôn nhân tự nguyện, tiến bộ là hôn nhân được xây dựng chủ yếu dựa trên cơ sở:",
    options: [
    "Quyền tự do kết hôn và ly hôn",
    "Tình cảm nam - nữ",
    "Kinh tế - xã hội xã hội chủ nghĩa",
    "Quyền tự do kết hôn và ly hôn; Tình cảm nam - nữ"
    ],
    answer: 3
    },
    {
    question: "Sự biến đổi trong việc thực hiện chức năng tái sản xuất ra con người của gia đình Việt Nam trong thời kỳ quá độ lên chủ nghĩa xã hội là:",
    options: [
    "Hiện nay, việc sinh con được các gia đình tiến hành một cách chủ động, tự giác",
    "Thông điệp mới trong kế hoạch hóa gia đình là mỗi cặp vợ chồng nên sinh đủ hai con",
    "Trong gia đình hiện đại sự bền vững của hôn nhân phụ thuộc vào nhiều yếu tố tâm lý, tình cảm, kinh tế chứ không chỉ là yếu tố có con hay không có con",
    "Tất cả các đáp án đều sai"
    ],
    answer: 0
    },
    {
    question: "Sự biến đổi trong việc thực hiện chức năng kinh tế và tổ chức tiêu dùng của gia đình Việt Nam trong thời kỳ quá độ lên chủ nghĩa xã hội là:",
    options: [
    "Từ kinh tế tự cấp tự túc thành kinh tế hàng hóa",
    "Từ đơn vị kinh tế mà đặc trưng mà sản xuất hàng hóa đáp ứng nhu cấu của thị trường quốc gia thành tổ chức kinh tế của nền kinh tế thị trường hiện đại đáp ứng nhu cầu của toàn cầu",
    "Kinh tế gia đình phần lớn có quy mô nhỏ, lao động ít và tự sản xuất là chính",
    "Tất cả các đáp án đều đúng"
    ],
    answer: 3
    },
    {
    question: "Sự biến đổi trong việc thực hiện chức năng giáo dục (xã hội hóa) của gia đình Việt Nam trong thời kỳ quá độ lên chủ nghĩa xã hội là:",
    options: [
    "Giáo dục xã hội bao trùm lên lên giáo dục gia đình",
    "Giáo dục của xã hội mới tiếp tục nhấn mạnh sự hy sinh của cá nhân cho cộng đồng",
    "Vai trò giáo dục của các chủ thể trong gia đình có xu hướng giảm",
    "Tất cả các đáp án đều đúng"
    ],
    answer: 3
    },
    {
    question: "Sự biến đổi trong việc thực hiện chức năng thỏa mãn nhu cầu tâm sinh lý, duy trì tình cảm của gia đình Việt Nam trong thời kỳ quá độ lên chủ nghĩa xã hội là:",
    options: [
    "Độ bền vững của gia đình không chỉ phụ thuộc vào sự ràng buộc của các mối quan hệ về trách nhiệm và nghĩa vụ giữa vợ chồng",
    "Mối quan hệ hòa hợp tình cảm giữa chồng và vợ, cha mẹ và các con",
    "Tạo dựng quan niệm bình đẳng giữa con trai và con gái trong trách nhiệm nuôi dưỡng, chăm sóc cha mẹ già và thờ phụng tổ tiên",
    "Tất cả các đáp án đều đúng"
    ],
    answer: 3
    },
    {
    question: "Đặc thù của gia đình mà các đơn vị kinh tế khác không có được là ở chỗ:",
    options: [
    "Gia đình là đơn vị duy nhất tham gia vào quá trình sản xuất và tái sản xuất ra sức lao động cho xã hội",
    "Gia đình là tổ chức duy nhất tham gia vào quá trình sản xuất và tái sản xuất ra sức lao động cho xã hội",
    "Gia đình là đơn vị quan trọng tham gia vào quá trình sản xuất và tái sản xuất ra sức lao động cho xã hội",
    "Gia đình là đơn vị xã hội tham gia vào quá trình sản xuất và tái sản xuất ra sức lao động cho xã hội"
    ],
    answer: 0
    },
    {
    question: "Với chức năng chính trị, gia đình là:",
    options: [
    "Một thiết chế chính trị của xã hội...",
    "Một cơ sở chính trị của xã hội...",
    "Một cộng đồng chính trị của xã hội...",
    "Một tổ chức chính trị của xã hội..."
    ],
    answer: 3
    },
    {
    question: "Cơ sở chính trị - xã hội để xây dựng giai đình trong thời kỳ quá độ lên chủ nghĩa xã hội là:",
    options: [
    "Việc xây dựng chính quyền nhà nước của giai cấp công nhân và nhân dân lao động, nhà nước xã hội chủ nghĩa",
    "Việc thiết lập chính quyền nhà nước của giai cấp công nhân và nhân dân lao động, nhà nước xã hội chủ nghĩa",
    "Việc củng cố chính quyền nhà nước của giai cấp công nhân và nhân dân lao động, nhà nước xã hội chủ nghĩa",
    "Việc hình thành chính quyền nhà nước của giai cấp công nhân và nhân dân lao động, nhà nước xã hội chủ nghĩa"
    ],
    answer: 1
    },
    {
    question: "Cơ sở văn hóa của gia đình trong thời kỳ quá độ lên chủ nghĩa xã hội là:",
    options: [
    "Những thành tựu văn hóa...",
    "Những tinh hoa văn hóa...",
    "Những giá trị văn hóa...",
    "Những thành quả văn hóa..."
    ],
    answer: 2
    },
    {
    question: "Biến đổi trong các mối quan hệ gia đình ở Việt Nam trong thời kỳ quá độ lên chủ nghĩa xã hội là:",
    options: [
    "Hôn nhân và gia đình Việt Nam đang phải đối mặt với những thách thức, biến đổi lớn",
    "Mô hình người phụ nữ - người vợ làm chủ gia đình",
    "Mô hình cả hai vợ chồng cùng làm chủ gia đình",
    "Tất cả các án đều đúng"
    ],
    answer: 3
    },
    {
    question: "Theo quan điểm của chủ nghĩa Mác - Lênin, chế độ hôn nhân tiến bộ là:",
    options: [
    "Hôn nhân tự nguyện",
    "Hôn nhân tình nguyện",
    "Bao hàm cả quyền tự do ly hôn",
    "Hôn nhân tự nguyện; Bao hàm cả quyền tự do ly hôn"
    ],
    answer: 3
    },
    {
    question: "Biện pháp ngăn chặn những cá nhân lợi dụng quyền tự do kết hôn, tự do ly hôn để thỏa mãn những nhu cầu không chính đáng là:",
    options: [
    "Thực hiện thủ tục pháp luật trong hôn nhân...",
    "Thực hiện thủ tục luật pháp trong hôn nhân...",
    "Thực hiện thủ tục pháp lý trong hôn nhân...",
    "Thực hiện thủ tục hành chính trong hôn nhân..."
    ],
    answer: 2
    },
    {
    question: "Thông điệp mới trong kế hoạch hóa gia đình là:",
    options: [
    "Mỗi cặp vợ chồng nên sinh từ một đến hai con",
    "Mỗi cặp vợ chồng nên sinh con theo khả năng nuôi dưỡng của gia đình",
    "Mỗi cặp vợ chồng nên sinh đủ hai con",
    "Tất cả các đáp án đều sai"
    ],
    answer: 2
    },
    {
    question: "Gia đình là .......... của xã hội:",
    options: [
    "nền tảng",
    "cơ sở",
    "tế bào",
    "đơn vị"
    ],
    answer: 2
    },
    {
    question: "Gia đình là một cộng đồng người đặc biệt, có vai trò .......... đến  tồn tại và phát triển của .........",
    options: [
    "quan trọng...đất nước",
    "quyết định...xã hội",
    "chi phối...xã hội",
    "chủ yếu...xã hội"
    ],
    answer: 1
    },
    {
    question: "........ hình thành gia đình là hai mối quan hệ cơ bản .....................",
    options: [
    "Cơ sở....quan hệ hôn nhân và quan hệ huyết thống",
    "Nền tảng....quan hệ hôn nhân và quan hệ xã hội",
    "Nguồn gốc....quan hệ hôn nhân và quan hệ công chúng",
    "Cơ sở.....quan hệ hôn nhân và quan hệ cộng đồng"
    ],
    answer: 0
    },
    {
    question: "Gia đình là một........ cộng đồng xã hội .............",
    options: [
    "hình thái....quan trọng",
    "hình thức....đặc biệt",
    "dạng thức.....đặc thù",
    "hình thể....đặc trưng"
    ],
    answer: 1
    },
    {
    question: "Với những thành tựu của y học hiện đại, việc ............hiện nay được các gia đình tiến hành một cách ........,........ khi xác định số lượng con cái và thời điểm sinh con.",
    options: [
    "sinh con....chủ động, quyết định",
    "sinh đẻ....chủ động, tự giác",
    "sinh nở.....chủ động, xác định",
    "sinh sản....chủ động, xác định"
    ],
    answer: 1
    },
    {
    question: "Gia đình là ………, mang lại các giá trị ………, sự hài hòa trong đời sống cá nhân của mỗi thành viên.",
    options: [
    "tế bào xã hội…vật chất",
    "thiết chế xã hội…tinh thần",
    "tổ ấm…hạnh phúc",
    "đơn vị xã hội….xã hội"
    ],
    answer: 2
    },
    {
    question: "Sự phát triển của kinh tế ............ và nguồn thu nhập bằng tiền của gia đình tăng lên làm cho gia đình trở thành một đơn vị ............ quan trọng của xã hội.",
    options: [
    "thị trường....kinh tế",
    "hàng hóa....kinh tế",
    "xã hội chủ nghĩa....tiêu dùng",
    "hàng hóa....tiêu dùng"
    ],
    answer: 3
    },
    {
    question: "Hôn nhân ............ là hôn nhân xuất phát từ ..........giữa nam và nữ.",
    options: [
    "tiên tiến....tình cảm",
    "tiến bộ....tình yêu",
    "lành mạnh....tình cảm",
    "hiện đại....tình yêu"
    ],
    answer: 1
    },
    {
    question: "Cơ sở kinh tế - xã hội để ........ gia đình trong thời kỳ quá độ lên chủ nghĩa xã hội là sự phát triển của.............",
    options: [
    "xây dựng....lực lượng sản xuất",
    "phát triển....nguồn nhân lực",
    "củng cố....quan hệ sản xuất",
    "ổn định....người lao động"
    ],
    answer: 0
    }






];

document.getElementById("startBtn").addEventListener("click", startQuiz);
document.getElementById("submitBtn").addEventListener("click", submitQuiz);

function startQuiz() {
  const num = parseInt(document.getElementById("numQuestions").value);
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, num);

  const container = document.getElementById("questionContainer");
  container.innerHTML = "";
  
  selected.forEach((q, index) => {
    const div = document.createElement("div");
    div.classList.add("question");
    div.innerHTML = `
      <p><b>Câu ${index + 1}:</b> ${q.question}</p>
      ${q.options.map((opt, i) => `
        <label>
          <input type="radio" name="q${index}" value="${i}">
          ${String.fromCharCode(65 + i)}. ${opt}
        </label><br>
      `).join("")}
      <div class="feedback"></div>
    `;
    container.appendChild(div);
  });

  container.dataset.questions = JSON.stringify(selected);
  document.getElementById("setup").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  document.getElementById("result").classList.add("hidden");
  document.getElementById("submitBtn").disabled = false;
}

function submitQuiz() {
  const container = document.getElementById("questionContainer");
  const selected = JSON.parse(container.dataset.questions);
  let score = 0;
  let wrongList = [];

  selected.forEach((q, i) => {
    const chosen = document.querySelector(`input[name="q${i}"]:checked`);
    const feedback = container.querySelectorAll(".feedback")[i];
    let correctIndex = q.answer;
    let correctAnswer = q.options[correctIndex];

    if (chosen) {
      const chosenValue = parseInt(chosen.value);
      if (chosenValue === correctIndex) {
        score++;
        feedback.innerHTML = `<span style="color:green; font-weight:bold;">✅ Chính xác!</span>`;
      } else {
        feedback.innerHTML = `<span style="color:red; font-weight:bold;">❌ Sai! Đáp án đúng là: ${String.fromCharCode(65 + correctIndex)}. ${correctAnswer}</span>`;
        wrongList.push(`Câu ${i + 1}: bạn chọn sai (${String.fromCharCode(65 + chosenValue)}), đáp án đúng là ${String.fromCharCode(65 + correctIndex)}. ${correctAnswer}`);
      }
    } else {
      feedback.innerHTML = `<span style="color:red; font-weight:bold;">⚠️ Bạn chưa chọn. Đáp án đúng là: ${String.fromCharCode(65 + correctIndex)}. ${correctAnswer}</span>`;
      wrongList.push(`Câu ${i + 1}: bạn chưa chọn — đáp án đúng là ${String.fromCharCode(65 + correctIndex)}. ${correctAnswer}`);
    }
  });

  document.getElementById("submitBtn").disabled = true;

  const resultDiv = document.getElementById("result");
  resultDiv.classList.remove("hidden");

  // Hiển thị kết quả + danh sách câu sai
  let resultHTML = `
    <h2>Kết quả</h2>
    <p>Bạn đúng <b style="color:green;">${score}</b> / <b>${selected.length}</b> câu.</p>
  `;

  if (wrongList.length > 0) {
    resultHTML += `<h3>❌ Các câu sai:</h3><ul>${wrongList.map(item => `<li>${item}</li>`).join("")}</ul>`;
  } else {
    resultHTML += `<p style="color:green; font-weight:bold;">🎉 Tuyệt vời! Bạn đúng hết!</p>`;
  }

  resultHTML += `<button id="retryBtn">🔁 Làm lại</button>`;
  resultDiv.innerHTML = resultHTML;

  // Thêm sự kiện cho nút "Làm lại"
  document.getElementById("retryBtn").addEventListener("click", resetQuiz);
}

function resetQuiz() {
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.add("hidden");
  document.getElementById("setup").classList.remove("hidden");
}
