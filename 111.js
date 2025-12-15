<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>个人简历</title>
    <style>
        /* 全局样式重置 */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: "Microsoft YaHei", sans-serif;
        }

        /* 页面主体样式 */
        body {
            background-color: #f5f5f5;
            color: #333;
            line-height: 1.6;
            overflow-x: hidden; /* 防止叶子超出横向滚动 */
            position: relative;
        }

        /* 秋叶飘落效果样式 */
        .autumn-leaf {
            position: absolute;
            top: -50px;
            z-index: 1; /* 保证叶子在内容下方 */
            pointer-events: none; /* 防止叶子遮挡点击事件 */
            border-radius: 50%;
            opacity: 0.8;
            transition: opacity 0.5s ease;
        }

        /* 头部导航样式 */
        header {
            background-color: #2c3e50;
            color: white;
            padding: 20px 0;
            text-align: center;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            position: relative;
            z-index: 10; /* 保证头部在叶子上方 */
        }

        header h1 {
            font-size: 2.5rem;
            margin-bottom: 10px;
        }

        header p {
            font-size: 1.1rem;
            opacity: 0.8;
        }

        /* 主容器样式 */
        .container {
            max-width: 1000px;
            margin: 40px auto;
            padding: 0 20px;
            display: grid;
            grid-template-columns: 1fr;
            gap: 30px;
            position: relative;
            z-index: 10; /* 保证内容在叶子上方 */
        }

        /* 卡片通用样式 */
        .card {
            background: white;
            border-radius: 8px;
            padding: 30px;
            box-shadow: 0 3px 10px rgba(0,0,0,0.1);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 5px 15px rgba(0,0,0,0.15);
        }

        .card h2 {
            color: #2c3e50;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 2px solid #3498db;
            display: inline-block;
        }

        /* 个人简介样式 */
        .intro-content {
            display: flex;
            align-items: center;
            gap: 30px;
            flex-wrap: wrap;
        }

        .avatar {
            width: 150px;
            height: 150px;
            border-radius: 50%;
            object-fit: cover;
            border: 5px solid #ecf0f1;
        }

        .intro-text {
            flex: 1;
            min-width: 300px;
        }

        .intro-text p {
            margin-bottom: 15px;
            font-size: 1.05rem;
        }

        /* 教育经历样式 */
        .education-item {
            margin-bottom: 25px;
            padding-left: 20px;
            border-left: 3px solid #3498db;
        }

        .education-item h3 {
            color: #2c3e50;
            margin-bottom: 5px;
        }

        .education-item .time {
            color: #7f8c8d;
            font-size: 0.9rem;
            margin-bottom: 10px;
        }

        /* 联系方式样式 */
        .contact-list {
            list-style: none;
        }

        .contact-list li {
            margin-bottom: 15px;
            font-size: 1.05rem;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .contact-list li i {
            color: #3498db;
            font-size: 1.2rem;
        }

        /* 响应式样式 */
        @media (max-width: 768px) {
            header h1 {
                font-size: 2rem;
            }

            .intro-content {
                flex-direction: column;
                text-align: center;
            }

            .card {
                padding: 20px;
            }
        }
    </style>
    <!-- 引入字体图标 -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>
    <!-- 头部区域 -->
    <header>
        <h1 id="name">张三</h1>
        <p id="title">前端开发工程师</p>
    </header>

    <!-- 主内容容器 -->
    <div class="container">
        <!-- 个人简介模块 -->
        <section class="card intro">
            <h2><i class="fas fa-user"></i> 个人简介</h2>
            <div class="intro-content">
                <img src="https://via.placeholder.com/150" alt="个人头像" class="avatar" id="avatar">
                <div class="intro-text">
                    <p>本人拥有3年前端开发经验，熟悉HTML5、CSS3、JavaScript等前端核心技术，熟练使用Vue、React等主流框架。具备良好的代码规范和团队协作能力，注重用户体验和界面交互设计，能够独立完成前端项目的开发与维护。</p>
                    <p>性格开朗，学习能力强，善于沟通，能够快速适应新的技术和工作环境，始终保持对前端技术的热情和探索精神。</p>
                </div>
            </div>
        </section>

        <!-- 教育经历模块 -->
        <section class="card education">
            <h2><i class="fas fa-graduation-cap"></i> 教育经历</h2>
            <div class="education-content">
                <div class="education-item">
                    <h3>XX大学 - 计算机科学与技术（本科）</h3>
                    <div class="time">2016.09 - 2020.06</div>
                    <p>主修课程：数据结构、计算机网络、Web前端开发、Java编程、数据库原理等，GPA：3.8/4.0，多次获得校级奖学金。</p>
                </div>
                <div class="education-item">
                    <h3>XX职业技术学院 - 前端开发（专科）</h3>
                    <div class="time">2013.09 - 2016.06</div>
                    <p>主修课程：HTML/CSS基础、JavaScript编程、jQuery、Bootstrap等，专业排名前5%，获得省级技能大赛前端开发二等奖。</p>
                </div>
            </div>
        </section>

        <!-- 联系方式模块 -->
        <section class="card contact">
            <h2><i class="fas fa-contact-card"></i> 联系方式</h2>
            <ul class="contact-list">
                <li><i class="fas fa-phone"></i> <span>电话：</span><span id="phone">138XXXX1234</span></li>
                <li><i class="fas fa-envelope"></i> <span>邮箱：</span><span id="email">zhangsan@example.com</span></li>
                <li><i class="fas fa-map-marker-alt"></i> <span>地址：</span><span id="address">北京市朝阳区XX街道XX小区</span></li>
                <li><i class="fab fa-github"></i> <span>Github：</span><a href="https://github.com/zhangsan" target="_blank" id="github">github.com/zhangsan</a></li>
                <li><i class="fab fa-weixin"></i> <span>微信：</span><span id="wechat">zhangsan123456</span></li>
            </ul>
        </section>
    </div>

    <script>
        // 秋叶飘飘动态效果
        class AutumnLeaves {
            constructor() {
                // 叶子颜色集合（秋叶色系）
                this.leafColors = [
                    '#e74c3c', '#e67e22', '#f39c12', '#d35400', 
                    '#c0392b', '#8e44ad', '#27ae60'
                ];
                // 叶子大小范围
                this.leafSize = { min: 15, max: 35 };
                // 叶子数量
                this.leafCount = 30;
                // 叶子数组
                this.leaves = [];

                // 初始化
                this.init();
            }

            // 创建叶子元素
            createLeaf() {
                const leaf = document.createElement('div');
                leaf.className = 'autumn-leaf';
                
                // 随机样式
                const size = this.getRandomNum(this.leafSize.min, this.leafSize.max);
                const color = this.leafColors[Math.floor(Math.random() * this.leafColors.length)];
                const startX = this.getRandomNum(0, window.innerWidth);
                const startY = this.getRandomNum(-100, -50);

                // 设置叶子样式
                leaf.style.width = `${size}px`;
                leaf.style.height = `${size}px`;
                leaf.style.backgroundColor = color;
                leaf.style.left = `${startX}px`;
                leaf.style.top = `${startY}px`;
                
                // 叶子随机旋转角度
                leaf.style.transform = `rotate(${this.getRandomNum(0, 360)}deg)`;
                leaf.style.webkitTransform = `rotate(${this.getRandomNum(0, 360)}deg)`;

                // 叶子属性（用于动画）
                leaf.speed = {
                    x: this.getRandomNum(-0.5, 0.5), // 水平速度
                    y: this.getRandomNum(1, 3)      // 垂直速度
                };
                leaf.rotation = {
                    speed: this.getRandomNum(-2, 2), // 旋转速度
                    current: this.getRandomNum(0, 360) // 当前旋转角度
                };

                document.body.appendChild(leaf);
                return leaf;
            }

            // 初始化叶子
            init() {
                // 创建指定数量的叶子
                for (let i = 0; i < this.leafCount; i++) {
                    this.leaves.push(this.createLeaf());
                }

                // 启动动画
                this.animateLeaves();
            }

            // 叶子动画
            animateLeaves() {
                requestAnimationFrame(() => {
                    this.leaves.forEach(leaf => {
                        // 获取当前位置
                        let x = parseFloat(leaf.style.left);
                        let y = parseFloat(leaf.style.top);
                        let rotation = leaf.rotation.current;

                        // 更新位置
                        x += leaf.speed.x;
                        y += leaf.speed.y;
                        rotation += leaf.rotation.speed;

                        // 超出屏幕重置
                        if (y > window.innerHeight + 50) {
                            x = this.getRandomNum(0, window.innerWidth);
                            y = this.getRandomNum(-100, -50);
                        }

                        // 超出左右边界反弹
                        if (x < 0 || x > window.innerWidth) {
                            leaf.speed.x = -leaf.speed.x;
                            x += leaf.speed.x * 2;
                        }

                        // 更新样式
                        leaf.style.left = `${x}px`;
                        leaf.style.top = `${y}px`;
                        leaf.style.transform = `rotate(${rotation}deg)`;
                        leaf.style.webkitTransform = `rotate(${rotation}deg)`;

                        // 保存当前旋转角度
                        leaf.rotation.current = rotation;
                    });

                    // 循环动画
                    this.animateLeaves();
                });
            }

            // 获取随机数（包含最小值和最大值）
            getRandomNum(min, max) {
                return Math.random() * (max - min) + min;
            }
        }

        // 页面加载完成后执行
        window.onload = function() {
            // 初始化秋叶效果
            new AutumnLeaves();

            // 给联系方式添加点击复制功能
            const copyElements = ['phone', 'email', 'wechat', 'address'];
            
            copyElements.forEach(id => {
                const element = document.getElementById(id);
                if (element) {
                    element.style.cursor = 'pointer';
                    element.title = '点击复制';
                    
                    element.addEventListener('click', function() {
                        // 创建临时输入框
                        const input = document.createElement('input');
                        input.value = this.textContent.trim();
                        document.body.appendChild(input);
                        input.select();
                        document.execCommand('copy');
                        document.body.removeChild(input);
                        
                        // 提示复制成功
                        alert(`已复制${this.previousElementSibling.textContent}：${this.textContent}`);
                    });
                }
            });

            // 头像点击切换效果
            const avatar = document.getElementById('avatar');
            const avatars = [
                'https://via.placeholder.com/150/3498db/ffffff',
                'https://via.placeholder.com/150/2ecc71/ffffff',
                'https://via.placeholder.com/150/e74c3c/ffffff'
            ];
            let avatarIndex = 0;
            
            avatar.addEventListener('click', function() {
                avatarIndex = (avatarIndex + 1) % avatars.length;
                this.src = avatars[avatarIndex];
            });

            // 页面滚动时导航栏样式变化
            window.addEventListener('scroll', function() {
                const header = document.querySelector('header');
                if (window.scrollY > 50) {
                    header.style.backgroundColor = '#1a2530';
                    header.style.padding = '15px 0';
                } else {
                    header.style.backgroundColor = '#2c3e50';
                    header.style.padding = '20px 0';
                }
            });
        };
    </script>
</body>
</html>