/**
 * 慢慢来 - 治愈系解压工具
 * 设计理念：温暖、无压力、治愈
 */

(function() {
    'use strict';

    // ==================== 状态管理 ====================
    const state = {
        currentStep: 0,
        mood: null,
        tags: [],
        suggestion: null,
        breathingInterval: null,
        currentDate: new Date(),
        currentWordsIndex: 0
    };

    // ==================== 治愈系文案 ====================
    const moodMessages = {
        'exhausted': {
            icon: '🥺',
            text: '累了就休息，这不是逃避，是善待自己',
            color: '#FFE4E1'
        },
        'overwhelmed': {
            icon: '😰',
            text: '事情太多也没关系，一次只做一件就好',
            color: '#FFF0F5'
        },
        'anxious': {
            icon: '😟',
            text: '感到不安是正常的，深呼吸，你不是一个人',
            color: '#F0F8FF'
        },
        'fine': {
            icon: '😊',
            text: '你今天也很好，记得好好吃饭，好好休息',
            color: '#F0FFF0'
        }
    };

    const tagComforts = {
        '工作多': '工作任务就像山一样也没关系，一点点来，你可以的',
        '时间紧': '时间不够用的时候，先做最重要的那件就好',
        '难取舍': '做不了决定的时候，不做决定也没关系',
        '沟通累': '不想说话的时候就安静待着，这不是你的错',
        '没头绪': '不知道下一步很正常，允许自己迷茫一会儿',
        'JustTired': '累了就休息，这不是偷懒，是充电',
        '完美主义': '你已经够好了，不用那么累',
        '不被理解': '不被理解的时候，至少你要理解自己'
    };

    // ==================== 呼吸练习 ====================
    const breathings = {
        'exhausted': {
            icon: '🌸',
            title: '樱花呼吸法',
            desc: '想象自己是一朵樱花，在微风中轻轻摇曳',
            guide: '吸气...呼气...让身体像花瓣一样柔软',
            cycles: 6,
            type: 'breath'
        },
        'overwhelmed': {
            icon: '🌊',
            title: '海浪呼吸法',
            desc: '像海浪一样，一波一波地呼吸',
            guide: '吸气像海浪涌来...呼气像海浪退去',
            cycles: 6,
            type: 'breath'
        },
        'anxious': {
            icon: '🕊️',
            title: '鸽子呼吸法',
            desc: '像鸽子一样，平稳而安宁地呼吸',
            guide: '吸气4秒...屏住2秒...呼气6秒...',
            cycles: 5,
            type: 'breath'
        },
        'fine': {
            icon: '🧘‍♀️',
            title: '轻松伸展',
            desc: '起来动一动，让身体也放松一下',
            guide: '伸个懒腰，转转脖子，感受身体的舒展',
            cycles: 4,
            type: 'stretch'
        }
    };

    const stretchGuide = {
        'exhausted': {
            emoji: '🫂',
            text: '给自己一个拥抱吧\n\n1. 双手交叉抱抱自己\n2. 轻轻拍拍肩膀\n3. 告诉自己：你已经很努力了'
        },
        'overwhelmed': {
            emoji: '🌬️',
            text: '来个大大的深呼吸\n\n1. 双手放在腹部\n2. 慢慢吸气，数到4\n3. 慢慢呼气，数到6\n4. 重复3次'
        },
        'anxious': {
            emoji: '💆',
            text: '轻抚自己的脸庞\n\n1. 双手搓热\n2. 轻轻敷在眼睛上\n3. 感受温暖传递给你\n4. 慢慢睁开眼睛'
        },
        'fine': {
            emoji: '🙆',
            text: '站起来伸个懒腰\n\n1. 双手举过头顶\n2. 尽量往上伸展\n3. 保持5秒\n4. 慢慢放下'
        }
    };

    // ==================== 暖心小语 ====================
    const healingWords = [
        { text: '今天也很好，你值得被温柔以待', author: '' },
        { text: '累了就休息，这不是逃避，是善待自己', author: '' },
        { text: '你已经够好了，不用那么累', author: '' },
        { text: '允许自己慢慢来，你不需要那么快', author: '' },
        { text: '难过的时候抱抱自己，你值得被爱', author: '' },
        { text: '一天很短，照顾好自己最重要', author: '' },
        { text: '不必讨好所有人，你已经很好了', author: '' },
        { text: '今天也很努力了给自己一个拥抱吧', author: '' },
        { text: '做不到也没关系，这不是你的错', author: '' },
        { text: '你不需要完美，真实的你就很美', author: '' },
        { text: '累了就停下来听听内心的声音', author: '' },
        { text: '给自己时间成长，你正在路上', author: '' },
        { text: '不必向任何人解释你的疲惫', author: '' },
        { text: '今天也辛苦了，明天又是新的一天', author: '' },
        { text: '允许自己偶尔脆弱，这不是软弱', author: '' },
        { text: '你已经很努力了，可以休息一下', author: '' },
        { text: '对自己温柔一点，你值得', author: '' },
        { text: '不必急着变好，现在的你就好', author: '' },
        { text: '累了就休息，照顾好自己', author: '' },
        { text: '你是独一无二的，不必成为别人', author: '' }
    ];

    // ==================== 初始化 ====================
    function init() {
        initWelcome();
        showRandomWords();
    }

    function initWelcome() {
        // 显示欢迎页
    }

    // ==================== 旅程开始 ====================
    window.startJourney = function() {
        document.getElementById('welcomeSection').classList.add('hidden');
        document.getElementById('guideSection').classList.remove('hidden');
    };

    // ==================== 选择心情 ====================
    window.selectMood = function(mood) {
        state.mood = mood;
        const msg = moodMessages[mood];

        // 高亮选中项
        document.querySelectorAll('.mood-btn').forEach(btn => {
            btn.style.opacity = '0.5';
            btn.style.transform = 'scale(0.95)';
        });
        event.currentTarget.style.opacity = '1';
        event.currentTarget.style.transform = 'scale(1.02)';

        // 延迟进入下一步
        setTimeout(() => {
            nextStep();
        }, 400);
    };

    // ==================== 标签选择 ====================
    window.toggleTag = function(btn, tag) {
        btn.classList.toggle('selected');

        if (state.tags.includes(tag)) {
            state.tags = state.tags.filter(t => t !== tag);
        } else {
            state.tags.push(tag);
        }
    };

    // ==================== 下一步 ====================
    window.nextStep = function() {
        // 更新进度条
        const progress = ((state.currentStep + 1) / 3) * 100;
        document.getElementById('progressFill').style.width = progress + '%';

        // 隐藏当前步骤
        const currentItem = document.querySelector(`.step[data-step="${state.currentStep}"]`);
        currentItem.classList.remove('active');

        // 显示下一步
        state.currentStep++;
        const nextItem = document.querySelector(`.step[data-step="${state.currentStep}"]`);

        if (nextItem) {
            nextItem.classList.add('active');

            // 如果是步骤2，生成建议
            if (state.currentStep === 2) {
                generateSuggestion();
            }
        }
    };

    // ==================== 生成建议 ====================
    function generateSuggestion() {
        const moodInfo = moodMessages[state.mood];
        const selectedTags = state.tags.filter(t => t !== 'JustTired');

        let texts = [];

        // 添加心情安慰
        texts.push(moodInfo.text);

        // 添加标签安慰
        if (selectedTags.length > 0) {
            selectedTags.forEach(tag => {
                if (tagComforts[tag]) {
                    texts.push(tagComforts[tag]);
                }
            });
        }

        // 添加行动建议
        const breathing = breathings[state.mood] || breathings['fine'];
        texts.push('');
        texts.push(breathing.desc);

        document.getElementById('suggestionText').innerHTML = texts.join('<br><br>');
        document.getElementById('suggestionIcon').textContent = breathing.icon;
        state.suggestion = breathing;
    }

    // ==================== 开始放松 ====================
    window.startRelaxation = function() {
        document.getElementById('guideSection').classList.add('hidden');
        document.getElementById('restSection').classList.remove('hidden');

        if (state.suggestion) {
            const b = state.suggestion;
            document.getElementById('restIcon').textContent = b.icon;
            document.getElementById('restTitle').textContent = b.title;
            document.getElementById('restDesc').textContent = b.desc;
            document.getElementById('guideText').textContent = b.guide;

            // 伸展类型
            if (b.type === 'stretch') {
                document.getElementById('breathContainer').classList.add('hidden');
                document.getElementById('stretchArea').classList.remove('hidden');
                const sg = stretchGuide[state.mood] || stretchGuide['fine'];
                document.getElementById('stretchEmoji').textContent = sg.emoji;
                document.getElementById('stretchText').textContent = sg.text;
            } else {
                document.getElementById('breathContainer').classList.remove('hidden');
                document.getElementById('stretchArea').classList.add('hidden');
            }
        }
    };

    window.goToRest = function() {
        // 只想安静待着
        document.getElementById('guideSection').classList.add('hidden');
        document.getElementById('restSection').classList.remove('hidden');

        document.getElementById('restIcon').textContent = '☕';
        document.getElementById('restTitle').textContent = '安静待一会儿';
        document.getElementById('restDesc').textContent = '不用做任何事，就这样待着也很好';
        document.getElementById('guideText').textContent = '感受自己的呼吸，放松每一寸肌肉';
        document.getElementById('breathContainer').classList.remove('hidden');
        document.getElementById('stretchArea').classList.add('hidden');
        document.getElementById('startBtn').classList.add('hidden');
    };

    window.backToGuide = function() {
        stopBreathing();
        document.getElementById('restSection').classList.add('hidden');
        document.getElementById('guideSection').classList.remove('hidden');
        document.getElementById('completeMessage').classList.add('hidden');
        document.getElementById('startBtn').classList.remove('hidden');
        document.getElementById('stopBtn').classList.add('hidden');
    };

    // ==================== 呼吸练习 ====================
    window.startBreathing = function() {
        document.getElementById('startBtn').classList.add('hidden');
        document.getElementById('stopBtn').classList.remove('hidden');
        document.getElementById('completeMessage').classList.add('hidden');

        const circle = document.getElementById('breathCircle');
        const text = document.getElementById('breathText');
        const guide = document.getElementById('guideText');

        const cycles = state.suggestion?.cycles || 6;
        let count = 0;

        const guideTexts = {
            inhale: '吸气...慢慢吸气',
            hold: '屏住...没关系',
            exhale: '呼气...全部呼出去'
        };

        function breathe() {
            if (count >= cycles) {
                finishBreathing();
                return;
            }

            // 吸气 4秒
            circle.classList.remove('shrink');
            circle.classList.add('expand');
            text.textContent = '吸气';
            guide.textContent = guideTexts.inhale;

            setTimeout(() => {
                circle.classList.remove('expand');

                // 屏息 2秒
                text.textContent = '屏住';
                guide.textContent = guideTexts.hold;

                setTimeout(() => {
                    // 呼气 4秒
                    circle.classList.add('shrink');
                    text.textContent = '呼气';
                    guide.textContent = guideTexts.exhale;

                    count++;

                    setTimeout(() => {
                        circle.classList.remove('shrink');
                        text.textContent = '继续';

                        setTimeout(breathe, 800);
                    }, 4000);
                }, 2000);
            }, 4000);
        }

        setTimeout(breathe, 500);
    };

    function finishBreathing() {
        document.getElementById('breathCircle').classList.remove('expand', 'shrink');
        document.getElementById('breathText').textContent = '完成';
        document.getElementById('guideText').textContent = '';
        document.getElementById('startBtn').classList.add('hidden');
        document.getElementById('stopBtn').classList.add('hidden');
        document.getElementById('completeMessage').classList.remove('hidden');

        // 记录放松次数
        const relaxCount = parseInt(localStorage.getItem('relaxCount') || '0');
        localStorage.setItem('relaxCount', relaxCount + 1);
    }

    window.stopBreathing = function() {
        document.getElementById('breathCircle').classList.remove('expand', 'shrink');
        document.getElementById('breathText').textContent = '准备好';
        document.getElementById('startBtn').classList.remove('hidden');
        document.getElementById('stopBtn').classList.add('hidden');
        document.getElementById('completeMessage').classList.add('hidden');
    };

    // ==================== 页面切换 ====================
    window.showPage = function(page) {
        // 隐藏所有页面
        document.getElementById('welcomeSection')?.classList.add('hidden');
        document.getElementById('guideSection')?.classList.add('hidden');
        document.getElementById('restSection')?.classList.add('hidden');
        document.getElementById('moodPage')?.classList.add('hidden');
        document.getElementById('wordsPage')?.classList.add('hidden');

        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });

        // 显示对应页面
        if (page === 'home') {
            document.getElementById('welcomeSection')?.classList.remove('hidden');
            document.querySelector('[onclick="showPage(\'home\')"]')?.classList.add('active');
        } else if (page === 'mood') {
            document.getElementById('moodPage')?.classList.remove('hidden');
            document.querySelector('[onclick="showPage(\'mood\')"]')?.classList.add('active');
            loadMoodCalendar();
        } else if (page === 'words') {
            document.getElementById('wordsPage')?.classList.remove('hidden');
            document.querySelector('[onclick="showPage(\'words\')"]')?.classList.add('active');
        }
    };

    // ==================== 心情记录 ====================
    window.recordMood = function(level) {
        const today = new Date().toISOString().split('T')[0];
        const moodData = JSON.parse(localStorage.getItem('moodData') || '{}');
        moodData[today] = level;
        localStorage.setItem('moodData', JSON.stringify(moodData));

        // 加载日历
        loadMoodCalendar();

        // 显示治愈提示
        const healMessages = [
            '记录下来了，你很棒 💛',
            '谢谢你记得关心自己',
            '不管今天如何，你都值得被爱',
            '好起来，明天会更好',
            '今天也辛苦了，抱抱自己',
            '记得，你不是一个人'
        ];
        const randomMsg = healMessages[Math.floor(Math.random() * healMessages.length)];

        document.getElementById('moodSummary').innerHTML = `
            <p style="color: var(--primary); font-size: 15px;">${randomMsg}</p>
            <p style="margin-top: 12px;">这个月已经记录 <span class="highlight">${Object.keys(moodData).length}</span> 天了</p>
        `;
    };

    function loadMoodCalendar() {
        const calendar = document.getElementById('moodCalendar');
        if (!calendar) return;

        const moodData = JSON.parse(localStorage.getItem('moodData') || '{}');
        const year = state.currentDate.getFullYear();
        const month = state.currentDate.getMonth();
        const today = new Date().toISOString().split('T')[0];

        const monthNames = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];

        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const moodColors = {
            5: '#8CBF83', // 很好 - 绿色
            4: '#B5D4A1', // 不错 - 浅绿
            3: '#F4A597', // 一般 - 粉色
            2: '#FFD4C9', // 不太好 - 浅粉
            1: '#FFB6C1'  // 很难过 - 深粉
        };

        let html = `
            <div class="calendar-header">
                <button class="calendar-nav" onclick="changeMonth(-1)">&#8249;</button>
                <span class="calendar-title">${year}年 ${monthNames[month]}</span>
                <button class="calendar-nav" onclick="changeMonth(1)">&#8250;</button>
            </div>
            <div class="calendar-weekdays">
                <span>日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span>
            </div>
            <div class="calendar-days">
        `;

        // 空白天数
        for (let i = 0; i < firstDay; i++) {
            html += '<div></div>';
        }

        // 日期
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const mood = moodData[dateStr];
            const isToday = dateStr === today;
            let dayHtml = day;

            if (mood) {
                dayHtml = `<span style="background:${moodColors[mood]};color:#fff;width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;">${day}</span>`;
            } else if (isToday) {
                dayHtml = `<span style="border:2px solid var(--primary);border-radius:50%;width:26px;height:26px;display:flex;align-items:center;justify-content:center;">${day}</span>`;
            }

            html += `<div class="calendar-day">${dayHtml}</div>`;
        }

        html += '</div>';
        calendar.innerHTML = html;

        // 更新摘要
        const entries = Object.keys(moodData).length;
        document.getElementById('moodSummary').innerHTML = `
            <p style="color: var(--text-light);">点击上方表情记录今天的心情</p>
            <p style="margin-top: 12px;">累计记录 <span class="highlight">${entries}</span> 天</p>
        `;
    }

    window.changeMonth = function(delta) {
        state.currentDate.setMonth(state.currentDate.getMonth() + delta);
        loadMoodCalendar();
    };

    // ==================== 暖心小语 ====================
    function showRandomWords() {
        const randomIndex = Math.floor(Math.random() * healingWords.length);
        state.currentWordsIndex = randomIndex;
        displayWords(randomIndex);
    }

    window.newWords = function() {
        const newIndex = (state.currentWordsIndex + 1) % healingWords.length;
        state.currentWordsIndex = newIndex;

        // 淡出
        document.querySelector('.words-content').style.opacity = '0';
        document.querySelector('.words-content').style.transform = 'translateY(-10px)';

        setTimeout(() => {
            displayWords(newIndex);
            document.querySelector('.words-content').style.opacity = '1';
            document.querySelector('.words-content').style.transform = 'translateY(0)';
        }, 300);
    }

    function displayWords(index) {
        const word = healingWords[index];
        document.querySelector('.words-text').textContent = '「' + word.text + '」';
        document.querySelector('.words-author').textContent = word.author;
    }

    // ==================== 启动 ====================
    document.addEventListener('DOMContentLoaded', init);
})();
