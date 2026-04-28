const products = [
    {
        id: 1,
        name: "夏季新款女装连衣裙修身显瘦",
        price: 128,
        originalPrice: 256,
        sales: 5680,
        category: "服装",
        brand: "韩都衣舍",
        description: "这款连衣裙采用优质面料，手感柔软，穿着舒适。设计简约时尚，修身显瘦，适合各种场合穿着。",
        summary: "时尚修身，显瘦显高",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%20女装连衣裙%20粉色%20夏季时尚%20修身显瘦%20模特展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%20女装连衣裙%20蓝色%20夏季时尚%2修身显瘦%20模特展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%20女装连衣裙%20白色%20夏季时尚%2修身显瘦%20模特展示&image_size=square_hd"
        ],
        colors: ["粉色", "蓝色", "白色"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        reviews: 1256,
        rating: 4.8,
        specs: {
            brand: "韩都衣舍",
            origin: "中国大陆",
            expiry: "无",
            weight: "300g",
            package: "连衣裙 x 1"
        }
    },
    {
        id: 2,
        name: "2024新款男士休闲夹克外套",
        price: 198,
        originalPrice: 396,
        sales: 3420,
        category: "服装",
        brand: "海澜之家",
        description: "这款男士夹克采用优质面料，防风保暖，设计时尚大气，适合春秋季节穿着。",
        summary: "时尚百搭，舒适保暖",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%20男士夹克%20黑色%20休闲外套%20时尚百搭%20模特展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%20男士夹克%20深蓝色%20休闲外套%20时尚百搭%20模特展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%20男士夹克%20卡其色%20休闲外套%20时尚百搭%20模特展示&image_size=square_hd"
        ],
        colors: ["黑色", "深蓝", "卡其色"],
        sizes: ["M", "L", "XL", "XXL", "XXXL"],
        reviews: 892,
        rating: 4.7,
        specs: {
            brand: "海澜之家",
            origin: "中国大陆",
            expiry: "无",
            weight: "500g",
            package: "夹克 x 1"
        }
    },
    {
        id: 3,
        name: "Apple iPhone 15 Pro Max 256GB",
        price: 9999,
        originalPrice: 10999,
        sales: 12580,
        category: "数码",
        brand: "Apple",
        description: "最新款iPhone，配备A17 Pro芯片，钛金属边框，钛金属机身，Pro级摄影系统。",
        summary: "钛金属机身，A17 Pro芯片",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%20iPhone%2015%20Pro%20Max%20黑色钛金属%20智能手机%20正面展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%20iPhone%2015%20Pro%20Max%20蓝色钛金属%20智能手机%2 背面展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%20iPhone%2015%20Pro%20Max%2 侧面展示%2 细节特写&image_size=square_hd"
        ],
        colors: ["黑色钛金属", "蓝色钛金属", "白色钛金属", "原色钛金属"],
        sizes: ["256GB", "512GB", "1TB"],
        reviews: 5689,
        rating: 4.9,
        specs: {
            brand: "Apple",
            origin: "中国组装",
            expiry: "无",
            weight: "221g",
            package: "iPhone x 1, USB-C数据线 x 1, 说明书 x 1"
        }
    },
    {
        id: 4,
        name: "华为Mate 60 Pro 5G手机",
        price: 6999,
        originalPrice: 7999,
        sales: 8950,
        category: "数码",
        brand: "华为",
        description: "华为最新旗舰手机，搭载麒麟9000S芯片，卫星通信，超可靠玄武架构。",
        summary: "麒麟芯片，卫星通信",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%20华为Mate%2060%20Pro%20黑色%20智能手机%20正面展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%20华为Mate%2060%20Pro%20紫色%20智能手机%20背面展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 华为Mate%2060%2 Pro%2 细节展示%2 摄像头模组&image_size=square_hd"
        ],
        colors: ["雅丹黑", "雅川青", "白沙银", "南糯紫"],
        sizes: ["256GB", "512GB", "1TB"],
        reviews: 4256,
        rating: 4.9,
        specs: {
            brand: "华为",
            origin: "中国大陆",
            expiry: "无",
            weight: "225g",
            package: "手机 x 1, 充电器 x 1, USB-C线 x 1, 保护壳 x 1"
        }
    },
    {
        id: 5,
        name: "兰蔻小黑瓶精华肌底液 50ml",
        price: 899,
        originalPrice: 1080,
        sales: 15680,
        category: "美妆",
        brand: "兰蔻",
        description: "兰蔻明星精华，修护肌底，强韧肌肤屏障，焕亮肤色，适合所有肤质。",
        summary: "修护肌底，焕亮肤色",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%20兰蔻小黑瓶精华%20黑色瓶子%2 美妆护肤品%2 产品展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 兰蔻小黑瓶精华%2 打开状态%2 滴管设计%2 产品细节&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 兰蔻小黑瓶精华%2 包装展示%2 礼盒装&image_size=square_hd"
        ],
        colors: [],
        sizes: ["30ml", "50ml", "75ml", "100ml"],
        reviews: 8956,
        rating: 4.9,
        specs: {
            brand: "兰蔻",
            origin: "法国",
            expiry: "3年",
            weight: "50ml",
            package: "精华液 x 1, 包装盒 x 1"
        }
    },
    {
        id: 6,
        name: "雅诗兰黛小棕瓶特润修护精华",
        price: 799,
        originalPrice: 960,
        sales: 12350,
        category: "美妆",
        brand: "雅诗兰黛",
        description: "雅诗兰黛明星产品，修护肌肤，淡化细纹，夜间修护，焕发年轻光彩。",
        summary: "夜间修护，淡化细纹",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%20雅诗兰黛小棕瓶%2 棕色瓶子%2 美妆护肤品%2 产品展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 雅诗兰黛小棕瓶%2 细节展示%2 滴管设计&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 雅诗兰黛小棕瓶%2 礼盒包装%2 礼物盒&image_size=square_hd"
        ],
        colors: [],
        sizes: ["30ml", "50ml", "75ml"],
        reviews: 7856,
        rating: 4.8,
        specs: {
            brand: "雅诗兰黛",
            origin: "美国",
            expiry: "3年",
            weight: "50ml",
            package: "精华液 x 1, 包装盒 x 1"
        }
    },
    {
        id: 7,
        name: "北欧简约风格实木餐桌椅组合",
        price: 2599,
        originalPrice: 3999,
        sales: 2560,
        category: "家居",
        brand: "宜家",
        description: "北欧简约风格，天然实木材质，环保健康，适合现代家庭使用。",
        summary: "北欧简约，天然实木",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%20北欧简约餐桌椅%2 实木餐桌%2 白色椅子%2 家居展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 实木餐桌%2 细节展示%2 木纹纹理&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 北欧餐椅%2 布艺椅子%2 简约设计&image_size=square_hd"
        ],
        colors: ["原木色", "白色", "胡桃木色"],
        sizes: ["1.2米桌", "1.4米桌", "1.6米桌"],
        reviews: 1256,
        rating: 4.7,
        specs: {
            brand: "宜家",
            origin: "中国大陆",
            expiry: "无",
            weight: "50kg",
            package: "餐桌 x 1, 椅子 x 4, 安装配件 x 1套"
        }
    },
    {
        id: 8,
        name: "舒适记忆棉枕头颈椎枕",
        price: 168,
        originalPrice: 298,
        sales: 8960,
        category: "家居",
        brand: "南极人",
        description: "慢回弹记忆棉，人体工学设计，有效支撑颈椎，改善睡眠质量。",
        summary: "慢回弹记忆棉，颈椎呵护",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%20记忆棉枕头%2 白色%2 家居床上用品%2 产品展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 记忆棉枕头%2 侧面展示%2 人体工学设计&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 记忆棉枕头%2 包装展示%2 礼盒装&image_size=square_hd"
        ],
        colors: ["白色", "蓝色", "灰色"],
        sizes: ["标准款", "豪华款"],
        reviews: 5689,
        rating: 4.8,
        specs: {
            brand: "南极人",
            origin: "中国大陆",
            expiry: "无",
            weight: "1.2kg",
            package: "枕头 x 1, 枕套 x 1"
        }
    },
    {
        id: 9,
        name: "三只松鼠坚果大礼包礼盒装",
        price: 128,
        originalPrice: 198,
        sales: 25680,
        category: "食品",
        brand: "三只松鼠",
        description: "精选8种坚果，新鲜美味，营养丰富，送礼自用两相宜。",
        summary: "8种坚果，新鲜美味",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%20三只松鼠坚果礼盒%2 红色包装%2 零食大礼包%2 产品展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 坚果组合%2 夏威夷果%2 碧根果%2 开心果&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 三只松鼠品牌%2 坚果礼盒%2 打开展示&image_size=square_hd"
        ],
        colors: [],
        sizes: ["1kg礼盒装", "1.5kg豪华装", "2kg至尊装"],
        reviews: 12589,
        rating: 4.9,
        specs: {
            brand: "三只松鼠",
            origin: "中国大陆",
            expiry: "6个月",
            weight: "1000g",
            package: "坚果礼盒 x 1"
        }
    },
    {
        id: 10,
        name: "进口混合燕麦片早餐即食",
        price: 68,
        originalPrice: 98,
        sales: 18950,
        category: "食品",
        brand: "桂格",
        description: "进口燕麦，添加水果坚果，营养健康，早餐速食，开水冲泡即食。",
        summary: "营养健康，即食速食",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 燕麦片早餐%2 罐装%2 食品展示%2 健康食品&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 水果坚果燕麦%2 碗装展示%2 冲泡效果&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 燕麦片%2 细节展示%2 水果干坚果&image_size=square_hd"
        ],
        colors: [],
        sizes: ["500g", "1kg", "1.5kg"],
        reviews: 8956,
        rating: 4.8,
        specs: {
            brand: "桂格",
            origin: "澳大利亚",
            expiry: "12个月",
            weight: "1000g",
            package: "燕麦片 x 1罐"
        }
    },
    {
        id: 11,
        name: "Nike Air Max 运动跑步鞋",
        price: 699,
        originalPrice: 899,
        sales: 15680,
        category: "运动",
        brand: "耐克",
        description: "经典Air Max气垫设计，缓震舒适，透气网面，适合跑步健身。",
        summary: "气垫缓震，透气舒适",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 Nike运动鞋%2 黑色%2 Air%20Max%2 跑步鞋%2 产品展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 Nike运动鞋%2 白色%2 侧面展示%2 气垫设计&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 Nike运动鞋%2 鞋底展示%2 细节特写&image_size=square_hd"
        ],
        colors: ["黑色", "白色", "红色", "蓝色"],
        sizes: ["39", "40", "41", "42", "43", "44"],
        reviews: 6856,
        rating: 4.8,
        specs: {
            brand: "耐克",
            origin: "越南",
            expiry: "无",
            weight: "800g",
            package: "运动鞋 x 1双, 鞋盒 x 1"
        }
    },
    {
        id: 12,
        name: "阿迪达斯运动套装男款",
        price: 399,
        originalPrice: 599,
        sales: 8950,
        category: "运动",
        brand: "阿迪达斯",
        description: "速干面料，透气舒适，适合健身跑步，简约时尚设计。",
        summary: "速干透气，健身必备",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 阿迪达斯运动套装%2 黑色%2 男款%2 模特展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 运动T恤%2 速干面料%2 细节展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 运动短裤%2 速干%2 细节展示&image_size=square_hd"
        ],
        colors: ["黑色", "深蓝色", "灰色"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        reviews: 4568,
        rating: 4.7,
        specs: {
            brand: "阿迪达斯",
            origin: "中国大陆",
            expiry: "无",
            weight: "400g",
            package: "T恤 x 1, 短裤 x 1"
        }
    },
    {
        id: 13,
        name: "《三体》全集典藏版精装",
        price: 168,
        originalPrice: 268,
        sales: 25680,
        category: "图书",
        brand: "中信出版社",
        description: "刘慈欣科幻经典，雨果奖获奖作品，中国科幻里程碑之作。",
        summary: "雨果奖获奖，科幻经典",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 三体小说书籍%2 精装版%2 图书展示%2 科幻小说&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 书籍封面%2 三体%2 刘慈欣%2 科幻小说&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 书籍内页%2 排版展示%2 图书细节&image_size=square_hd"
        ],
        colors: [],
        sizes: ["平装版", "精装典藏版", "礼盒版"],
        reviews: 15689,
        rating: 4.9,
        specs: {
            brand: "中信出版社",
            origin: "中国大陆",
            expiry: "无",
            weight: "1500g",
            package: "三体1 x 1, 三体2 x 1, 三体3 x 1, 礼盒 x 1"
        }
    },
    {
        id: 14,
        name: "《活着》余华经典作品",
        price: 35,
        originalPrice: 59,
        sales: 18950,
        category: "图书",
        brand: "作家出版社",
        description: "余华代表作，茅盾文学奖获奖作品，讲述一个人和他命运之间的友情。",
        summary: "茅盾文学奖，经典文学",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 活着%20余华%2 书籍%2 文学小说%2 图书展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 书籍封面%2 活着%2 余华%2 经典文学&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 书籍内页%2 文学作品%2 排版展示&image_size=square_hd"
        ],
        colors: [],
        sizes: ["平装版", "精装版"],
        reviews: 12568,
        rating: 4.9,
        specs: {
            brand: "作家出版社",
            origin: "中国大陆",
            expiry: "无",
            weight: "300g",
            package: "图书 x 1"
        }
    },
    {
        id: 15,
        name: "帮宝适超薄干爽婴儿纸尿裤",
        price: 128,
        originalPrice: 168,
        sales: 25680,
        category: "母婴",
        brand: "帮宝适",
        description: "超薄干爽，透气舒适，3D立体防漏，呵护宝宝娇嫩肌肤。",
        summary: "超薄干爽，透气防漏",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 帮宝适纸尿裤%2 绿色包装%2 婴儿用品%2 产品展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 婴儿纸尿裤%2 打开展示%2 产品细节&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 纸尿裤%2 穿着效果%2 婴儿用品&image_size=square_hd"
        ],
        colors: [],
        sizes: ["NB初生型", "S小号", "M中号", "L大号", "XL加大号"],
        reviews: 18956,
        rating: 4.9,
        specs: {
            brand: "帮宝适",
            origin: "日本",
            expiry: "3年",
            weight: "1kg",
            package: "纸尿裤 x 1包（M码64片）"
        }
    },
    {
        id: 16,
        name: "美赞臣蓝臻婴幼儿配方奶粉3段",
        price: 368,
        originalPrice: 428,
        sales: 12580,
        category: "母婴",
        brand: "美赞臣",
        description: "乳铁蛋白+乳脂球膜，贴近母乳，助力宝宝健康成长。",
        summary: "乳铁蛋白，贴近母乳",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 美赞臣奶粉%2 蓝臻%2 金色包装%2 婴幼儿奶粉%2 产品展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 奶粉罐%2 细节展示%2 美赞臣品牌&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 奶粉冲调%2 展示%2 婴幼儿食品&image_size=square_hd"
        ],
        colors: [],
        sizes: ["1段(0-6月)", "2段(6-12月)", "3段(1-3岁)"],
        reviews: 8956,
        rating: 4.8,
        specs: {
            brand: "美赞臣",
            origin: "荷兰",
            expiry: "2年",
            weight: "900g",
            package: "奶粉罐 x 1"
        }
    },
    {
        id: 17,
        name: "MacBook Pro 14英寸 M3 Pro芯片",
        price: 14999,
        originalPrice: 16499,
        sales: 5680,
        category: "数码",
        brand: "Apple",
        description: "搭载M3 Pro芯片，Liquid Retina XDR显示屏，18GB统一内存，512GB固态硬盘。",
        summary: "M3 Pro芯片，卓越性能",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 MacBook%20Pro%2014英寸%2 深空灰%2 笔记本电脑%2 产品展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 MacBook%20Pro%2 打开状态%2 键盘展示%2 Touch%20Bar&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 MacBook%20Pro%2 屏幕展示%2 视网膜显示屏&image_size=square_hd"
        ],
        colors: ["深空灰", "银色"],
        sizes: ["512GB", "1TB", "2TB"],
        reviews: 2568,
        rating: 4.9,
        specs: {
            brand: "Apple",
            origin: "中国组装",
            expiry: "无",
            weight: "1.61kg",
            package: "MacBook Pro x 1, 67W USB-C充电器 x 1, USB-C充电线 x 1"
        }
    },
    {
        id: 18,
        name: "优衣库女装纯棉T恤",
        price: 59,
        originalPrice: 79,
        sales: 35680,
        category: "服装",
        brand: "优衣库",
        description: "100%纯棉，柔软舒适，简约百搭，多色可选。",
        summary: "纯棉舒适，简约百搭",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 优衣库纯棉T恤%2 白色%2 女装%2 简约时尚%2 产品展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 纯棉T恤%2 黑色%2 细节展示%2 面料纹理&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 T恤%2 多色展示%2 粉色%2 蓝色%2 灰色&image_size=square_hd"
        ],
        colors: ["白色", "黑色", "粉色", "蓝色", "灰色"],
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        reviews: 18956,
        rating: 4.7,
        specs: {
            brand: "优衣库",
            origin: "中国大陆",
            expiry: "无",
            weight: "150g",
            package: "T恤 x 1"
        }
    },
    {
        id: 19,
        name: "小米空气净化器Pro H",
        price: 1699,
        originalPrice: 1999,
        sales: 6850,
        category: "家居",
        brand: "小米",
        description: "高效除醛除霾，CADR值760m³/h，智能控制，静音设计。",
        summary: "高效净化，智能控制",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 小米空气净化器%2 白色%2 Pro%20H%2 产品展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 空气净化器%2 顶部展示%2 出风口设计&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 空气净化器%2 滤网展示%2 滤芯细节&image_size=square_hd"
        ],
        colors: ["白色"],
        sizes: [],
        reviews: 3568,
        rating: 4.8,
        specs: {
            brand: "小米",
            origin: "中国大陆",
            expiry: "无",
            weight: "11kg",
            package: "空气净化器 x 1, 滤芯 x 1, 说明书 x 1"
        }
    },
    {
        id: 20,
        name: "费雪婴儿安抚海马",
        price: 89,
        originalPrice: 129,
        sales: 18950,
        category: "母婴",
        brand: "费雪",
        description: "柔和灯光，舒缓音乐，安抚宝宝情绪，帮助入睡。",
        summary: "安抚助眠，音乐灯光",
        images: [
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 费雪安抚海马%2 蓝色%2 婴儿玩具%2 产品展示&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 安抚海马%2 粉色%2 毛绒玩具%2 婴儿用品&image_size=square_hd",
            "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=淘宝风格%2 安抚海马%2 灯光效果%2 音乐播放&image_size=square_hd"
        ],
        colors: ["蓝色", "粉色"],
        sizes: ["标准版", "升级版"],
        reviews: 12568,
        rating: 4.8,
        specs: {
            brand: "费雪",
            origin: "中国大陆",
            expiry: "无",
            weight: "300g",
            package: "安抚海马 x 1"
        }
    }
];

const categories = ["服装", "数码", "美妆", "家居", "食品", "运动", "图书", "母婴"];

const brands = ["韩都衣舍", "海澜之家", "Apple", "华为", "兰蔻", "雅诗兰黛", "宜家", "南极人", "三只松鼠", "桂格", "耐克", "阿迪达斯", "中信出版社", "作家出版社", "帮宝适", "美赞臣", "优衣库", "小米", "费雪"];

const reviews = [
    {
        id: 1,
        productId: 1,
        user: "用户123***",
        avatar: "👩",
        rating: 5,
        date: "2024-01-15",
        content: "质量很好，穿着很舒服，尺码标准，快递也很快，下次还会购买！",
        images: []
    },
    {
        id: 2,
        productId: 1,
        user: "时尚达人***",
        avatar: "👨",
        rating: 4,
        date: "2024-01-10",
        content: "款式不错，颜色和图片一样，就是稍微有点薄，适合春天穿。",
        images: []
    },
    {
        id: 3,
        productId: 3,
        user: "数码控***",
        avatar: "👨",
        rating: 5,
        date: "2024-01-20",
        content: "太棒了！A17 Pro芯片性能强劲，钛金属机身手感超好，拍照也一流！",
        images: []
    }
];
