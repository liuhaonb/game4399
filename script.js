/* ========================================
   游戏数据管理系统
   结构清晰，方便后续添加更多游戏
   ======================================== */

/**
 * 游戏数据对象
 * 每个游戏包含以下字段：
 * - id: 游戏唯一标识
 * - title: 游戏名称
 * - category: 游戏分类（action/puzzle/sports/girl/adventure/shooting）
 * - categoryName: 分类中文名
 * - cover: 游戏封面图URL
 * - plays: 游玩次数
 * - description: 游戏描述
 * - gameUrl: 游戏实际游玩地址（iframe嵌入）
 * - isHot: 是否为热门游戏
 * - isNew: 是否为最新游戏
 */
const gameData = [
    {
        id: 1,
        title: "超级马里奥冒险",
        category: "action",
        categoryName: "动作游戏",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=super%20mario%20style%20game%20cover%20cartoon%20colorful%20platformer&image_size=square",
        plays: 125680,
        description: "经典横版动作游戏，控制马里奥穿越各种关卡，收集金币，击败敌人，拯救公主！支持键盘和触屏操作。",
        gameUrl: "https://www.example.com/mario",
        isHot: true,
        isNew: false
    },
    {
        id: 2,
        title: "消消乐大师",
        category: "puzzle",
        categoryName: "益智游戏",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=candy%20crush%20style%20match%203%20game%20cover%20colorful%20candies&image_size=square",
        plays: 98560,
        description: "经典的三消益智游戏，交换相邻的糖果，匹配三个或更多相同颜色的糖果即可消除。挑战更高分数！",
        gameUrl: "https://www.example.com/crush",
        isHot: true,
        isNew: true
    },
    {
        id: 3,
        title: "足球世界杯",
        category: "sports",
        categoryName: "体育游戏",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=soccer%20football%20game%20cover%20cartoon%20players%20stadium&image_size=square",
        plays: 76200,
        description: "热血足球游戏，选择你的国家队，参加世界杯比赛。通过简单的操作进行传球、射门，带领球队夺冠！",
        gameUrl: "https://www.example.com/soccer",
        isHot: false,
        isNew: true
    },
    {
        id: 4,
        title: "公主换装秀",
        category: "girl",
        categoryName: "女生游戏",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=princess%20dress%20up%20game%20cover%20cartoon%20fashion%20cute&image_size=square",
        plays: 65430,
        description: "为美丽的公主挑选华丽的服装和配饰！从上百种发型、衣服、鞋子中选择，打造独一无二的造型。",
        gameUrl: "https://www.example.com/dressup",
        isHot: true,
        isNew: false
    },
    {
        id: 5,
        title: "神庙逃亡",
        category: "adventure",
        categoryName: "冒险游戏",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=temple%20run%20style%20endless%20runner%20game%20cover%20cartoon&image_size=square",
        plays: 145890,
        description: "无尽跑酷冒险游戏！在古老的神庙中奔跑，躲避各种陷阱和障碍物，收集金币，挑战你的极限距离！",
        gameUrl: "https://www.example.com/temple",
        isHot: true,
        isNew: false
    },
    {
        id: 6,
        title: "坦克大战",
        category: "shooting",
        categoryName: "射击游戏",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tank%20battle%20game%20cover%20cartoon%20army%20combat&image_size=square",
        plays: 87650,
        description: "经典坦克射击游戏！驾驶你的坦克穿越战场，消灭敌人坦克，保护基地。支持单人和双人对战模式。",
        gameUrl: "https://www.example.com/tank",
        isHot: false,
        isNew: true
    },
    {
        id: 7,
        title: "愤怒的小鸟",
        category: "action",
        categoryName: "动作游戏",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=angry%20birds%20style%20game%20cover%20cartoon%20birds%20pigs&image_size=square",
        plays: 112340,
        description: "用弹弓发射小鸟，摧毁猪猪们的堡垒！每只小鸟都有独特的能力，合理利用才能三星通关所有关卡。",
        gameUrl: "https://www.example.com/birds",
        isHot: true,
        isNew: false
    },
    {
        id: 8,
        title: "2048数字拼图",
        category: "puzzle",
        categoryName: "益智游戏",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=2048%20puzzle%20game%20cover%20cartoon%20numbers%20colorful%20tiles&image_size=square",
        plays: 156780,
        description: "风靡全球的数字益智游戏！滑动方块，合并相同的数字，看看你能合成多大的数字。挑战2048甚至更高！",
        gameUrl: "https://www.example.com/2048",
        isHot: true,
        isNew: false
    },
    {
        id: 9,
        title: "篮球明星",
        category: "sports",
        categoryName: "体育游戏",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=basketball%20game%20cover%20cartoon%20player%20dunk%20hoop&image_size=square",
        plays: 45670,
        description: "成为篮球场上的明星！在限时内尽可能多地投篮得分。可以选择不同难度，挑战三分球大赛！",
        gameUrl: "https://www.example.com/basketball",
        isHot: false,
        isNew: true
    },
    {
        id: 10,
        title: "美甲沙龙",
        category: "girl",
        categoryName: "女生游戏",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=nail%20salon%20game%20cover%20cartoon%20fashion%20manicure&image_size=square",
        plays: 34560,
        description: "欢迎来到时尚美甲沙龙！为顾客设计独特的美甲造型，从指甲形状、颜色到图案和装饰，尽情发挥创意！",
        gameUrl: "https://www.example.com/nails",
        isHot: false,
        isNew: true
    },
    {
        id: 11,
        title: "植物大战僵尸",
        category: "strategy",
        categoryName: "策略游戏",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=plants%20vs%20zombies%20game%20cover%20cartoon%20style&image_size=square",
        plays: 189000,
        description: "用植物大军抵御僵尸入侵！每种植物都有独特的能力，合理布阵才能保护你的房子。经典塔防游戏！",
        gameUrl: "https://www.example.com/pvz",
        isHot: true,
        isNew: false
    },
    {
        id: 12,
        title: "太空射击",
        category: "shooting",
        categoryName: "射击游戏",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=space%20shooter%20game%20cover%20cartoon%20spaceship%20lasers&image_size=square",
        plays: 67890,
        description: "驾驶你的战机穿越星际空间，消灭外星入侵者！收集能量道具升级武器，挑战强大的Boss敌人。",
        gameUrl: "https://www.example.com/space",
        isHot: false,
        isNew: true
    }
];

