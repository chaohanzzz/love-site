/**
 * 网站个性化配置文件
 * 修改这里的内容来个性化你的恋爱纪念册
 */

const CONFIG = {
    // ==================== 基本信息 ====================
    siteTitle: '我们的恋爱纪念册',
    loveStartDate: '2024-03-01', // 格式：YYYY-MM-DD
    
    // ==================== 首页配置 ====================
    hero: {
        title: '我们的恋爱纪念册',
        subtitle: '记录每一个温柔瞬间，珍藏每一份美好回忆',
    },
    
    // ==================== 照片墙配置 ====================
    photos: [
        {
            image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=400&h=500&fit=crop',
            date: '2024.02.14',
            desc: '我们的第一次约会'
        },
        {
            image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&h=500&fit=crop',
            date: '2024.05.20',
            desc: '海边的浪漫时光'
        },
        {
            image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400&h=500&fit=crop',
            date: '2024.08.15',
            desc: '一起看日落'
        },
        {
            image: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=400&h=500&fit=crop',
            date: '2024.10.10',
            desc: '秋天的童话'
        },
        {
            image: 'https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?w=400&h=500&fit=crop',
            date: '2024.12.25',
            desc: '浪漫的圣诞节'
        },
        {
            image: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=400&h=500&fit=crop',
            date: '2025.01.01',
            desc: '新年的第一天'
        }
    ],
    
    // ==================== 旅行地图配置 ====================
    travels: [
        {
            city: '北京',
            icon: '❤️',
            date: '2024.03.15 - 2024.03.18',
            description: '在长城上许下永恒的誓言，一起漫步在故宫的红墙下。',
            image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=200&h=150&fit=crop'
        },
        {
            city: '上海',
            icon: '❤️',
            date: '2024.06.20 - 2024.06.23',
            description: '外滩的夜景，迪士尼的童话，每一刻都充满了惊喜。',
            image: 'https://images.unsplash.com/photo-1537981496517-e63db0e04e42?w=200&h=150&fit=crop'
        },
        {
            city: '三亚',
            icon: '❤️',
            date: '2024.09.10 - 2024.09.15',
            description: '碧海蓝天，细沙白浪，我们在海边许下了关于未来的约定。',
            image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=200&h=150&fit=crop'
        }
    ],
    
    // Google My Maps 嵌入链接（可选）
    googleMapEmbedUrl: '', // 留空则显示占位符
    
    // ==================== 纪念日配置 ====================
    anniversaries: [
        {
            date: '2024.02.14',
            title: '第一次见面',
            description: '在咖啡馆的那个午后，阳光正好，你微笑的样子深深印在了我心里。'
        },
        {
            date: '2024.03.01',
            title: '在一起纪念日',
            description: '你说"我愿意"的那一刻，整个世界都变得明亮起来。'
        },
        {
            date: '2024.05.01',
            title: '第一次旅行',
            description: '我们一起出发，去看更大的世界，也更了解彼此。'
        },
        {
            date: '2025.03.01',
            title: '一周年纪念日',
            description: '365天的陪伴与成长，未来还有更多个365天在等着我们。'
        },
        {
            date: '持续更新中...',
            title: '更多美好',
            description: '我们的故事还在继续，期待每一个新的纪念日。'
        }
    ],
    
    // ==================== 留言墙配置 ====================
    messages: [
        {
            name: '小明',
            date: '2024.12.20',
            content: '祝你们永远幸福，白头偕老！💕',
            gradient: 'linear-gradient(135deg, #ffeef8 0%, #ffe5f1 100%)'
        },
        {
            name: '小红',
            date: '2024.12.21',
            content: '好羡慕你们的爱情，愿你们一直这么甜蜜下去～',
            gradient: 'linear-gradient(135deg, #f5f0ff 0%, #ede7ff 100%)'
        },
        {
            name: '闺蜜团',
            date: '2024.12.22',
            content: '看到你们这么幸福，我们也很开心！加油！❤️',
            gradient: 'linear-gradient(135deg, #fff5f5 0%, #ffe5e5 100%)'
        },
        {
            name: '大壮',
            date: '2024.12.23',
            content: '兄弟，找到真爱了！祝福你们！🎉',
            gradient: 'linear-gradient(135deg, #fffbf0 0%, #fff5e1 100%)'
        }
    ],
    
    // Google Forms 链接（可选）
    googleFormUrl: '', // 留空则使用内置表单
    
    // ==================== 日历配置 ====================
    // Google Calendar 嵌入链接（可选）
    googleCalendarEmbedUrl: '', // 留空则显示占位符
    
    calendarLegends: [
        { color: '#ff9ec5', label: '纪念日' },
        { color: '#b794f6', label: '旅行' },
        { color: '#ffd966', label: '特别日子' }
    ],
    
    // ==================== 页脚配置 ====================
    footer: {
        text: '💕 用心记录每一个和你在一起的日子 💕',
        copyright: '© 2024-2026 我们的恋爱纪念册 | Made with Love'
    }
};

// 导出配置（如果使用模块化）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
