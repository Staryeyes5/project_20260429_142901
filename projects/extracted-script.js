
        // 移动端汉堡菜单
        const hamburgerBtn = document.getElementById('hamburgerBtn');
        const mobileNav = document.getElementById('mobileNav');
        const mobileNavOverlay = document.getElementById('mobileNavOverlay');

        if (hamburgerBtn && mobileNav && mobileNavOverlay) {
            const toggleMenu = (show) => {
                if (show) {
                    hamburgerBtn.classList.add('active');
                    mobileNav.classList.add('active');
                    mobileNavOverlay.classList.add('active');
                    document.body.style.overflow = 'hidden';
                } else {
                    hamburgerBtn.classList.remove('active');
                    mobileNav.classList.remove('active');
                    mobileNavOverlay.classList.remove('active');
                    document.body.style.overflow = '';
                }
            };

            hamburgerBtn.addEventListener('click', () => {
                const isActive = mobileNav.classList.contains('active');
                toggleMenu(!isActive);
            });

            mobileNavOverlay.addEventListener('click', () => {
                toggleMenu(false);
            });

            mobileNav.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    toggleMenu(false);
                });
            });
        }
        
        // 移动端子菜单展开 - 核心产品
        const mobileSubmenuTrigger = document.getElementById('mobileSubmenuTrigger');
        const mobileSubmenuItems = document.getElementById('mobileSubmenuItems');

        if (mobileSubmenuTrigger && mobileSubmenuItems) {
            mobileSubmenuTrigger.addEventListener('click', (e) => {
                e.preventDefault();
                mobileSubmenuTrigger.classList.toggle('active');
                mobileSubmenuItems.classList.toggle('active');
                mobileSubmenuTrigger.querySelector('svg').style.transform = 
                    mobileSubmenuItems.classList.contains('active') ? 'rotate(180deg)' : 'rotate(0deg)';
            });
        }
        
        // 移动端子菜单展开 - 关于我们
        const mobileAboutSubmenuTrigger = document.getElementById('mobileAboutSubmenuTrigger');
        const mobileAboutSubmenuItems = document.getElementById('mobileAboutSubmenuItems');

        if (mobileAboutSubmenuTrigger && mobileAboutSubmenuItems) {
            mobileAboutSubmenuTrigger.addEventListener('click', (e) => {
                e.preventDefault();
                mobileAboutSubmenuTrigger.classList.toggle('active');
                mobileAboutSubmenuItems.classList.toggle('active');
                mobileAboutSubmenuTrigger.querySelector('svg').style.transform = 
                    mobileAboutSubmenuItems.classList.contains('active') ? 'rotate(180deg)' : 'rotate(0deg)';
            });
        }
        
        // 滚动渐显动画
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const fadeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('.fade-in').forEach(el => {
            fadeObserver.observe(el);
        });
        
        // 数字计数动画
        function animateCounter(element) {
            const target = parseInt(element.dataset.target);
            const duration = 2000;
            const startTime = performance.now();
            
            function update(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(target * easeOut);
                
                element.textContent = current.toLocaleString() + '+';
                
                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    element.textContent = target.toLocaleString() + '+';
                }
            }
            
            requestAnimationFrame(update);
        }
        
        // 观察数字元素
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        document.querySelectorAll('.counter').forEach(el => {
            counterObserver.observe(el);
        });
        
        // Cisetech 品牌像素效果
        const curtainOverlay = document.getElementById('curtainOverlay');
        const brandSection = document.getElementById('cisetechBrand');
        const pixelGrid = document.getElementById('pixelGrid');
        const brandParticles = document.getElementById('brandParticles');
        
        // 定义每个字符的像素矩阵 (8行 x 6列)
        const charPatterns = {
            'C': [
                [0,1,1,1,1,0],
                [1,1,0,0,1,1],
                [1,1,0,0,0,0],
                [1,1,0,0,0,0],
                [1,1,0,0,0,0],
                [1,1,0,0,0,0],
                [1,1,0,0,1,1],
                [0,1,1,1,1,0],
            ],
            'I': [
                [1,1,1,1,1,1],
                [0,0,1,1,0,0],
                [0,0,1,1,0,0],
                [0,0,1,1,0,0],
                [0,0,1,1,0,0],
                [0,0,1,1,0,0],
                [0,0,1,1,0,0],
                [1,1,1,1,1,1],
            ],
            'S': [
                [0,1,1,1,1,1],
                [1,1,0,0,0,0],
                [1,1,0,0,0,0],
                [0,1,1,1,1,0],
                [0,0,0,0,1,1],
                [0,0,0,0,1,1],
                [0,0,0,0,1,1],
                [1,1,1,1,1,0],
            ],
            'E': [
                [1,1,1,1,1,1],
                [1,1,0,0,0,0],
                [1,1,0,0,0,0],
                [1,1,1,1,1,0],
                [1,1,0,0,0,0],
                [1,1,0,0,0,0],
                [1,1,0,0,0,0],
                [1,1,1,1,1,1],
            ],
            'T': [
                [1,1,1,1,1,1],
                [0,0,1,1,0,0],
                [0,0,1,1,0,0],
                [0,0,1,1,0,0],
                [0,0,1,1,0,0],
                [0,0,1,1,0,0],
                [0,0,1,1,0,0],
                [0,0,1,1,0,0],
            ],
            'H': [
                [1,1,0,0,1,1],
                [1,1,0,0,1,1],
                [1,1,0,0,1,1],
                [1,1,1,1,1,1],
                [1,1,1,1,1,1],
                [1,1,0,0,1,1],
                [1,1,0,0,1,1],
                [1,1,0,0,1,1],
            ],
        };
        
        const text = 'CISETCH'; // 品牌文字
        const charWidth = 6;
        const charHeight = 8;
        const gap = 2; // 字符间隔
        const COLS = text.length * (charWidth + gap) - gap;
        const ROWS = charHeight;
        
        // 构建完整像素矩阵
        function buildPixelMatrix() {
            const matrix = [];
            for (let row = 0; row < ROWS; row++) {
                const matrixRow = [];
                for (let charIndex = 0; charIndex < text.length; charIndex++) {
                    const char = text[charIndex];
                    const pattern = charPatterns[char];
                    if (pattern) {
                        matrixRow.push(...pattern[row]);
                    } else {
                        matrixRow.push(...Array(charWidth).fill(0));
                    }
                    // 添加字符间隔
                    if (charIndex < text.length - 1) {
                        matrixRow.push(...Array(gap).fill(0));
                    }
                }
                matrix.push(matrixRow);
            }
            return matrix;
        }
        
        const pixelMatrix = buildPixelMatrix();
        
        // 创建像素网格
        if (pixelGrid) {
            pixelGrid.style.gridTemplateColumns = `repeat(${COLS}, 18px)`;
            pixelGrid.style.gridTemplateRows = `repeat(${ROWS}, 18px)`;
            
            const pixels = [];
            
            // 根据矩阵创建像素块
            pixelMatrix.forEach((row, rowIndex) => {
                row.forEach((isActive, colIndex) => {
                    const pixel = document.createElement('div');
                    pixel.className = 'pixel-block';
                    pixel.dataset.row = rowIndex;
                    pixel.dataset.col = colIndex;
                    
                    if (isActive) {
                        pixel.style.opacity = '0.9';
                        pixel.style.background = 'linear-gradient(135deg, #0ea5e9 0%, #22d3ee 100%)';
                    } else {
                        pixel.style.opacity = '0';
                        pixel.style.pointerEvents = 'none';
                    }
                    
                    pixelGrid.appendChild(pixel);
                    if (isActive) {
                        pixels.push(pixel);
                    }
                });
            });
            
            // 鼠标悬停波动效果
            let animationTimeout = null;
            
            pixelGrid.addEventListener('mousemove', (e) => {
                const rect = pixelGrid.getBoundingClientRect();
                const mouseX = e.clientX - rect.left;
                const mouseY = e.clientY - rect.top;
                
                pixels.forEach(pixel => {
                    const pixelRect = pixel.getBoundingClientRect();
                    const pixelCenterX = pixelRect.left + pixelRect.width / 2 - rect.left;
                    const pixelCenterY = pixelRect.top + pixelRect.height / 2 - rect.top;
                    
                    const distance = Math.sqrt(
                        Math.pow(mouseX - pixelCenterX, 2) + 
                        Math.pow(mouseY - pixelCenterY, 2)
                    );
                    
                    const maxDistance = 150;
                    const intensity = Math.max(0, 1 - distance / maxDistance);
                    
                    if (intensity > 0.1) {
                        const tx = (Math.random() - 0.5) * 20 * intensity;
                        const ty = (Math.random() - 0.5) * 20 * intensity;
                        const scale = 1 + (Math.random() - 0.5) * 0.4 * intensity;
                        const rot = (Math.random() - 0.5) * 30 * intensity;
                        
                        pixel.style.transform = `translate(${tx}px, ${ty}px) scale(${scale}) rotate(${rot}deg)`;
                        pixel.style.opacity = Math.min(1, 0.9 + intensity * 0.3);
                        pixel.style.background = intensity > 0.5 
                            ? 'linear-gradient(135deg, #22d3ee 0%, #06b6d4 100%)'
                            : 'linear-gradient(135deg, #0ea5e9 0%, #22d3ee 100%)';
                        pixel.style.boxShadow = `0 0 ${20 * intensity}px rgba(34, 211, 238, ${intensity * 0.8})`;
                        pixel.classList.add('active');
                    } else {
                        pixel.style.transform = 'translate(0, 0) scale(1) rotate(0deg)';
                        pixel.style.opacity = '0.9';
                        pixel.style.background = 'linear-gradient(135deg, #0ea5e9 0%, #22d3ee 100%)';
                        pixel.style.boxShadow = 'none';
                        pixel.classList.remove('active');
                    }
                });
            });
            
            pixelGrid.addEventListener('mouseleave', () => {
                // 延迟重置，创建波浪消散效果
                pixels.forEach((pixel, index) => {
                    const delay = index * 5;
                    setTimeout(() => {
                        pixel.style.transition = 'all 0.4s ease';
                        pixel.style.transform = 'translate(0, 0) scale(1) rotate(0deg)';
                        pixel.style.opacity = '0.9';
                        pixel.style.background = 'linear-gradient(135deg, #0ea5e9 0%, #22d3ee 100%)';
                        pixel.style.boxShadow = 'none';
                        pixel.classList.remove('active');
                        
                        setTimeout(() => {
                            pixel.style.transition = 'all 0.15s ease';
                        }, 400);
                    }, delay);
                });
            });
        }
        
        // 创建背景粒子
        if (brandParticles) {
            for (let i = 0; i < 30; i++) {
                const particle = document.createElement('div');
                particle.className = 'brand-particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 8 + 's';
                particle.style.animationDuration = (6 + Math.random() * 4) + 's';
                brandParticles.appendChild(particle);
            }
        }
        
        // 幕布拉起效果 - 滚动触发
        const curtainObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && entry.intersectionRatio > 0.2) {
                    setTimeout(() => {
                        curtainOverlay.classList.add('revealed');
                    }, 300);
                }
            });
        }, { 
            threshold: [0.1, 0.2, 0.3, 0.5],
            rootMargin: '0px 0px -100px 0px'
        });
        
        if (brandSection) {
            curtainObserver.observe(brandSection);
        }

        // 波浪线小球动画功能
        const waveContainer = document.getElementById('waveContainer');
        const movingBall = document.getElementById('movingBall');
        const timelinePoints = document.querySelectorAll('.timeline-point');
        
        if (waveContainer && movingBall && timelinePoints.length > 0) {
            let isPlaying = false;
            let ballX = 0;
            let containerX = 0;
            let animationId = null;
            let animationStartTime = null;
            let animationStarted = false; // 标记动画是否已开始过
            
            // 动画参数
            const animationDuration = 25000; // 25秒完成整个动画（增加时间以适应更多节点）
            const totalWaveWidth = 5000; // 波浪线总宽度
            const triggerDistance = 80; // 触发距离（增大以确保所有节点都能被触发）
            
            // 波浪线路径段定义（与SVG路径一致）
            const waveSegments = [
                { start: { x: 0, y: 400 }, control: { x: 300, y: 250 }, end: { x: 600, y: 400 } },
                { start: { x: 600, y: 400 }, control: { x: 900, y: 550 }, end: { x: 1200, y: 400 } },
                { start: { x: 1200, y: 400 }, control: { x: 1500, y: 250 }, end: { x: 1800, y: 400 } },
                { start: { x: 1800, y: 400 }, control: { x: 2100, y: 550 }, end: { x: 2400, y: 400 } },
                { start: { x: 2400, y: 400 }, control: { x: 2700, y: 250 }, end: { x: 3000, y: 400 } },
                { start: { x: 3000, y: 400 }, control: { x: 3300, y: 550 }, end: { x: 3600, y: 400 } },
                { start: { x: 3600, y: 400 }, control: { x: 3900, y: 250 }, end: { x: 4200, y: 400 } },
                { start: { x: 4200, y: 400 }, control: { x: 4500, y: 550 }, end: { x: 4800, y: 400 } },
                { start: { x: 4800, y: 400 }, control: { x: 4950, y: 325 }, end: { x: 5000, y: 400 } }
            ];
            
            // 根据X坐标计算Y坐标（沿着贝塞尔曲线）
            function getWaveY(x) {
                // 找到对应的曲线段
                const segment = waveSegments.find(seg => x >= seg.start.x && x <= seg.end.x);
                
                if (!segment) {
                    return 400; // 默认位置
                }
                
                // 计算在该段中的位置 (t从0到1)
                const segmentLength = segment.end.x - segment.start.x;
                const t = (x - segment.start.x) / segmentLength;
                
                // 二次贝塞尔曲线公式: B(t) = (1-t)2P0 + 2(1-t)tP1 + t2P2
                const mt = 1 - t;
                const y = mt * mt * segment.start.y + 
                          2 * mt * t * segment.control.y + 
                          t * t * segment.end.y;
                
                return y;
            }
            
            // 激活时间点
            function activatePoint(point) {
                if (!point.classList.contains('active')) {
                    point.classList.add('active');
                }
            }
            
            // 重置时间点
            function resetPoints() {
                timelinePoints.forEach(point => {
                    point.classList.remove('active');
                });
            }
            
            // 初始化时间点位置（根据X坐标计算Y坐标）
            function initPointPositions() {
                timelinePoints.forEach(point => {
                    const x = parseInt(point.dataset.x);
                    const y = getWaveY(x);
                    point.style.left = `${x}px`;
                    point.style.top = `${y}px`;
                });
            }
            
            // 动画循环
            function animate(currentTime) {
                if (!animationStartTime) {
                    animationStartTime = currentTime;
                }
                
                const elapsed = currentTime - animationStartTime;
                const progress = Math.min(elapsed / animationDuration, 1);
                
                // 计算小球位置
                ballX = progress * (totalWaveWidth - 200);
                
                // 获取波浪线上的Y坐标
                const ballY = getWaveY(ballX);
                
                // 更新小球位置
                movingBall.style.left = `${ballX}px`;
                movingBall.style.top = `${ballY}px`;
                
                // 计算背景移动（当小球超过屏幕中心时）
                const screenWidth = window.innerWidth;
                const screenCenter = screenWidth / 2;
                
                if (ballX > screenCenter) {
                    containerX = -(ballX - screenCenter);
                } else {
                    containerX = 0;
                }
                
                // 限制最大移动距离
                const maxContainerX = -(totalWaveWidth - screenWidth);
                containerX = Math.max(maxContainerX, containerX);
                
                waveContainer.style.transform = `translateX(${containerX}px)`;
                
                // 检测碰撞
                timelinePoints.forEach(point => {
                    const pointX = parseInt(point.dataset.x);
                    const distance = Math.abs(ballX - pointX);
                    
                    if (distance < triggerDistance) {
                        activatePoint(point);
                    }
                });
                
                // 检查动画是否完成
                if (progress < 1) {
                    animationId = requestAnimationFrame(animate);
                } else {
                    isPlaying = false;
                    // 触发波浪线拉直动画
                    straightenWaveLine();
                }
            }
            
            // 波浪线拉直动画 - 转为竖直布局并显示新时间线
            function straightenWaveLine() {
                const wavePath = document.getElementById('wavePath');
                const waveGradient = document.getElementById('waveGradientLong');
                const startX = 200; // 竖直线的X坐标（靠左）
                const startY = 80; // 第一个节点的Y坐标
                const spacing = 55; // 节点间距（增大以避免卡片遮盖）
                const lineLength = 1800; // 竖直线长度
                
                // 1. 修改渐变方向为竖直（从上到下）
                if (waveGradient) {
                    waveGradient.setAttribute('x1', '0%');
                    waveGradient.setAttribute('y1', '0%');
                    waveGradient.setAttribute('x2', '0%');
                    waveGradient.setAttribute('y2', '100%');
                }
                
                // 2. 将波浪线改为竖直线
                if (wavePath) {
                    wavePath.setAttribute('d', `M ${startX} 0 L ${startX} ${lineLength}`);
                }
                
                // 3. 等待波浪线动画开始后，卡片碎裂/淡出
                setTimeout(() => {
                    // 将所有节点改为竖直排列
                    timelinePoints.forEach((point, index) => {
                        const targetY = startY + index * spacing;
                        point.style.left = `${startX}px`;
                        point.style.top = `${targetY}px`;
                        
                        // 卡片碎裂淡出效果
                        const content = point.querySelector('.point-content');
                        if (content) {
                            content.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                            content.style.opacity = '0';
                            content.style.transform = 'translateY(-50%) scale(0.8) rotate(5deg)';
                            content.style.filter = 'blur(5px)';
                        }
                    });
                    
                    // 4. 隐藏小球
                    movingBall.style.transition = 'all 0.5s ease-out';
                    movingBall.style.opacity = '0';
                    movingBall.style.transform = 'translate(-50%, -50%) scale(0)';
                    
                    // 5. 重置容器位置，竖线居中显示
                    setTimeout(() => {
                        const screenWidth = window.innerWidth;
                        const targetX = screenWidth / 2; // 屏幕中心
                        const adjustedX = -(startX - targetX);
                        waveContainer.style.transition = 'transform 1.2s cubic-bezier(0.4, 0, 0.2, 1)';
                        waveContainer.style.transform = `translateX(${adjustedX}px)`;
                        
                        // 6. 显示新的竖直时间线
                        setTimeout(() => {
                            showVerticalTimeline(startY, spacing);
                        }, 800);
                    }, 400);
                }, 100);
            }
            
            // 显示新的竖直时间线
            function showVerticalTimeline(startY, spacing) {
                const events = [
                    { year: '2010年', month: '6月', content: '申朴信息成立' },
                    { year: '2010年', month: '', content: '与阿里巴巴集团签署协议<br>成为阿里IT服务供应商' },
                    { year: '2011年', month: '', content: '成为中国平安集团IT供应商' },
                    { year: '2012年', month: '', content: '成为中国太平集团IT框架合作伙伴' },
                    { year: '2013年', month: '', content: '获得上海市软件企业称号，获得ISO27001认证' },
                    { year: '2014年', month: '', content: '研发的mPortal移动信息管理私有云平台获得上海市创新基金奖励' },
                    { year: '2015年', month: '', content: '同太平洋保险、中英人寿、长城人寿、前海人寿建立框架合作关系' },
                    { year: '2015年', month: '', content: '获得上海市高新技术企业称号' },
                    { year: '2016年', month: '11月', content: '成功登录新三板，股票代码 870221' },
                    { year: '2016年', month: '', content: '通过软件能力成熟度模型<br>CMMI3级认证' },
                    { year: '2017年', month: '', content: '荣获上海市科技小巨人<br>培育企业资格' },
                    { year: '2017年', month: '', content: '荣获全国创新创业大赛优胜奖' },
                    { year: '2018年', month: '', content: '荣获上海市研发机构认证' },
                    { year: '2018年', month: '', content: '荣获上海市浦东新区科技发展基金重点培育企业' },
                    { year: '2019年', month: '', content: '通过ISO9001质量认证' },
                    { year: '2020年', month: '', content: '荣获上海市科技小巨人资格' },
                    { year: '2021年', month: '', content: '获得上海市专精特新中小企业称号' },
                    { year: '2022年', month: '1月', content: '1月通过lS020000信息技术服务<br>管理体系认证' },
                    { year: '2022年', month: '', content: '成为蚂蚁集团框架服务商' },
                    { year: '2023年', month: '3月', content: '3月公司通过软件能力成熟度模型<br>CMMI5级认证' },
                    { year: '2024年', month: '4月', content: '获得华为-HarmonyOS开发服务商、生态市场服务商称号' },
                    { year: '2024年', month: '9月', content: '通过ISO22301业务连续性管理体系、ISO45001职业健康安全管理体系认证' },
                    { year: '2024年', month: '12月', content: '获得2024第八届北交所/新三板年度风云榜-成长性卓越企业奖项' },
                    { year: '2025年', month: '3月', content: '通过高新技术企业复审' },
                    { year: '2025年', month: '8月', content: '通过TMMI3认证' },
                    { year: '2025年', month: '12月', content: '收购赫里普达成战略合作' }
                ];
                
                // 创建新的时间线容器
                const container = document.querySelector('.timeline-animation-container');
                if (!container) return;
                
                // 清空原有内容
                const existingTimeline = container.querySelector('.vertical-timeline');
                if (existingTimeline) existingTimeline.remove();
                
                // 创建新的竖直时间线
                const verticalTimeline = document.createElement('div');
                verticalTimeline.className = 'vertical-timeline absolute';
                verticalTimeline.style.left = '0';
                verticalTimeline.style.top = '0';
                verticalTimeline.style.width = '100%';
                verticalTimeline.style.height = '100%';
                verticalTimeline.style.pointerEvents = 'none';
                
                // 竖直线水平居中
                const screenWidth = window.innerWidth;
                const lineX = screenWidth / 2;
                
                // 创建竖直线
                const verticalLine = document.createElement('div');
                verticalLine.className = 'vertical-line absolute';
                verticalLine.style.left = `${lineX}px`;
                verticalLine.style.top = '0';
                verticalLine.style.width = '3px';
                verticalLine.style.height = '100%';
                verticalLine.style.background = 'linear-gradient(to bottom, #8b5cf6, #3b82f6, #06b6d4, #10b981, #f59e0b, #ef4444)';
                verticalLine.style.borderRadius = '2px';
                verticalLine.style.boxShadow = '0 0 20px rgba(139, 92, 246, 0.5)';
                verticalLine.style.opacity = '0';
                verticalLine.style.transition = 'opacity 0.8s ease-out';
                verticalTimeline.appendChild(verticalLine);
                
                // 创建事件项
                events.forEach((event, index) => {
                    const eventItem = document.createElement('div');
                    eventItem.className = 'event-item absolute';
                    const yPos = startY + index * spacing;
                    eventItem.style.left = `${lineX}px`;
                    eventItem.style.top = `${yPos}px`;
                    eventItem.style.opacity = '0';
                    
                    // 左右交错排列：偶数在左，奇数在右
                    const isLeft = index % 2 === 0;
                    const cardTranslate = isLeft ? 'translateX(-100%)' : 'translateX(0)';
                    
                    eventItem.style.transform = `${cardTranslate} scale(0.9)`;
                    eventItem.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
                    
                    eventItem.innerHTML = `
                        <div class="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white border-2 border-purple-500 shadow-lg" style="z-index: 10;"></div>
                        <div class="absolute top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg border border-purple-100 max-w-[calc(100vw-60px)] md:max-w-[380px]"
                             style="min-width: 200px;
                                    ${isLeft ? 'right: 30px;' : 'left: 30px;'}">
                            <div class="px-5 py-4">
                                <div class="flex items-baseline gap-2 ${isLeft ? 'justify-end' : 'justify-start'} mb-3">
                                    <span class="text-base font-bold text-purple-600">${event.year}</span>
                                    ${event.month ? `<span class="text-sm font-semibold text-slate-600">${event.month}</span>` : ''}
                                </div>
                                <p class="text-sm text-slate-700 leading-relaxed" style="text-align: ${isLeft ? 'right' : 'left'};">${event.content}</p>
                            </div>
                        </div>
                    `;
                    
                    verticalTimeline.appendChild(eventItem);
                    
                    // 依次显示动画
                    setTimeout(() => {
                        eventItem.style.opacity = '1';
                        eventItem.style.transform = `${cardTranslate} scale(1)`;
                    }, index * 120); // 每个事件间隔120ms
                });
                
                // 显示竖直线
                setTimeout(() => {
                    verticalLine.style.opacity = '1';
                }, 200);
                
                container.appendChild(verticalTimeline);
            }
            
            // 页面加载时初始化
            initPointPositions();
            
            // Intersection Observer - 当动画区域进入视口时自动播放
            const animationSection = document.querySelector('.timeline-animation-container');
            if (animationSection) {
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting && !isPlaying && !animationStarted) {
                            // 重置状态
                            ballX = 0;
                            containerX = 0;
                            animationStartTime = null;
                            movingBall.style.left = '0px';
                            movingBall.style.top = '400px';
                            waveContainer.style.transform = 'translateX(0)';
                            resetPoints();
                            
                            // 开始动画
                            isPlaying = true;
                            animationStarted = true;
                            animationId = requestAnimationFrame(animate);
                        }
                    });
                }, {
                    threshold: 0.3 // 当30%可见时触发
                });
                
                observer.observe(animationSection);
            }
            
            // 初始化
            resetAnimation();
        }

        // Three.js 3D地球功能
        function initDeliveryCenters() {
            const container = document.getElementById('globeContainer');
            const canvas = document.getElementById('threeGlobe');
            const counters = document.querySelectorAll('.delivery-centers-section .counter');
            const deliveryCards = document.querySelectorAll('.delivery-card');

            if (!canvas) {
                console.error('Canvas not found');
                return;
            }
            console.log('initDeliveryCenters: canvas found, setting up observer');

            // 使用 IntersectionObserver 等待元素进入视口
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        console.log('Canvas is intersecting, initializing Three.js');
                        // 等待一小段时间确保布局完成
                        setTimeout(() => {
                            initThreeJS(canvas, counters, deliveryCards);
                        }, 300);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });

            observer.observe(canvas.parentElement);
        }

        function initThreeJS(canvas, counters, deliveryCards) {
            console.log('initThreeJS started');
            // 检查 Three.js 是否加载
            if (typeof THREE === 'undefined') {
                console.error('THREE.js not loaded!');
                return;
            }
            console.log('THREE.js is loaded');

            // 获取容器尺寸
            const container = canvas.parentElement;
            let width = container.clientWidth;
            let height = container.clientHeight;
            console.log('Container size:', width, height);

            // 如果尺寸为0，使用默认值
            if (width === 0) width = 800;
            if (height === 0) height = 500;

            // 交付中心数据 - 真实经纬度坐标
            const deliveryCenters = [
                { name: '肇庆', desc: '广东省肇庆市', lat: 23.05, lng: 112.47, region: '华南地区-粤港澳大湾区' },
                { name: '临沂', desc: '山东省临沂市', lat: 35.07, lng: 118.35, region: '华东地区-山东省' },
                { name: '海阳', desc: '山东省海阳市', lat: 36.77, lng: 121.18, region: '华东地区-山东省' },
                { name: '赣江新区', desc: '江西省赣江新区', lat: 28.68, lng: 115.90, region: '华东地区-江西省' },
                { name: '韶关', desc: '广东省韶关市', lat: 24.81, lng: 113.59, region: '华南地区-粤港澳大湾区' },
                { name: '乌镇', desc: '浙江省嘉兴市乌镇', lat: 30.75, lng: 120.49, region: '华东地区-长三角' },
                { name: '湛江', desc: '广东省湛江市', lat: 21.27, lng: 110.36, region: '华南地区-粤港澳大湾区' },
                { name: '呼和浩特', desc: '内蒙古呼和浩特市', lat: 40.84, lng: 111.75, region: '华北地区-内蒙古' },
                { name: '丽水', desc: '浙江省丽水市', lat: 28.45, lng: 119.92, region: '华东地区-长三角' },
                { name: '银川', desc: '宁夏银川市', lat: 38.49, lng: 106.23, region: '西北地区-宁夏' },
                { name: '南昌', desc: '江西省南昌市', lat: 28.68, lng: 115.86, region: '华东地区-江西省' }
            ];

            // 创建场景
            const scene = new THREE.Scene();

            // 创建相机
            const camera = new THREE.PerspectiveCamera(
                50,
                width / height,
                0.1,
                1000
            );
            // 相机初始在远距离
            camera.position.set(0, 0, 15);
            
            // 初始动画：从远处拉近的参数
            const targetZoom = 2.5;   // 目标位置
            let zoomStartTime = null;
            let zoomCompleted = false;
            const zoomDuration = 2500;        // 动画持续时间（毫秒）
            const zoomStartDelay = 200;       // 延迟开始（毫秒）
            const initialZ = 8;

            // 创建渲染器
            const renderer = new THREE.WebGLRenderer({
                canvas: canvas,
                antialias: true,
                alpha: true
            });
            renderer.setSize(width, height);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

            // 创建 CSS2DRenderer 用于显示城市标签
            const labelRenderer = new THREE.CSS2DRenderer();
            labelRenderer.setSize(width, height);
            labelRenderer.domElement.style.position = 'absolute';
            labelRenderer.domElement.style.top = '0';
            labelRenderer.domElement.style.left = '0';
            labelRenderer.domElement.style.pointerEvents = 'none';
            container.appendChild(labelRenderer.domElement);

            // 地球纹理加载管理器
            const textureLoader = new THREE.TextureLoader();
            const loadingManager = new THREE.LoadingManager();
            let texturesLoaded = 0;
            const totalTextures = 4;

            loadingManager.onProgress = (url, loaded, total) => {
                texturesLoaded++;
                console.log(`地球纹理加载中: ${texturesLoaded}/${totalTextures}`);
            };

            // 本地地球纹理资源（已下载到服务器）
            const earthTextures = {
                map: 'textures/earth_atmos_2048.jpg',
                normalMap: 'textures/earth_normal_2048.jpg',
                specularMap: 'textures/earth_specular_2048.jpg',
                cloudsMap: 'textures/earth_clouds_1024.png'
            };

            // 创建地球（使用真实地球纹理）
            const globeGeometry = new THREE.SphereGeometry(1.5, 64, 64);
            
            // 先创建基础材质
            const globeMaterial = new THREE.MeshPhongMaterial({
                color: 0xffffff,
                specular: 0x333333,
                shininess: 15
            });
            
            const globe = new THREE.Mesh(globeGeometry, globeMaterial);
            // 初始旋转，让中国区域面向相机（用户调试后确定的角度）
            globe.rotation.y = Math.PI * (165 / 180);
            globe.rotation.x = Math.PI * (40 / 180);
            scene.add(globe);

            // 添加中国边界线
            function createChinaBorderLine() {
                // 中国完整边界经纬度坐标（较精确版）
                const chinaBorderCoords = [
                    // 起点-辽宁丹东（朝鲜边界）
                    [124.4, 39.9],
                    [124.3, 39.5],
                    // 鸭绿江口-辽宁
                    [124.1, 39.2],
                    [123.8, 38.7],
                    // 朝鲜边界-辽宁段
                    [123.6, 38.3],
                    [123.2, 37.8],
                    [122.7, 37.2],
                    // 辽东半岛
                    [122.1, 37.0],
                    [121.8, 36.8],
                    // 山东半岛尖角
                    [122.1, 36.5],
                    [122.5, 35.8],
                    // 青岛外海
                    [121.2, 35.5],
                    [120.8, 35.2],
                    // 威海-烟台
                    [122.1, 37.2],
                    [122.4, 37.5],
                    [122.1, 37.8],
                    // 渤海海峡
                    [121.8, 38.0],
                    [121.5, 38.3],
                    // 辽东湾
                    [121.2, 39.5],
                    [120.8, 40.0],
                    // 辽宁陆地边界
                    [120.5, 40.5],
                    [120.2, 41.0],
                    [119.8, 41.5],
                    // 辽宁-吉林边界
                    [119.5, 42.0],
                    [119.2, 42.5],
                    // 吉林边界
                    [118.8, 43.0],
                    [118.5, 43.5],
                    // 黑龙江边界
                    [118.2, 44.0],
                    [117.8, 44.5],
                    [117.5, 45.0],
                    [117.2, 45.5],
                    // 兴安盟-呼伦贝尔
                    [116.8, 46.0],
                    [116.5, 46.5],
                    [116.2, 47.0],
                    [115.8, 47.5],
                    // 内蒙古-黑龙江边界
                    [115.5, 48.0],
                    [115.2, 48.5],
                    [114.8, 49.0],
                    // 大兴安岭
                    [114.5, 49.5],
                    [114.2, 50.0],
                    [113.8, 50.5],
                    // 黑龙江右岸
                    [113.5, 51.0],
                    [113.2, 51.5],
                    [112.8, 52.0],
                    // 漠河
                    [122.5, 53.5],
                    [123.0, 53.8],
                    // 黑龙江上游
                    [120.5, 53.2],
                    [119.5, 52.8],
                    // 额尔古纳河
                    [119.0, 52.3],
                    [118.5, 52.0],
                    // 满洲里
                    [117.5, 49.6],
                    // 阿尔山
                    [119.9, 47.2],
                    // 呼伦贝尔草原
                    [118.2, 49.2],
                    [117.5, 48.8],
                    // 额济纳旗
                    [101.0, 42.0],
                    // 甘肃-内蒙古边界
                    [101.5, 41.5],
                    [102.0, 41.0],
                    [102.5, 40.5],
                    // 阿尔金山
                    [87.5, 40.0],
                    [87.0, 39.5],
                    [86.5, 39.0],
                    // 昆仑山
                    [86.0, 38.5],
                    [85.5, 38.0],
                    [85.0, 37.5],
                    // 乔戈里峰
                    [76.0, 35.8],
                    // 喀喇昆仑山口
                    [76.0, 35.5],
                    // 克什米尔-巴基斯坦争议区
                    [75.5, 35.2],
                    [75.0, 34.8],
                    // 锡尔河
                    [74.5, 34.5],
                    [74.0, 34.2],
                    // 阿克赛钦
                    [78.5, 35.0],
                    [79.0, 34.5],
                    [79.5, 34.0],
                    // 和田
                    [79.9, 37.1],
                    // 喀什
                    [75.9, 39.5],
                    // 塔什库尔干
                    [75.2, 37.8],
                    // 克什米尔-阿富汗边界
                    [71.0, 37.0],
                    [70.5, 37.5],
                    // 瓦罕走廊
                    [71.5, 37.0],
                    [72.0, 37.2],
                    [72.5, 37.5],
                    // 塔吉克斯坦边界
                    [73.0, 37.2],
                    [73.5, 37.5],
                    [74.0, 37.8],
                    // 帕米尔高原
                    [74.5, 38.0],
                    [75.0, 38.3],
                    [75.5, 38.5],
                    // 吉尔吉斯斯坦边界
                    [76.0, 38.8],
                    [76.5, 39.0],
                    [77.0, 39.2],
                    // 天山
                    [77.5, 39.5],
                    [78.0, 39.8],
                    [78.5, 40.0],
                    // 哈萨克斯坦边界
                    [79.0, 40.2],
                    [79.5, 40.5],
                    [80.0, 40.8],
                    // 赛里木湖
                    [81.0, 41.2],
                    [81.5, 41.5],
                    [82.0, 41.8],
                    // 霍尔果斯
                    [80.5, 44.2],
                    // 阿拉山口
                    [82.5, 45.2],
                    // 艾比湖
                    [82.8, 44.9],
                    // 克拉玛依
                    [84.8, 45.6],
                    // 阿尔泰
                    [90.0, 48.5],
                    [90.5, 49.0],
                    [91.0, 49.5],
                    [91.5, 50.0],
                    [92.0, 50.5],
                    // 呼伦贝尔
                    [119.0, 50.8],
                    [120.0, 51.0],
                    [121.0, 51.2],
                    // 满洲里
                    [117.5, 49.6],
                    // 返回起点-辽宁
                    [124.4, 39.9]
                ];

                // 将坐标转换为3D点
                const points = [];
                chinaBorderCoords.forEach(coord => {
                    const lng = coord[0];
                    const lat = coord[1];
                    const phi = (90 - lat) * (Math.PI / 180);
                    const theta = (lng - 180) * (Math.PI / 180);
                    const r = 1.502; // 稍微高出球面
                    const x = -r * Math.sin(phi) * Math.cos(theta);
                    const y = r * Math.cos(phi);
                    const z = r * Math.sin(phi) * Math.sin(theta);
                    points.push(new THREE.Vector3(x, y, z));
                });

                // 创建曲线
                const curve = new THREE.CatmullRomCurve3(points, true); // 闭合曲线
                const curvePoints = curve.getPoints(1000);
                
                const geometry = new THREE.BufferGeometry().setFromPoints(curvePoints);
                const material = new THREE.LineBasicMaterial({ 
                    color: 0xff4444, 
                    linewidth: 2,
                    transparent: true,
                    opacity: 0.9
                });
                const borderLine = new THREE.Line(geometry, material);
                return borderLine;
            }

            const chinaBorder = createChinaBorderLine();
            globe.add(chinaBorder); // 作为地球子对象，跟随旋转

            // 添加台湾边界线（单独绘制）
            function createTaiwanBorderLine() {
                const taiwanCoords = [
                    [121.9, 25.2], // 富贵角
                    [121.5, 24.5], // 三貂角
                    [121.8, 24.0], // 鼻头角
                    [122.0, 23.5], // 三貂角
                    [121.9, 22.5], // 鹅銮鼻
                    [121.2, 22.0], // 猫鼻头
                    [120.7, 22.0], // 垦丁
                    [120.3, 22.5], // 满州
                    [120.2, 23.5], // 大武
                    [120.8, 24.0], // 成功
                    [121.4, 24.8], // 苏澳
                    [121.9, 25.2]  // 返回起点
                ];

                const points = [];
                taiwanCoords.forEach(coord => {
                    const lng = coord[0];
                    const lat = coord[1];
                    const phi = (90 - lat) * (Math.PI / 180);
                    const theta = (lng - 180) * (Math.PI / 180);
                    const r = 1.502;
                    const x = -r * Math.sin(phi) * Math.cos(theta);
                    const y = r * Math.cos(phi);
                    const z = r * Math.sin(phi) * Math.sin(theta);
                    points.push(new THREE.Vector3(x, y, z));
                });

                const curve = new THREE.CatmullRomCurve3(points, true);
                const curvePoints = curve.getPoints(200);
                
                const geometry = new THREE.BufferGeometry().setFromPoints(curvePoints);
                const material = new THREE.LineBasicMaterial({ 
                    color: 0xff6644, 
                    linewidth: 2,
                    transparent: true,
                    opacity: 0.9
                });
                return new THREE.Line(geometry, material);
            }

            const taiwanBorder = createTaiwanBorderLine();
            globe.add(taiwanBorder);

            // 添加南海断续线
            function createSouthChinaSeaLine() {
                const nanhaiCoords = [
                    // 东沙群岛
                    [[116.7, 20.7], [116.8, 20.7], [116.8, 20.6], [116.7, 20.6], [116.7, 20.7]],
                    // 西沙群岛
                    [[111.5, 16.5], [112.0, 16.5], [112.0, 16.0], [111.5, 16.0], [111.5, 16.5]],
                    // 中沙群岛
                    [[117.5, 16.0], [117.7, 16.0], [117.7, 15.8], [117.5, 15.8], [117.5, 16.0]],
                    // 南沙群岛（太平岛等）
                    [[114.5, 10.5], [115.0, 10.5], [115.0, 10.0], [114.5, 10.0], [114.5, 10.5]],
                    // 南沙群岛（曾母暗沙）
                    [[111.5, 3.5], [112.0, 3.5], [112.0, 3.0], [111.5, 3.0], [111.5, 3.5]]
                ];

                const points = [];
                // 绘制断续线U形线
                const duanxuCoords = [
                    [112.0, 22.0], // 海南岛
                    [113.5, 18.5],
                    [115.0, 15.0],
                    [117.0, 12.0],
                    [118.0, 10.5],
                    [117.0, 8.0],
                    [114.0, 6.0],
                    [111.0, 5.0],
                    [109.0, 6.0],
                    [106.5, 8.0],
                    [106.5, 10.0],
                    [109.0, 12.0],
                    [111.0, 14.0],
                    [112.0, 17.0],
                    [112.0, 22.0]
                ];

                duanxuCoords.forEach(coord => {
                    const lng = coord[0];
                    const lat = coord[1];
                    const phi = (90 - lat) * (Math.PI / 180);
                    const theta = (lng - 180) * (Math.PI / 180);
                    const r = 1.502;
                    const x = -r * Math.sin(phi) * Math.cos(theta);
                    const y = r * Math.cos(phi);
                    const z = r * Math.sin(phi) * Math.sin(theta);
                    points.push(new THREE.Vector3(x, y, z));
                });

                const curve = new THREE.CatmullRomCurve3(points, false);
                const curvePoints = curve.getPoints(300);
                
                const geometry = new THREE.BufferGeometry().setFromPoints(curvePoints);
                const material = new THREE.LineDashedMaterial({ 
                    color: 0xffaa00, 
                    linewidth: 2,
                    dashSize: 0.05,
                    gapSize: 0.03,
                    transparent: true,
                    opacity: 0.8
                });
                const line = new THREE.Line(geometry, material);
                line.computeLineDistances();
                return line;
            }

            const nanhaiLine = createSouthChinaSeaLine();
            globe.add(nanhaiLine);

            // 加载地球纹理（异步加载）
            textureLoader.load(
                earthTextures.map,
                (texture) => {
                    texture.colorSpace = THREE.SRGBColorSpace;
                    globeMaterial.map = texture;
                    globeMaterial.needsUpdate = true;
                    console.log('地球表面纹理加载完成');
                },
                undefined,
                (error) => {
                    console.error('地球表面纹理加载失败，使用纯色材质:', error);
                    // 加载失败时使用纯蓝色
                    globeMaterial.color.setHex(0x1e40af);
                }
            );

            // 创建法线贴图材质（用于地形起伏效果）
            const normalMaterial = new THREE.MeshPhongMaterial({
                color: 0xffffff,
                specular: 0x333333,
                shininess: 15
            });
            textureLoader.load(
                earthTextures.normalMap,
                (texture) => {
                    texture.colorSpace = THREE.SRGBColorSpace;
                    normalMaterial.normalMap = texture;
                    globeMaterial.normalMap = texture;
                    globeMaterial.normalScale = new THREE.Vector2(0.5, 0.5);
                    globeMaterial.needsUpdate = true;
                    console.log('地球法线贴图加载完成');
                },
                undefined,
                (error) => {
                    console.warn('地球法线贴图加载失败:', error);
                }
            );

            // 加载高光贴图（用于海洋反射）
            textureLoader.load(
                earthTextures.specularMap,
                (texture) => {
                    texture.colorSpace = THREE.SRGBColorSpace;
                    globeMaterial.specularMap = texture;
                    globeMaterial.needsUpdate = true;
                    console.log('地球高光贴图加载完成');
                },
                undefined,
                (error) => {
                    console.warn('地球高光贴图加载失败:', error);
                }
            );

            // 创建云层（单独层）
            const cloudsGeometry = new THREE.SphereGeometry(1.52, 64, 64);
            const cloudsMaterial = new THREE.MeshPhongMaterial({
                color: 0xffffff,
                transparent: true,
                opacity: 0.3,
                depthWrite: false
            });
            const clouds = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
            clouds.rotation.y = Math.PI * (165 / 180);
            clouds.rotation.x = Math.PI * (40 / 180);
            scene.add(clouds);

            // 加载云层纹理
            textureLoader.load(
                earthTextures.cloudsMap,
                (texture) => {
                    texture.colorSpace = THREE.SRGBColorSpace;
                    cloudsMaterial.map = texture;
                    cloudsMaterial.needsUpdate = true;
                    console.log('地球云层纹理加载完成');
                },
                undefined,
                (error) => {
                    console.warn('地球云层纹理加载失败:', error);
                }
            );

            // 添加大气层光晕效果
            const atmosphereGeometry = new THREE.SphereGeometry(1.58, 64, 64);
            const atmosphereMaterial = new THREE.MeshPhongMaterial({
                color: 0x4a90d9,
                transparent: true,
                opacity: 0.15,
                side: THREE.BackSide,
                blending: THREE.AdditiveBlending
            });
            const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
            // 初始旋转，让大气层与地球同步
            atmosphere.rotation.y = Math.PI * (165 / 180);
            atmosphere.rotation.x = Math.PI * (40 / 180);
            scene.add(atmosphere);

            // 添加外层大气辉光
            const glowGeometry = new THREE.SphereGeometry(1.65, 64, 64);
            const glowMaterial = new THREE.MeshBasicMaterial({
                color: 0x87ceeb,
                transparent: true,
                opacity: 0.08,
                side: THREE.BackSide,
                blending: THREE.AdditiveBlending
            });
            const glow = new THREE.Mesh(glowGeometry, glowMaterial);
            glow.rotation.y = Math.PI * (165 / 180);
            glow.rotation.x = Math.PI * (40 / 180);
            scene.add(glow);

            // 添加线框
            const wireframeGeometry = new THREE.WireframeGeometry(globeGeometry);
            const wireframeMaterial = new THREE.LineBasicMaterial({
                color: 0x22d3ee,
                transparent: true,
                opacity: 0.15
            });
            const wireframe = new THREE.LineSegments(wireframeGeometry, wireframeMaterial);
            // 初始旋转，让线框与地球同步
            wireframe.rotation.y = Math.PI * (165 / 180);
            wireframe.rotation.x = Math.PI * (40 / 180);
            scene.add(wireframe);

            // 添加光源 - 更真实的光照效果
            const ambientLight = new THREE.AmbientLight(0x404040, 0.8);
            scene.add(ambientLight);

            // 主光源 - 模拟太阳
            const sunLight = new THREE.DirectionalLight(0xffffff, 1.2);
            sunLight.position.set(5, 3, 5);
            scene.add(sunLight);

            // 补光 - 让阴影面也有一定光照
            const fillLight = new THREE.DirectionalLight(0x6bb3d9, 0.3);
            fillLight.position.set(-5, 0, -5);
            scene.add(fillLight);

            // 边缘光 - 增强大气层效果
            const rimLight = new THREE.PointLight(0x87ceeb, 0.5);
            rimLight.position.set(-3, 2, 3);
            scene.add(rimLight);

            // 经纬度转3D坐标
            const markers = [];
            const markerMeshes = [];  // 只保存球体标记，用于hover检测
            const cityLabels = [];  // 保存城市标签对象
            deliveryCenters.forEach((center, index) => {
                // 使用真实地理位置
                const position = latLngToVector3(center.lat, center.lng, 1.5);

                // 标记点 - 更大更亮
                const markerGeometry = new THREE.SphereGeometry(0.02, 16, 16);  // 缩小标记点
                const markerMaterial = new THREE.MeshBasicMaterial({
                    color: 0x00ffff
                });
                const marker = new THREE.Mesh(markerGeometry, markerMaterial);
                marker.position.copy(position);
                marker.userData = { center, index };
                globe.add(marker); // 作为地球的子对象
                markers.push(marker);
                markerMeshes.push(marker);  // 用于hover检测

                // 创建城市名称标签
                const labelDiv = document.createElement('div');
                labelDiv.className = 'city-label';
                labelDiv.textContent = center.name;
                const cityLabel = new THREE.CSS2DObject(labelDiv);
                cityLabel.position.copy(position.clone().multiplyScalar(1.25));
                cityLabel.userData = { basePosition: position.clone() }; // 保存基础位置
                scene.add(cityLabel); // 添加到场景而不是地球
                cityLabels.push(cityLabel);
            });

            // 获取提示框元素
            const tooltip = document.getElementById('markerTooltip');
            const debugPanel = document.getElementById('markerDebugPanel');
            const debugToggle = document.getElementById('markerDebugToggle');
            const debugCityName = document.getElementById('debugCityName');
            const debugLng = document.getElementById('debugLng');
            const debugLat = document.getElementById('debugLat');

            // 标记点调试功能
            let isDebugMode = false;
            let selectedMarker = null;
            let isDraggingMarker = false;

            // 经纬度转3D坐标函数
            function latLngToVector3(lat, lng, radius) {
                const phi = (90 - lat) * (Math.PI / 180);
                const theta = (lng - 180) * (Math.PI / 180);
                const x = -radius * Math.sin(phi) * Math.cos(theta);
                const y = radius * Math.cos(phi);
                const z = radius * Math.sin(phi) * Math.sin(theta);
                return new THREE.Vector3(x, y, z);
            }

            // 3D坐标转经纬度函数
            function vector3ToLatLng(position, radius) {
                const normalized = position.clone().normalize();
                const lat = 90 - Math.acos(normalized.y) * (180 / Math.PI);
                const lng = Math.atan2(normalized.z, -normalized.x) * (180 / Math.PI) + 180;
                return { lat: lat.toFixed(2), lng: lng.toFixed(2) };
            }

            // 关闭按钮点击事件
            const closeDebugBtn = document.getElementById('closeDebugPanel');
            if (closeDebugBtn) {
                closeDebugBtn.addEventListener('click', () => {
                    // 隐藏面板但保持调试模式
                    debugPanel.style.display = 'none';
                    debugPanel.dataset.pinned = 'false';
                });
            }

            // 调试按钮点击事件
            debugToggle.addEventListener('click', () => {
                isDebugMode = !isDebugMode;
                debugToggle.classList.toggle('active', isDebugMode);
                canvas.classList.toggle('drag-mode', isDebugMode);
                
                if (!isDebugMode) {
                    // 退出调试模式
                    if (selectedMarker) {
                        selectedMarker = null;
                    }
                    debugCityName.textContent = '-';
                    debugLng.textContent = '-';
                    debugLat.textContent = '-';
                    debugPanel.style.display = 'none';
                    debugPanel.dataset.pinned = 'false';
                } else {
                    // 进入调试模式，显示面板
                    debugPanel.style.display = 'block';
                    debugPanel.dataset.pinned = 'true';
                }
            });

            // 默认隐藏调试面板
            debugPanel.style.display = 'none';
            debugPanel.dataset.pinned = 'false';

            // 边界线显示控制
            const borderToggle = document.getElementById('borderToggle');
            if (borderToggle) {
                borderToggle.addEventListener('change', (e) => {
                    const visible = e.target.checked;
                    if (chinaBorder) chinaBorder.visible = visible;
                    if (taiwanBorder) taiwanBorder.visible = visible;
                    if (nanhaiLine) nanhaiLine.visible = visible;
                });
            }

            // Raycaster for hover detection
            const raycaster = new THREE.Raycaster();
            const mouse = new THREE.Vector2();
            let hoveredMarker = null;

            // 鼠标移动事件 - 检测hover和标记点拖动
            canvas.addEventListener('mousemove', (e) => {
                const rect = canvas.getBoundingClientRect();
                mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
                mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

                // 调试模式下的标记点拖动
                if (isDebugMode && isDraggingMarker && selectedMarker) {
                    // 更新raycaster
                    raycaster.setFromCamera(mouse, camera);
                    
                    // 计算球面上的新位置
                    const intersects = raycaster.intersectObject(globe);
                    if (intersects.length > 0) {
                        // 将世界坐标转换为globe的局部坐标
                        const worldPoint = intersects[0].point;
                        const localPos = globe.worldToLocal(worldPoint.clone());
                        
                        // 标记点是globe的子对象，设置局部位置
                        selectedMarker.position.copy(localPos);
                        
                        // 更新标签位置
                        const label = cityLabels[selectedMarker.userData.index];
                        if (label) {
                            // 标签在世界空间中，需要用世界坐标
                            const worldPos = new THREE.Vector3();
                            selectedMarker.getWorldPosition(worldPos);
                            const labelPos = worldPos.clone().normalize().multiplyScalar(1.3);
                            label.position.copy(labelPos);
                        }
                        
                        // 更新调试面板显示
                        const coords = vector3ToLatLng(localPos, 1.5);
                        debugLng.textContent = coords.lng + '°';
                        debugLat.textContent = coords.lat + '°';
                        
                        // 同时更新原始数据
                        selectedMarker.userData.center.lng = parseFloat(coords.lng);
                        selectedMarker.userData.center.lat = parseFloat(coords.lat);
                    }
                    return;
                }

                // 更新raycaster
                raycaster.setFromCamera(mouse, camera);

                // 检测与标记点的碰撞
                const intersects = raycaster.intersectObjects(markerMeshes);

                if (intersects.length > 0) {
                    const marker = intersects[0].object;
                    const center = marker.userData.center;

                    // 调试模式下忽略hover效果（由选中的标记点决定）
                    if (!isDebugMode) {
                        if (hoveredMarker !== marker) {
                            hoveredMarker = marker;

                            // 显示提示框
                            tooltip.innerHTML = `
                                <div class="city-name">${center.name}</div>
                                <div class="city-desc">${center.desc}</div>
                                <div class="city-region">${center.region}</div>
                            `;
                            tooltip.classList.add('visible');

                            // 高亮标记点
                            marker.material.color.setHex(0xffffff);
                            marker.scale.setScalar(1.3);
                        }
                    }

                    // 更新提示框位置 - 获取标记点的世界坐标
                    const worldPosition = new THREE.Vector3();
                    marker.getWorldPosition(worldPosition);

                    // 投影到屏幕空间
                    worldPosition.project(camera);

                    // 转换为屏幕坐标
                    const x = (worldPosition.x * 0.5 + 0.5) * rect.width;
                    const y = (-worldPosition.y * 0.5 + 0.5) * rect.height;

                    // 检查点是否在相机前方
                    if (worldPosition.z < 1) {
                        tooltip.style.left = `${x + 15}px`;
                        tooltip.style.top = `${y - 40}px`;
                        tooltip.style.opacity = '1';
                    } else {
                        tooltip.style.opacity = '0';
                    }
                } else {
                    if (hoveredMarker) {
                        // 恢复标记点
                        hoveredMarker.material.color.setHex(0x00ffff);
                        hoveredMarker.scale.setScalar(1);
                        hoveredMarker = null;

                        // 隐藏提示框
                        tooltip.classList.remove('visible');
                    }
                }
            });

            // 动画循环
            let isDragging = false;
            let isManualControl = false; // 默认使用惯性旋转模式
            let manualRotY = 165; // 手动Y轴角度（度数）
            let manualRotX = 40; // 手动X轴角度（度数）
            let previousMousePosition = { x: 0, y: 0 };
            let rotationSpeed = { x: 0, y: 0 };
            let lastMoveTime = 0; // 上次移动时间，用于检测是否在拖动

            // 初始化地球角度
            const initRotation = () => {
                const rotYRadians = manualRotY * Math.PI / 180;
                const rotXRadians = manualRotX * Math.PI / 180;
                
                globe.rotation.y = rotYRadians;
                globe.rotation.x = rotXRadians;
                clouds.rotation.y = rotYRadians;
                clouds.rotation.x = rotXRadians;
                atmosphere.rotation.y = rotYRadians;
                atmosphere.rotation.x = rotXRadians;
                glow.rotation.y = rotYRadians;
                glow.rotation.x = rotXRadians;
                wireframe.rotation.y = rotYRadians;
                wireframe.rotation.x = rotXRadians;
            };
            initRotation();

            function animate() {
                const currentTime = performance.now();
                requestAnimationFrame(animate);
                
                // 初始拉近动画
                if (zoomStartTime === null) {
                    zoomStartTime = currentTime;
                }
                
                const elapsed = currentTime - zoomStartTime - zoomStartDelay;
                
                // 只有动画未完成时才控制相机位置
                if (!zoomCompleted) {
                    if (elapsed < 0) {
                        // 延迟期间保持初始位置
                        camera.position.z = initialZ;
                    } else if (elapsed < zoomDuration) {
                        // 使用 easeOutQuart 缓动函数，实现丝滑减速效果
                        const t = elapsed / zoomDuration;
                        const easeOut = 1 - Math.pow(1 - t, 4);
                        camera.position.z = initialZ + (targetZoom - initialZ) * easeOut;
                    } else if (camera.position.z !== targetZoom) {
                        // 动画结束，确保到达目标位置
                        camera.position.z = targetZoom;
                        zoomCompleted = true;
                    }
                }
                
                // 手动控制模式 - 使用滑块设置的角度
                if (isManualControl && !isDragging) {
                    const rotYRadians = manualRotY * Math.PI / 180;
                    const rotXRadians = manualRotX * Math.PI / 180;
                    
                    globe.rotation.y = rotYRadians;
                    globe.rotation.x = rotXRadians;
                    clouds.rotation.y = rotYRadians;
                    clouds.rotation.x = rotXRadians;
                    atmosphere.rotation.y = rotYRadians;
                    atmosphere.rotation.x = rotXRadians;
                    glow.rotation.y = rotYRadians;
                    glow.rotation.x = rotXRadians;
                    wireframe.rotation.y = rotYRadians;
                    wireframe.rotation.x = rotXRadians;
                }

                // 手动拖拽旋转
                if (isDragging) {
                    // 鼠标按住不动时，逐渐减小速度
                    const timeSinceLastMove = currentTime - lastMoveTime;
                    if (timeSinceLastMove > 50) {
                        // 超过50ms没有移动，逐渐衰减速度
                        rotationSpeed.x *= 0.8;
                        rotationSpeed.y *= 0.8;
                    }
                    
                    // 只有速度足够大时才旋转
                    if (Math.abs(rotationSpeed.x) > 0.00001 || Math.abs(rotationSpeed.y) > 0.00001) {
                        globe.rotation.x += rotationSpeed.x;
                        globe.rotation.y += rotationSpeed.y;
                        clouds.rotation.x += rotationSpeed.x;
                        clouds.rotation.y += rotationSpeed.y;
                        atmosphere.rotation.x += rotationSpeed.x;
                        atmosphere.rotation.y += rotationSpeed.y;
                        glow.rotation.x += rotationSpeed.x;
                        glow.rotation.y += rotationSpeed.y;
                        wireframe.rotation.x += rotationSpeed.x;
                        wireframe.rotation.y += rotationSpeed.y;
                    }
                    
                    // 更新手动角度值（用于记录当前位置）
                    manualRotY = ((globe.rotation.y * 180 / Math.PI) % 360 + 360) % 360;
                    manualRotX = globe.rotation.x * 180 / Math.PI;
                }
                
                // 惯性阻尼效果 - 当不拖拽时应用减速
                if (!isDragging && !isManualControl) {
                    // 阻尼系数，越小减速越快
                    const dampingFactor = 0.92;
                    
                    // 检查速度是否足够小可以停止
                    const minSpeed = 0.00001;
                    
                    if (Math.abs(rotationSpeed.x) > minSpeed || Math.abs(rotationSpeed.y) > minSpeed) {
                        // 应用阻尼
                        rotationSpeed.x *= dampingFactor;
                        rotationSpeed.y *= dampingFactor;
                        
                        // 继续旋转
                        globe.rotation.x += rotationSpeed.x;
                        globe.rotation.y += rotationSpeed.y;
                        clouds.rotation.x += rotationSpeed.x;
                        clouds.rotation.y += rotationSpeed.y;
                        atmosphere.rotation.x += rotationSpeed.x;
                        atmosphere.rotation.y += rotationSpeed.y;
                        glow.rotation.x += rotationSpeed.x;
                        glow.rotation.y += rotationSpeed.y;
                        wireframe.rotation.x += rotationSpeed.x;
                        wireframe.rotation.y += rotationSpeed.y;
                        
                        // 更新手动角度值
                        manualRotY = ((globe.rotation.y * 180 / Math.PI) % 360 + 360) % 360;
                        manualRotX = globe.rotation.x * 180 / Math.PI;
                    } else {
                        // 速度太小，停止
                        rotationSpeed.x = 0;
                        rotationSpeed.y = 0;
                    }
                }

                // 更新城市标签位置（始终跟随地球旋转并面向相机）
                cityLabels.forEach((label, idx) => {
                    // 如果是调试模式下选中的标记点，使用其实际位置
                    if (isDebugMode && selectedMarker && selectedMarker.userData.index === idx) {
                        // 选中标记点的标签，需要将标记点的局部坐标转为世界坐标
                        const worldPos = new THREE.Vector3();
                        selectedMarker.getWorldPosition(worldPos);
                        const labelPos = worldPos.clone().normalize().multiplyScalar(1.3);
                        label.position.copy(labelPos);
                    } else {
                        // 普通标签，使用basePosition计算
                        const basePos = label.userData.basePosition;
                        // 应用地球的旋转
                        const rotatedPos = basePos.clone().applyQuaternion(globe.quaternion);
                        label.position.copy(rotatedPos);
                    }
                    // 始终面向相机
                    label.lookAt(camera.position);

                    // 判断标签是否在球背面（相对于相机）
                    // 使用向量点积判断：相机方向与标签方向的夹角
                    // 如果点积 < 0，说明标签在相机背后（背面）
                    const cameraDir = camera.position.clone().normalize();
                    const labelDir = label.position.clone().normalize();
                    const dotProduct = cameraDir.dot(labelDir);
                    
                    if (dotProduct < 0.1) {
                        label.visible = false;
                    } else {
                        label.visible = true;
                    }
                });

                renderer.render(scene, camera);
                labelRenderer.render(scene, camera);
            }

            animate();

            // 暴露控制函数到全局作用域
            window.setGlobeManualRotY = function(value) {
                manualRotY = value;
                isManualControl = true;
                rotationSpeed = { x: 0, y: 0 }; // 停止惯性
                const slider = document.getElementById('rotYSlider');
                const display = document.getElementById('rotYValue');
                if (slider) slider.value = value;
                if (display) display.textContent = value + '°';
            };
            window.setGlobeManualRotX = function(value) {
                manualRotX = value;
                isManualControl = true;
                rotationSpeed = { x: 0, y: 0 }; // 停止惯性
                const slider = document.getElementById('rotXSlider');
                const display = document.getElementById('rotXValue');
                if (slider) slider.value = value;
                if (display) display.textContent = value + '°';
            };
            window.resetGlobeRotation = function() {
                manualRotY = 165;
                manualRotX = 40;
                isManualControl = true;
                rotationSpeed = { x: 0, y: 0 }; // 停止惯性
                const rotYSlider = document.getElementById('rotYSlider');
                const rotXSlider = document.getElementById('rotXSlider');
                const rotYValue = document.getElementById('rotYValue');
                const rotXValue = document.getElementById('rotXValue');
                if (rotYSlider) rotYSlider.value = 165;
                if (rotXSlider) rotXSlider.value = 40;
                if (rotYValue) rotYValue.textContent = '165°';
                if (rotXValue) rotXValue.textContent = '40°';
                initRotation();
            };
            window.getGlobeManualRotY = function() { return manualRotY; };
            window.getGlobeManualRotX = function() { return manualRotX; };

            // 响应式调整
            function onWindowResize() {
                const container = canvas.parentElement;
                const width = container.clientWidth || 800;
                const height = container.clientHeight || 500;

                camera.aspect = width / height;
                camera.updateProjectionMatrix();

                renderer.setSize(width, height);
                labelRenderer.setSize(width, height);
            }

            window.addEventListener('resize', onWindowResize);

            // 鼠标拖拽旋转
            canvas.addEventListener('mousedown', (e) => {
                // 调试模式下点击标记点
                if (isDebugMode) {
                    const rect = canvas.getBoundingClientRect();
                    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
                    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
                    raycaster.setFromCamera(mouse, camera);
                    
                    const intersects = raycaster.intersectObjects(markerMeshes);
                    if (intersects.length > 0) {
                        // 选中标记点（不改变颜色和大小）
                        selectedMarker = intersects[0].object;
                        isDraggingMarker = true;
                        
                        // 更新调试面板
                        debugCityName.textContent = selectedMarker.userData.center.name;
                        const coords = vector3ToLatLng(selectedMarker.position, 1.5);
                        debugLng.textContent = coords.lng + '°';
                        debugLat.textContent = coords.lat + '°';
                        
                        // 更新原始数据
                        selectedMarker.userData.center.lng = parseFloat(coords.lng);
                        selectedMarker.userData.center.lat = parseFloat(coords.lat);
                        
                        return;
                    } else {
                        // 点击空白区域取消选中
                        if (selectedMarker) {
                            selectedMarker = null;
                            isDraggingMarker = false;
                            debugCityName.textContent = '-';
                            debugLng.textContent = '-';
                            debugLat.textContent = '-';
                        }
                        return;
                    }
                }
                
                isDragging = true;
                previousMousePosition = { x: e.clientX, y: e.clientY };
                canvas.style.cursor = 'grabbing';
            });

            document.addEventListener('mousemove', (e) => {
                if (isDebugMode) return; // 调试模式下由canvas的mousemove处理
                if (!isDragging) return;

                const deltaX = e.clientX - previousMousePosition.x;
                const deltaY = e.clientY - previousMousePosition.y;

                // 降低灵敏度，让拖拽更平滑
                rotationSpeed.x = deltaY * 0.002;
                rotationSpeed.y = deltaX * 0.002;

                previousMousePosition = { x: e.clientX, y: e.clientY };
                lastMoveTime = performance.now();

            document.addEventListener('mouseup', () => {
                if (isDebugMode) {
                    isDraggingMarker = false;
                    return;
                }
                isDragging = false;
                canvas.style.cursor = 'grab';
                // 不再重置速度，让惯性继续
                isManualControl = false;
            });

            // 滚轮缩放
            canvas.addEventListener('wheel', (e) => {
                e.preventDefault();
                const delta = e.deltaY * 0.001;
                camera.position.z += delta;
                camera.position.z = Math.max(2, Math.min(8, camera.position.z));
                // 如果用户手动滚轮，标记动画完成
                zoomCompleted = true;
            });

            // 触摸支持
            let touchStartDistance = 0;

            canvas.addEventListener('touchstart', (e) => {
                if (e.touches.length === 1) {
                    isDragging = true;
                    previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
                    lastMoveTime = performance.now();
                } else if (e.touches.length === 2) {
                    touchStartDistance = Math.hypot(
                        e.touches[0].clientX - e.touches[1].clientX,
                        e.touches[0].clientY - e.touches[1].clientY
                    );
                }
            });

            document.addEventListener('touchmove', (e) => {
                if (!isDragging) return;

                if (e.touches.length === 1) {
                    const deltaX = e.touches[0].clientX - previousMousePosition.x;
                    const deltaY = e.touches[0].clientY - previousMousePosition.y;

                    // 降低灵敏度
                    rotationSpeed.x = deltaY * 0.002;
                    rotationSpeed.y = deltaX * 0.002;

                    previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
                    lastMoveTime = performance.now();
                } else if (e.touches.length === 2) {
                    const currentDistance = Math.hypot(
                        e.touches[0].clientX - e.touches[1].clientX,
                        e.touches[0].clientY - e.touches[1].clientY
                    );
                    const delta = (touchStartDistance - currentDistance) * 0.01;
                    camera.position.z += delta;
                    camera.position.z = Math.max(2, Math.min(8, camera.position.z));
                    touchStartDistance = currentDistance;
                }
            });

            document.addEventListener('touchend', () => {
                isDragging = false;
                // 不再重置速度，让惯性继续
                isManualControl = false;
            });

            // 数字计数动画
            function animateCounter(counter) {
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;

                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };

                updateCounter();
            }

            // 使用 Intersection Observer 触发计数动画
            const deliverySection = document.querySelector('.delivery-centers-section');
            if (deliverySection) {
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            counters.forEach(counter => {
                                animateCounter(counter);
                            });
                            observer.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.3 });

                observer.observe(deliverySection);
            }
        }

        // 初始化离岸交付中心
        document.addEventListener('DOMContentLoaded', initDeliveryCenters);
        
        // 调试：手动触发初始化按钮
        document.addEventListener('keydown', (e) => {
            if (e.key === 'd' && e.ctrlKey) {
                const canvas = document.getElementById('threeGlobe');
                const container = document.getElementById('globeContainer');
                console.log('Debug: Canvas found:', !!canvas);
                console.log('Debug: Container found:', !!container);
                console.log('Debug: Container size:', container?.clientWidth, container?.clientHeight);
                console.log('Debug: THREE loaded:', typeof THREE !== 'undefined');
                
                // 手动触发初始化
                if (canvas && typeof initThreeJS === 'function') {
                    const counters = document.querySelectorAll('.delivery-centers-section .counter');
                    const deliveryCards = document.querySelectorAll('.delivery-card');
                    initThreeJS(canvas, counters, deliveryCards);
                    console.log('Debug: initThreeJS manually triggered');
                }
            }
        });
    