/**
 * 分类数据（不含数量，数量将动态计算）
 * 用于分类页面展示
 */
const categoryData = {
    action: { name: "动作游戏", icon: "⚔️" },
    puzzle: { name: "益智游戏", icon: "🧩" },
    sports: { name: "体育游戏", icon: "⚽" },
    girl: { name: "女生游戏", icon: "👗" },
    adventure: { name: "冒险游戏", icon: "🗺️" },
    shooting: { name: "射击游戏", icon: "🎯" },
    strategy: { name: "策略游戏", icon: "♟️" }
};

/**
 * 动态计算每个分类的游戏数量
 * @returns {Object} 包含数量的分类数据
 */
function getCategoryDataWithCounts() {
    // 统计每个分类的游戏数量
    const categoryCounts = {};
    
    gameData.forEach(game => {
        const category = game.category;
        categoryCounts[category] = (categoryCounts[category] || 0) + 1;
    });
    
    // 合并到 categoryData 中
    const result = {};
    Object.keys(categoryData).forEach(key => {
        result[key] = {
            ...categoryData[key],
            count: categoryCounts[key] || 0
        };
    });
    
    return result;
}

/**
 * 获取排序后的分类列表（优先显示有游戏的分类）
 * @returns {Array} 分类数组
 */
function getSortedCategories() {
    const categoryDataWithCounts = getCategoryDataWithCounts();
    
    // 转换为数组并排序：有游戏的分类优先，然后按名称排序
    return Object.entries(categoryDataWithCounts)
        .map(([key, value]) => ({
            key,
            ...value
        }))
        .sort((a, b) => {
            // 有游戏的分类优先
            if (a.count > 0 && b.count === 0) return -1;
            if (a.count === 0 && b.count > 0) return 1;
            // 数量多的优先
            if (a.count !== b.count) return b.count - a.count;
            // 数量相同按名称排序
            return a.name.localeCompare(b.name, 'zh');
        });
}

/* ========================================
   游戏工具函数
   ======================================== */

/**
 * 格式化游戏次数数字
 * @param {number} num - 原始数字
 * @returns {string} 格式化后的字符串
 */
function formatPlays(num) {
    if (num >= 10000) {
        return (num / 10000).toFixed(1) + "万";
    }
    return num.toString();
}

/**
 * 获取热门游戏
 * @returns {Array} 热门游戏数组
 */
function getHotGames() {
    return gameData.filter(game => game.isHot);
}

/**
 * 获取最新游戏
 * @returns {Array} 最新游戏数组
 */
function getNewGames() {
    return gameData.filter(game => game.isNew);
}

/**
 * 根据分类获取游戏
 * @param {string} category - 分类标识
 * @returns {Array} 该分类下的游戏数组
 */
function getGamesByCategory(category) {
    if (!category) return gameData;
    return gameData.filter(game => game.category === category);
}

/**
 * 搜索游戏
 * @param {string} keyword - 搜索关键词
 * @returns {Array} 匹配的游戏数组
 */
function searchGames(keyword) {
    if (!keyword || keyword.trim() === "") return [];
    
    const lowerKeyword = keyword.toLowerCase().trim();
    
    return gameData.filter(game => {
        return (
            game.title.toLowerCase().includes(lowerKeyword) ||
            game.categoryName.toLowerCase().includes(lowerKeyword) ||
            game.description.toLowerCase().includes(lowerKeyword)
        );
    });
}

/**
 * 根据ID获取游戏
 * @param {number} id - 游戏ID
 * @returns {Object|null} 游戏对象或null
 */
function getGameById(id) {
    return gameData.find(game => game.id === parseInt(id)) || null;
}

/**
 * 获取相关游戏
 * @param {Object} currentGame - 当前游戏对象
 * @param {number} count - 返回数量
 * @returns {Array} 相关游戏数组
 */
function getRelatedGames(currentGame, count = 4) {
    // 优先返回同分类的游戏
    let related = gameData.filter(game => 
        game.id !== currentGame.id && game.category === currentGame.category
    );
    
    // 如果同分类不够，返回其他分类
    if (related.length < count) {
        const otherGames = gameData.filter(game => 
            game.id !== currentGame.id && game.category !== currentGame.category
        );
        related = [...related, ...otherGames];
    }
    
    return related.slice(0, count);
}

/* ========================================
   游戏卡片渲染函数
   ======================================== */

/**
 * 创建游戏卡片HTML
 * @param {Object} game - 游戏对象
 * @returns {string} HTML字符串
 */
function createGameCard(game) {
    return `
        <div class="game-card" data-game-id="${game.id}">
            <img src="${game.cover}" alt="${game.title}" class="game-cover">
            <div class="game-info">
                <h3 class="game-title">${game.title}</h3>
                <div class="game-meta">
                    <span class="game-tag">${game.categoryName}</span>
                    <span class="game-plays">${formatPlays(game.plays)}</span>
                </div>
            </div>
        </div>
    `;
}

/**
 * 渲染游戏列表到容器
 * @param {Array} games - 游戏数组
 * @param {string} containerId - 容器ID
 */
function renderGameList(games, containerId) {
    const container = document.getElementById(containerId);
    
    if (!container) return;
    
    if (games.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🎮</div>
                <h3>暂无游戏</h3>
                <p>该分类下暂时没有游戏，请稍后再来查看</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = games.map(game => createGameCard(game)).join("");
    
    // 绑定点击事件
    bindGameCardEvents(container);
}

/**
 * 绑定游戏卡片点击事件
 * @param {HTMLElement} container - 容器元素
 */
function bindGameCardEvents(container) {
    const cards = container.querySelectorAll(".game-card");
    
    cards.forEach(card => {
        card.addEventListener("click", () => {
            const gameId = card.dataset.gameId;
            openGameModal(gameId);
        });
    });
}

/* ========================================
   弹窗控制函数
   ======================================== */

/**
 * 当前选中的游戏ID
 */
let currentModalGameId = null;

/**
 * 打开游戏详情弹窗
 * @param {number} gameId - 游戏ID
 */
function openGameModal(gameId) {
    const game = getGameById(gameId);
    
    if (!game) return;
    
    currentModalGameId = gameId;
    
    // 填充弹窗内容
    document.getElementById("modalCover").src = game.cover;
    document.getElementById("modalTitle").textContent = game.title;
    document.getElementById("modalCategory").textContent = game.categoryName;
    document.getElementById("modalPlays").textContent = formatPlays(game.plays) + " 人在玩";
    document.getElementById("modalDescription").textContent = game.description;
    
    // 显示弹窗
    document.getElementById("gameModal").classList.add("show");
    document.body.style.overflow = "hidden";
}

/**
 * 关闭游戏详情弹窗
 */
function closeGameModal() {
    document.getElementById("gameModal").classList.remove("show");
    document.body.style.overflow = "";
    currentModalGameId = null;
}

/**
 * 跳转到游戏游玩页面
 */
function goToGamePage() {
    if (currentModalGameId) {
        window.location.href = `game.html?id=${currentModalGameId}`;
    }
}

/* ========================================
   页面初始化和事件绑定
   ======================================== */

/**
 * 初始化首页
 */
function initHomePage() {
    // 渲染热门游戏
    const hotGames = getHotGames();
    renderGameList(hotGames, "hotGamesGrid");
    
    // 渲染最新游戏
    const newGames = getNewGames();
    renderGameList(newGames, "newGamesGrid");
    
    // 动态渲染分类导航（包含真实数量）
    renderCategoryNavigation("mainCategoryGrid");
}

/**
 * 初始化分类页面
 */
function initCategoryPage() {
    // 从URL获取分类参数
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get("category");
    
    // 更新页面标题
    updateCategoryHeader(category);
    
    // 获取并渲染游戏
    const games = getGamesByCategory(category);
    renderGameList(games, "categoryGamesGrid");
    
    // 动态渲染分类导航（包含真实数量）
    renderCategoryNavigation("categoryPageCategoryGrid");
}

/**
 * 初始化游戏详情页面
 */
function initGamePage() {
    // 从URL获取游戏ID参数
    const urlParams = new URLSearchParams(window.location.search);
    const gameId = urlParams.get("id");
    
    if (!gameId) {
        showGameError("游戏不存在");
        return;
    }
    
    const game = getGameById(gameId);
    
    if (!game) {
        showGameError("游戏不存在");
        return;
    }
    
    // 渲染游戏详情
    renderGameDetail(game);
    
    // 渲染相关游戏
    const relatedGames = getRelatedGames(game);
    renderGameList(relatedGames, "relatedGamesGrid");
}

/**
 * 更新分类页面头部
 * @param {string} category - 分类标识
 */
function updateCategoryHeader(category) {
    const header = document.querySelector(".category-header");
    if (!header) return;
    
    const categoryInfo = categoryData[category] || { name: "全部游戏", icon: "🎮" };
    
    header.innerHTML = `
        <h1>${categoryInfo.icon} ${categoryInfo.name}</h1>
        <p>发现更多精彩的${categoryInfo.name}</p>
    `;
}

/**
 * 渲染游戏详情页面
 * @param {Object} game - 游戏对象
 */
function renderGameDetail(game) {
    // 更新页面标题
    document.title = `${game.title} - 迷你乐园`;
    
    // 渲染游戏信息
    const gameDetailHeader = document.querySelector(".game-detail-header");
    if (gameDetailHeader) {
        gameDetailHeader.innerHTML = `
            <div class="game-main-info">
                <img src="${game.cover}" alt="${game.title}" class="game-cover-large">
                <div class="game-info-text">
                    <h1>${game.title}</h1>
                    <div class="game-detail-meta">
                        <span>🏷️ ${game.categoryName}</span>
                        <span>👥 ${formatPlays(game.plays)} 人在玩</span>
                    </div>
                    <p class="game-detail-description">${game.description}</p>
                    <div class="game-play-actions">
                        <button class="btn-primary" onclick="window.location.reload()">🔄 重新加载</button>
                        <button class="btn-primary" style="background: linear-gradient(135deg, #48dbfb, #0abde3);">⭐ 收藏游戏</button>
                    </div>
                </div>
            </div>
        `;
    }
    
    // 设置游戏iframe
    const gameIframe = document.getElementById("gameIframe");
    if (gameIframe) {
        // 这里可以设置实际的游戏URL
        // gameIframe.src = game.gameUrl;
        
        // 为了演示，显示一个占位信息
        gameIframe.srcdoc = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    * { margin: 0; padding: 0; box-sizing: border-box; }
                    body {
                        font-family: 'Microsoft YaHei', sans-serif;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        height: 100vh;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        color: white;
                        text-align: center;
                    }
                    .game-placeholder {
                        max-width: 600px;
                        padding: 40px;
                    }
                    .game-icon {
                        font-size: 80px;
                        margin-bottom: 20px;
                    }
                    h2 {
                        font-size: 32px;
                        margin-bottom: 15px;
                    }
                    p {
                        font-size: 18px;
                        line-height: 1.8;
                        margin-bottom: 10px;
                    }
                    .info-box {
                        background: rgba(255, 255, 255, 0.2);
                        padding: 20px;
                        border-radius: 10px;
                        margin-top: 20px;
                    }
                </style>
            </head>
            <body>
                <div class="game-placeholder">
                    <div class="game-icon">🎮</div>
                    <h2>${game.title}</h2>
                    <p>游戏正在加载中...</p>
                    <div class="info-box">
                        <p>💡 提示：在此处嵌入您的实际游戏</p>
                        <p>可以是 iframe 嵌入或直接加载游戏文件</p>
                        <p>当前演示游戏ID: ${game.id}</p>
                    </div>
                </div>
            </body>
            </html>
        `;
    }
}

/**
 * 显示游戏错误
 * @param {string} message - 错误信息
 */
function showGameError(message) {
    const mainContent = document.querySelector(".main-content .container");
    if (mainContent) {
        mainContent.innerHTML = `
            <div class="empty-state" style="padding: 100px 20px;">
                <div class="empty-icon">😢</div>
                <h3>${message}</h3>
                <p>请检查游戏链接是否正确，或返回<a href="index.html" style="color: #ff6b6b;">首页</a>选择其他游戏</p>
            </div>
        `;
    }
}

/**
 * 渲染分类导航（动态生成，包含真实数量）
 * @param {string} containerId - 容器ID
 */
function renderCategoryNavigation(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const sortedCategories = getSortedCategories();
    
    // 只显示有游戏的分类，或者显示所有但标记空分类
    const categoriesToShow = sortedCategories.filter(cat => cat.count > 0);
    
    // 如果没有游戏，显示所有分类
    const categories = categoriesToShow.length > 0 ? categoriesToShow : sortedCategories;
    
    // 生成HTML
    const html = categories.map(category => `
        <div class="category-item" data-category="${category.key}">
            <div class="category-icon">${category.icon}</div>
            <div class="category-name">${category.name}</div>
            <div class="category-count">${category.count}款</div>
        </div>
    `).join("");
    
    container.innerHTML = html;
    
    // 绑定点击事件
    bindCategoryNavigationEvents(container);
}

/**
 * 绑定分类导航点击事件
 * @param {HTMLElement} container - 容器元素
 */
function bindCategoryNavigationEvents(container) {
    if (!container) {
        container = document;
    }
    
    const categoryItems = container.querySelectorAll(".category-item");
    
    categoryItems.forEach(item => {
        item.addEventListener("click", () => {
            const category = item.dataset.category;
            if (category) {
                window.location.href = `category.html?category=${category}`;
            }
        });
    });
}

/**
 * 绑定分类导航点击事件（旧函数，保持兼容）
 */
function bindCategoryNavigation() {
    bindCategoryNavigationEvents();
}

/**
 * 绑定搜索功能
 */
function bindSearchFunction() {
    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");
    
    if (!searchInput || !searchButton) return;
    
    // 搜索按钮点击
    searchButton.addEventListener("click", performSearch);
    
    // 回车键搜索
    searchInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            performSearch();
        }
    });
    
    function performSearch() {
        const keyword = searchInput.value.trim();
        
        if (keyword === "") {
            alert("请输入搜索关键词");
            return;
        }
        
        // 这里可以跳转到搜索结果页面，或在当前页面显示结果
        // 简化处理：跳转到分类页面并显示搜索结果
        window.location.href = `category.html?search=${encodeURIComponent(keyword)}`;
    }
}

/**
 * 绑定弹窗事件
 */
function bindModalEvents() {
    const modal = document.getElementById("gameModal");
    const closeBtn = document.querySelector(".close-btn");
    const playNowBtn = document.getElementById("playNowBtn");
    
    if (!modal) return;
    
    // 关闭按钮点击
    if (closeBtn) {
        closeBtn.addEventListener("click", closeGameModal);
    }
    
    // 立即游玩按钮点击
    if (playNowBtn) {
        playNowBtn.addEventListener("click", goToGamePage);
    }
    
    // 点击弹窗外部关闭
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeGameModal();
        }
    });
    
    // ESC键关闭
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("show")) {
            closeGameModal();
        }
    });
}

/* ========================================
   页面入口函数
   ======================================== */

/**
 * 检测当前页面类型并初始化
 */
function initPage() {
    const pathname = window.location.pathname;
    const filename = pathname.substring(pathname.lastIndexOf("/") + 1);
    
    // 绑定通用事件
    bindModalEvents();
    bindSearchFunction();
    
    // 根据页面类型初始化
    switch (filename) {
        case "index.html":
        case "":
        case "/":
            initHomePage();
            break;
            
        case "category.html":
            initCategoryPage();
            break;
            
        case "game.html":
            initGamePage();
            break;
            
        default:
            initHomePage();
    }
}

/**
 * 处理搜索结果（用于分类页面）
 */
function handleSearchResults() {
    const urlParams = new URLSearchParams(window.location.search);
    const searchKeyword = urlParams.get("search");
    
    if (searchKeyword) {
        // 如果有搜索参数，覆盖分类显示
        const decodedKeyword = decodeURIComponent(searchKeyword);
        
        // 更新页面标题
        document.title = `搜索: ${decodedKeyword} - 迷你乐园`;
        
        // 更新头部
        const header = document.querySelector(".category-header");
        if (header) {
            header.innerHTML = `
                <h1>🔍 搜索结果</h1>
                <p>关键词: "${decodedKeyword}" 的搜索结果</p>
            `;
        }
        
        // 执行搜索
        const searchResults = searchGames(decodedKeyword);
        
        // 显示搜索结果数量
        if (header) {
            const countP = document.createElement("p");
            countP.style.marginTop = "10px";
            countP.textContent = `找到 ${searchResults.length} 个游戏`;
            header.appendChild(countP);
        }
        
        // 渲染结果
        renderGameList(searchResults, "categoryGamesGrid");
        
        return true;
    }
    
    return false;
}

// DOM加载完成后初始化
document.addEventListener("DOMContentLoaded", () => {
    // 如果是分类页面，先检查是否有搜索
    const isCategoryPage = window.location.pathname.includes("category.html");
    if (isCategoryPage) {
        const hasSearch = handleSearchResults();
        if (hasSearch) {
            // 已经处理了搜索结果，不需要再初始化分类
            bindCategoryNavigation();
            bindModalEvents();
            bindSearchFunction();
            return;
        }
    }
    
    // 正常初始化页面
    initPage();
});

/* ========================================
   工具函数 - 供后续扩展使用
   ======================================== */

/**
 * 添加新游戏（后续扩展用）
 * @param {Object} newGame - 新游戏对象
 */
function addNewGame(newGame) {
    // 自动生成ID
    const maxId = Math.max(...gameData.map(g => g.id), 0);
    newGame.id = maxId + 1;
    
    // 添加到数据数组
    gameData.push(newGame);
    
    console.log(`游戏 "${newGame.title}" 已成功添加！`);
}

/**
 * 批量添加游戏（后续扩展用）
 * @param {Array} games - 游戏数组
 */
function addGamesBatch(games) {
    games.forEach(game => addNewGame(game));
    console.log(`成功添加 ${games.length} 个游戏！`);
}

/**
 * 导出当前游戏数据（调试用）
 */
function exportGameData() {
    console.log(JSON.stringify(gameData, null, 2));
    return gameData;
}

// 全局暴露一些函数，方便调试和扩展
window.gameUtils = {
    getAllGames: () => gameData,
    getGameById,
    searchGames,
    getGamesByCategory,
    addNewGame,
    addGamesBatch,
    exportGameData
};