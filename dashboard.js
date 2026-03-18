// GenesisAI 主界面交互逻辑

document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const panelTabs = document.querySelectorAll('.panel-tab');
    const tabContents = document.querySelectorAll('.tab-content');
    const userAvatar = document.getElementById('userAvatar');
    const dropdownMenu = document.getElementById('dropdownMenu');
    const globalSendBtn = document.getElementById('globalSendBtn');
    const globalMessageInput = document.getElementById('globalMessageInput');
    const voiceButtons = document.querySelectorAll('.voice-btn');
    const globalChat = document.getElementById('globalChat');
    
    // 项目选择器相关元素
    const projectSelector = document.getElementById('projectSelector');
    const projectDropdown = document.getElementById('projectDropdown');
    const currentProjectName = document.querySelector('.current-project-name');
    const projectActionItems = document.querySelectorAll('.project-action-item');
    const recentItems = document.querySelectorAll('.recent-item');
    
    // 设置菜单相关元素
    const settingsMenu = document.getElementById('settingsMenu');
    const settingsIcon = document.getElementById('settingsIcon');
    const settingsDropdown = document.getElementById('settingsDropdown');
    const settingsItems = document.querySelectorAll('.settings-item');
    
    // @ 唤起功能相关元素
    const mentionBtn = document.querySelector('.toolbar-btn[title="@ 提及"]');
    const quickActions = document.querySelector('.quick-actions');
    const quickActionItems = document.querySelectorAll('.quick-action-item');
    
    // 演示按钮
    const demoBtn = document.getElementById('demoBtn');
    let isDemoPlaying = false;
    let demoTimeout = null;

    // 选项卡切换功能 - 资源面板内的tabs
    panelTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // 移除所有激活状态
            panelTabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // 添加当前激活状态
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
            
            // 如果切换到美术或音乐标签，渲染对应资源
            if (tabId === 'art' || tabId === 'music') {
                currentSubTab = tabId;
                currentFilter.type = 'all';
                
                // 显示/隐藏对应的筛选和列表
                const artGrid = document.getElementById('artGrid');
                const musicList = document.getElementById('musicList');
                const artFilter = document.getElementById('artFilter');
                const musicFilter = document.getElementById('musicFilter');
                
                if (artGrid && musicList && artFilter && musicFilter) {
                    if (tabId === 'art') {
                        artGrid.classList.add('active');
                        musicList.classList.remove('active');
                        artFilter.classList.add('active');
                        musicFilter.classList.remove('active');
                    } else {
                        artGrid.classList.remove('active');
                        musicList.classList.add('active');
                        artFilter.classList.remove('active');
                        musicFilter.classList.add('active');
                    }
                    
                    // 重置筛选按钮状态
                    document.querySelectorAll('.resources-type-filter').forEach(filter => {
                        filter.querySelectorAll('.type-filter-btn').forEach((btn, idx) => {
                            btn.classList.toggle('active', idx === 0);
                        });
                    });
                    
                    renderResourcesByType();
                }
            }
        });
    });

    // 用户菜单显示/隐藏
    userAvatar.addEventListener('click', function(e) {
        e.stopPropagation();
        dropdownMenu.classList.toggle('show');
    });

    // 点击其他地方关闭菜单
    document.addEventListener('click', function() {
        dropdownMenu.classList.remove('show');
    });

    // 阻止菜单点击事件冒泡
    dropdownMenu.addEventListener('click', function(e) {
        e.stopPropagation();
    });

    // 菜单项点击事件
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            handleMenuAction(action);
            dropdownMenu.classList.remove('show');
        });
    });

    // 项目选择器显示/隐藏
    if (projectSelector) {
        projectSelector.addEventListener('click', function(e) {
            e.stopPropagation();
            projectSelector.classList.toggle('show');
        });

        // 点击其他地方关闭项目下拉菜单
        document.addEventListener('click', function() {
            projectSelector.classList.remove('show');
        });

        // 阻止项目下拉菜单点击事件冒泡
        projectDropdown.addEventListener('click', function(e) {
            e.stopPropagation();
        });

        // 项目操作项点击事件（新建项目、打开项目）
        projectActionItems.forEach(item => {
            item.addEventListener('click', function() {
                const action = this.getAttribute('data-action');
                handleProjectAction(action);
            });
        });

        // 最近项目点击事件
        recentItems.forEach(item => {
            item.addEventListener('click', function() {
                const projectName = this.getAttribute('data-project');
                switchProject(projectName, this);
            });
        });
    }

    // 设置菜单交互
    if (settingsMenu) {
        // 设置图标点击事件
        settingsIcon.addEventListener('click', function(e) {
            e.stopPropagation();
            settingsMenu.classList.toggle('show');
        });

        // 点击其他地方关闭设置菜单
        document.addEventListener('click', function() {
            settingsMenu.classList.remove('show');
        });

        // 阻止设置下拉菜单点击事件冒泡
        settingsDropdown.addEventListener('click', function(e) {
            e.stopPropagation();
        });

        // 设置项点击事件
        settingsItems.forEach(item => {
            item.addEventListener('click', function() {
                const setting = this.getAttribute('data-settings');
                handleSettingsAction(setting);
                settingsMenu.classList.remove('show');
            });
        });
    }

    // 发送消息功能 - 全局唯一
    if (globalSendBtn) {
        globalSendBtn.addEventListener('click', function() {
            sendMessage(globalMessageInput, globalChat);
        });
    }

    // 回车发送消息
    if (globalMessageInput) {
        globalMessageInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage(this, globalChat);
            }
        });

        // 自动调整输入框高度
        globalMessageInput.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = Math.min(this.scrollHeight, 120) + 'px';

            // 检测是否输入了 @ 字符
            const value = this.value;
            const lastChar = value.charAt(value.length - 1);
            if (lastChar === '@') {
                showQuickActions();
            }
        });
    }

    // @ 按钮点击事件
    if (mentionBtn && quickActions) {
        mentionBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleQuickActions();
        });
    }

    // 点击其他地方关闭 quick-actions
    document.addEventListener('click', function() {
        if (quickActions) {
            quickActions.classList.remove('show');
        }
    });

    // 阻止 quick-actions 点击事件冒泡
    if (quickActions) {
        quickActions.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }

    // quick-action-item 点击事件
    quickActionItems.forEach(item => {
        item.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            handleQuickAction(action);
            if (quickActions) {
                quickActions.classList.remove('show');
            }
        });
    });

    // 显示 quick-actions
    function showQuickActions() {
        if (quickActions) {
            quickActions.classList.add('show');
        }
    }

    // 切换 quick-actions 显示状态
    function toggleQuickActions() {
        if (quickActions) {
            quickActions.classList.toggle('show');
        }
    }

    // 处理 quick-action
    function handleQuickAction(action) {
        switch(action) {
            case 'pages':
                addRecommendPages(globalChat);
                break;
            case 'art':
                addRecommendArt(globalChat);
                break;
            case 'music':
                addRecommendMusic(globalChat);
                break;
            case 'values':
                addRecommendValues(globalChat);
                break;
        }
    }

    // 语音输入功能（占位）
    voiceButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('语音输入功能正在开发中...');
        });
    });

    // 项目操作处理
    function handleProjectAction(action) {
        switch(action) {
            case 'new':
                alert('新建项目功能正在开发中...');
                break;
            case 'open':
                alert('打开项目功能正在开发中...');
                break;
        }
        projectSelector.classList.remove('show');
    }

    // 切换项目
    function switchProject(projectName, selectedItem) {
        // 更新当前项目名称显示
        currentProjectName.textContent = projectName;
        
        // 更新选中状态
        recentItems.forEach(item => {
            item.classList.remove('active');
        });
        selectedItem.classList.add('active');
        
        // 关闭下拉菜单
        projectSelector.classList.remove('show');
        
        // 可以在这里添加项目切换后的其他逻辑
        console.log('切换到项目:', projectName);
    }

    // 设置操作处理
    function handleSettingsAction(setting) {
        switch(setting) {
            case 'model':
                alert('大模型设置功能正在开发中...');
                break;
            case 'agent':
                alert('智能体设置功能正在开发中...');
                break;
            case 'mcp':
                alert('MCP设置功能正在开发中...');
                break;
            case 'skill':
                alert('SKILL设置功能正在开发中...');
                break;
        }
    }

    // 菜单动作处理
    function handleMenuAction(action) {
        switch(action) {
            case 'profile':
                alert('个人账户功能正在开发中...');
                break;
            case 'help':
                alert('帮助功能正在开发中...');
                break;
            case 'docs':
                alert('社区文档功能正在开发中...');
                break;
            case 'version':
                alert('当前版本：GenesisAI v1.0.0');
                break;
            case 'report':
                alert('报告问题功能正在开发中...');
                break;
            case 'logout':
                handleLogout();
                break;
        }
    }

    // 退出登录处理
    function handleLogout() {
        if (confirm('确定要退出登录吗？')) {
            // 在实际应用中，这里应该是清除登录状态并跳转到登录页面
            // window.location.href = 'index.html';
            
            // 为了演示，我们直接跳转到登录页面
            window.location.href = 'index.html';
        }
    }

    // 发送消息函数
    function sendMessage(input, chatHistory) {
        const message = input.value.trim();
        
        if (!message) return;
        
        // 添加用户消息
        addUserMessage(message, chatHistory);
        
        // 清空输入框
        input.value = '';
        input.style.height = 'auto';
        
        // 模拟AI回复
        setTimeout(() => {
            addAIMessage(generateAIResponse(message), chatHistory, message);
        }, 1000);
    }

    // 添加用户消息
    function addUserMessage(message, chatHistory) {
        const messageElement = createMessageElement(message, 'user');
        chatHistory.appendChild(messageElement);
        scrollToBottom(chatHistory);
    }

    // 添加AI消息
    function addAIMessage(message, chatHistory, userMessage = '') {
        const messageElement = createMessageElement(message, 'ai');
        chatHistory.appendChild(messageElement);
        scrollToBottom(chatHistory);
        
        // 模拟AI推荐资源（根据用户消息内容）
        setTimeout(() => {
            addAIResource(chatHistory, userMessage);
        }, 500);
    }

    // 创建消息元素
    function createMessageElement(message, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = type === 'user' ? 'user-message message' : 'welcome-message message';
        
        const now = new Date();
        const timeString = now.toLocaleTimeString('zh-CN', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        
        // 处理换行符
        const formattedMessage = message.replace(/\n/g, '<br>');
        
        messageDiv.innerHTML = `
            <div class="ai-avatar">${type === 'user' ? '我' : 'AI'}</div>
            <div class="message-content">
                <div class="message-text">${formattedMessage}</div>
                <div class="message-footer">
                    <div class="message-time">${timeString}</div>
                    <div class="message-actions">
                        <button class="action-btn back-action" title="回退">↶</button>
                        <button class="action-btn edit-action" title="编辑">✎</button>
                        <button class="action-btn copy-action" title="复制">⎘</button>
                    </div>
                </div>
            </div>
        `;
        
        return messageDiv;
    }

    // 添加AI推荐资源（根据关键词触发不同类型）
    function addAIResource(chatHistory, userMessage) {
        // 检测关键词并决定推荐类型
        const resourceType = detectResourceType(userMessage);
        
        switch(resourceType) {
            case 'pages':
                addRecommendPages(chatHistory);
                break;
            case 'art':
                addRecommendArt(chatHistory);
                break;
            case 'music':
                addRecommendMusic(chatHistory);
                break;
            case 'values':
                addRecommendValues(chatHistory);
                break;
            default:
                // 默认不显示任何推荐卡片
                // 保持AI回复的简洁性
                break;
        }
    }

    // 检测资源类型关键词
    function detectResourceType(message) {
        if (message.includes('玩法') || message.includes('游戏设计') || message.includes('界面')) {
            return 'pages';
        } else if (message.includes('美术') || message.includes('图片') || message.includes('素材')) {
            return 'art';
        } else if (message.includes('音效') || message.includes('音乐') || message.includes('音频')) {
            return 'music';
        } else if (message.includes('数值') || message.includes('配置') || message.includes('平衡')) {
            return 'values';
        }
        return 'all';
    }

    // 添加推荐页面卡片
    function addRecommendPages(chatHistory) {
        const resourceHTML = `
            <div class="ai-resource recommend-pages message">
                <div class="resource-title">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M14 2H6C5.4 2 5 2.4 5 3V13C5 13.6 5.4 14 6 14H14C14.6 14 15 13.6 15 13V3C15 2.4 14.6 2 14 2ZM14 13H6V3H14V13Z"/>
                        <path d="M3 4H1V14C1 14.6 1.4 15 2 15H12V13H3V4Z"/>
                    </svg>
                    推荐页面
                    <button class="refresh-btn" title="换一换">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                            <path d="M12 2V5H9M2 12V9H5"/>
                            <path d="M12 5L10.5 3.5C9.5 2.5 8 2 6.5 2C3.5 2 1 4.5 1 7.5C1 10.5 3.5 13 6.5 13C9 13 11 11 11.5 8.5M2 9L3.5 10.5C4.5 11.5 6 12 7.5 12C10.5 12 13 9.5 13 6.5C13 3.5 10.5 1 7.5 1C5 1 3 3 2.5 5.5" stroke="currentColor" stroke-width="1" fill="none"/>
                        </svg>
                    </button>
                </div>
                <div class="pages-container">
                    <div class="page-item">
                        <div class="page-preview">Q版消除游戏界面</div>
                        <div class="page-tags">
                            <span class="tag">[Q版]</span>
                            <span class="tag">[休闲]</span>
                        </div>
                        <button class="apply-btn">应用</button>
                    </div>
                    <div class="page-item">
                        <div class="page-preview">高级组件界面</div>
                        <div class="page-tags">
                            <span class="tag">[高级]</span>
                            <span class="tag">[组件]</span>
                        </div>
                        <button class="apply-btn">应用</button>
                    </div>
                    <div class="page-item">
                        <div class="page-preview">策略游戏界面</div>
                        <div class="page-tags">
                            <span class="tag">[策略]</span>
                            <span class="tag">[复杂]</span>
                        </div>
                        <button class="apply-btn">应用</button>
                    </div>
                </div>
            </div>
        `;
        
        const resourceElement = document.createElement('div');
        resourceElement.innerHTML = resourceHTML;
        chatHistory.appendChild(resourceElement);
        scrollToBottom(chatHistory);
        
        // 添加按钮事件
        addApplyButtonEvents(resourceElement);
        
        // 添加换一换按钮事件
        const refreshBtn = resourceElement.querySelector('.refresh-btn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', function() {
                alert('正在为您刷新页面推荐...');
            });
        }
    }

    // 添加推荐美术卡片
    function addRecommendArt(chatHistory) {
        const resourceHTML = `
            <div class="ai-resource recommend-art message">
                <div class="resource-title">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M14 2H2C1.4 2 1 2.4 1 3V13C1 13.6 1.4 14 2 14H14C14.6 14 15 13.6 15 13V3C15 2.4 14.6 2 14 2ZM14 13H2V3H14V13Z"/>
                        <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" stroke-width="1"/>
                    </svg>
                    推荐美术
                    <button class="refresh-btn" title="换一换">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                            <path d="M12 2V5H9M2 12V9H5"/>
                            <path d="M12 5L10.5 3.5C9.5 2.5 8 2 6.5 2C3.5 2 1 4.5 1 7.5C1 10.5 3.5 13 6.5 13C9 13 11 11 11.5 8.5M2 9L3.5 10.5C4.5 11.5 6 12 7.5 12C10.5 12 13 9.5 13 6.5C13 3.5 10.5 1 7.5 1C5 1 3 3 2.5 5.5" stroke="currentColor" stroke-width="1" fill="none"/>
                        </svg>
                    </button>
                </div>
                <div class="art-container">
                    <div class="art-item">
                        <div class="art-preview" data-preview="角色立绘1">角色1</div>
                        <div class="art-name">角色立绘</div>
                        <button class="apply-btn">应用</button>
                    </div>
                    <div class="art-item">
                        <div class="art-preview" data-preview="背景图1">背景1</div>
                        <div class="art-name">游戏背景</div>
                        <button class="resource-btn apply-btn">应用</button>
                    </div>
                    <div class="art-item">
                        <div class="art-preview" data-preview="道具图标1">道具1</div>
                        <div class="art-name">道具图标</div>
                        <button class="resource-btn apply-btn">应用</button>
                    </div>
                    <div class="art-item">
                        <div class="art-preview" data-preview="UI元素1">UI元素</div>
                        <div class="art-name">UI组件</div>
                        <button class="resource-btn apply-btn">应用</button>
                    </div>
                    <div class="art-item">
                        <div class="art-preview" data-preview="特效1">特效</div>
                        <div class="art-name">动画特效</div>
                        <button class="resource-btn apply-btn">应用</button>
                    </div>
                </div>
            </div>
        `;
        
        const resourceElement = document.createElement('div');
        resourceElement.innerHTML = resourceHTML;
        chatHistory.appendChild(resourceElement);
        scrollToBottom(chatHistory);
        
        // 添加按钮事件
        addApplyButtonEvents(resourceElement);
        addPreviewEvents(resourceElement);
        
        // 添加换一换按钮事件
        const refreshBtn = resourceElement.querySelector('.refresh-btn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', function() {
                alert('正在为您刷新美术资源推荐...');
            });
        }
    }

    // 添加推荐音乐卡片
    function addRecommendMusic(chatHistory) {
        const resourceHTML = `
            <div class="ai-resource recommend-music message">
                <div class="resource-title">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M14 2H6C5.4 2 5 2.4 5 3V13C5 13.6 5.4 14 6 14H14C14.6 14 15 13.6 15 13V3C15 2.4 14.6 2 14 2ZM14 13H6V3H14V13Z"/>
                        <path d="M11 5L8 8L11 11" stroke="currentColor" stroke-width="1" fill="none"/>
                    </svg>
                    推荐音乐
                    <button class="refresh-btn" title="换一换">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                            <path d="M12 2V5H9M2 12V9H5"/>
                            <path d="M12 5L10.5 3.5C9.5 2.5 8 2 6.5 2C3.5 2 1 4.5 1 7.5C1 10.5 3.5 13 6.5 13C9 13 11 11 11.5 8.5M2 9L3.5 10.5C4.5 11.5 6 12 7.5 12C10.5 12 13 9.5 13 6.5C13 3.5 10.5 1 7.5 1C5 1 3 3 2.5 5.5" stroke="currentColor" stroke-width="1" fill="none"/>
                        </svg>
                    </button>
                </div>
                <div class="music-list">
                    <div class="music-item">
                        <button class="play-btn">▶</button>
                        <div class="music-info">
                            <div class="music-name">游戏主旋律</div>
                            <div class="music-duration">3:45</div>
                        </div>
                        <button class="apply-btn">应用</button>
                    </div>
                    <div class="music-item">
                        <button class="play-btn">▶</button>
                        <div class="music-info">
                            <div class="music-name">战斗音效</div>
                            <div class="music-duration">0:30</div>
                        </div>
                        <button class="apply-btn">应用</button>
                    </div>
                    <div class="music-item">
                        <button class="play-btn">▶</button>
                        <div class="music-info">
                            <div class="music-name">胜利音效</div>
                            <div class="music-duration">0:15</div>
                        </div>
                        <button class="apply-btn">应用</button>
                    </div>
                </div>
            </div>
        `;
        
        const resourceElement = document.createElement('div');
        resourceElement.innerHTML = resourceHTML;
        chatHistory.appendChild(resourceElement);
        scrollToBottom(chatHistory);
        
        // 添加按钮事件
        addApplyButtonEvents(resourceElement);
        
        // 添加播放按钮事件
        const playBtns = resourceElement.querySelectorAll('.play-btn');
        playBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                if (this.textContent === '▶') {
                    this.textContent = '⏸';
                } else {
                    this.textContent = '▶';
                }
            });
        });
        
        // 添加换一换按钮事件
        const refreshBtn = resourceElement.querySelector('.refresh-btn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', function() {
                alert('正在为您刷新音乐推荐...');
            });
        }
    }

    // 添加推荐数值卡片
    function addRecommendValues(chatHistory) {
        const resourceHTML = `
            <div class="ai-resource recommend-values message">
                <div class="resource-title">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M14 2H2C1.4 2 1 2.4 1 3V13C1 13.6 1.4 14 2 14H14C14.6 14 15 13.6 15 13V3C15 2.4 14.6 2 14 2ZM14 13H2V3H14V13Z"/>
                        <path d="M4 6H12M4 9H12M4 12H8" stroke="currentColor" stroke-width="1" fill="none"/>
                    </svg>
                    推荐数值配置
                    <button class="refresh-btn" title="换一换">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                            <path d="M12 2V5H9M2 12V9H5"/>
                            <path d="M12 5L10.5 3.5C9.5 2.5 8 2 6.5 2C3.5 2 1 4.5 1 7.5C1 10.5 3.5 13 6.5 13C9 13 11 11 11.5 8.5M2 9L3.5 10.5C4.5 11.5 6 12 7.5 12C10.5 12 13 9.5 13 6.5C13 3.5 10.5 1 7.5 1C5 1 3 3 2.5 5.5" stroke="currentColor" stroke-width="1" fill="none"/>
                        </svg>
                    </button>
                </div>
                <div class="value-summary">
                    <div class="value-title">游戏数值配置</div>
                    <div class="value-desc">基于您的需求生成的数值方案</div>
                </div>
                <div class="value-table">
                    <div class="table-row">
                        <span class="table-key">初始金币</span>
                        <span class="table-value">1000</span>
                    </div>
                    <div class="table-row">
                        <span class="table-key">每日奖励</span>
                        <span class="table-value">100</span>
                    </div>
                    <div class="table-row">
                        <span class="table-key">升级经验</span>
                        <span class="table-value">500</span>
                    </div>
                    <div class="table-row">
                        <span class="table-key">体力上限</span>
                        <span class="table-value">100</span>
                    </div>
                </div>
                <div class="value-actions">
                    <button class="action-btn value-btn">查看详情</button>
                    <button class="action-btn value-btn secondary">导出配置</button>
                    <button class="apply-btn value-btn">应用</button>
                </div>
            </div>
        `;
        
        const resourceElement = document.createElement('div');
        resourceElement.innerHTML = resourceHTML;
        chatHistory.appendChild(resourceElement);
        scrollToBottom(chatHistory);
        
        // 添加按钮事件
        addApplyButtonEvents(resourceElement);
        
        // 添加换一换按钮事件
        const refreshBtn = resourceElement.querySelector('.refresh-btn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', function() {
                alert('正在为您刷新数值推荐...');
            });
        }
    }

    // 添加应用按钮事件
    function addApplyButtonEvents(container) {
        const applyBtns = container.querySelectorAll('.apply-btn');
        applyBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                alert('资源已应用到项目！');
            });
        });
    }

    // 添加预览事件
    function addPreviewEvents(container) {
        const artPreviews = container.querySelectorAll('.art-preview');
        artPreviews.forEach(preview => {
            preview.addEventListener('click', function() {
                const previewName = this.getAttribute('data-preview');
                showPreviewModal(previewName);
            });
        });
    }

    // 显示预览模态框
    function showPreviewModal(previewName) {
        // 检查是否已存在模态框
        let modal = document.querySelector('.preview-modal');
        
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'preview-modal';
            modal.innerHTML = `
                <div class="preview-content">
                    <div class="preview-image"></div>
                    <div class="preview-name"></div>
                    <button class="close-preview">关闭</button>
                </div>
            `;
            document.body.appendChild(modal);
            
            // 关闭按钮事件
            const closeBtn = modal.querySelector('.close-preview');
            closeBtn.addEventListener('click', function() {
                modal.classList.remove('show');
            });
            
            // 点击背景关闭
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    modal.classList.remove('show');
                }
            });
        }
        
        // 更新预览内容
        const previewImage = modal.querySelector('.preview-image');
        const previewNameEl = modal.querySelector('.preview-name');
        previewImage.textContent = previewName;
        previewNameEl.textContent = previewName;
        
        // 显示模态框
        modal.classList.add('show');
    }

    // 生成AI回复
    function generateAIResponse(userMessage) {
        const responses = [
            '我理解您的需求了。让我为您分析一下...',
            '这是一个很好的想法！我可以帮您实现。',
            '收到，我正在处理您的请求。',
            '好的，让我为您生成相应的资源。',
            '明白了，我会根据您的描述来优化方案。'
        ];
        
        // 根据用户消息内容返回不同的回复
        if (userMessage.includes('页面') || userMessage.includes('界面')) {
            return '我为您推荐了一些页面设计方案，您可以在右侧资源面板查看。这些方案都是基于当前流行的设计趋势生成的。';
        } else if (userMessage.includes('美术') || userMessage.includes('图片')) {
            return '我找到了一些适合您项目的美术资源，包括角色立绘、背景图和UI组件等。请查看下方的推荐卡片。';
        } else if (userMessage.includes('音乐') || userMessage.includes('音效')) {
            return '为您推荐了一些背景音乐和音效资源，这些都可以直接应用到您的项目中。';
        } else if (userMessage.includes('数值') || userMessage.includes('配置')) {
            return '根据您的需求，我生成了一套数值配置方案。您可以在推荐卡片中查看详细参数。';
        }
        
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // 滚动到底部
    function scrollToBottom(element) {
        element.scrollTop = element.scrollHeight;
    }
    
    // ==================== AI对话演示功能 ====================
    
    // 预设对话流程
    const demoConversation = [
        {
            type: 'ai',
            message: '欢迎来到GenesisAI！我可以帮您进行项目设定、原型设计、资源管理和开发工作。请告诉我您的需求...',
            delay: 500
        },
        {
            type: 'user',
            message: '我想做一个休闲三消游戏',
            delay: 1500
        },
        {
            type: 'ai',
            message: '好的，向您推荐三个三消玩法噢',
            delay: 1500,
            action: 'showPages'
        },
        {
            type: 'user',
            message: '这个背景不太好看',
            delay: 2500
        },
        {
            type: 'ai',
            message: '好的，根据您预设的美术风格，我们可以看看这些背景',
            delay: 1500,
            action: 'showArt'
        },
        {
            type: 'user',
            message: '这个按钮可以加个音效吗？',
            delay: 2500
        },
        {
            type: 'ai',
            message: '好的，我们来试试',
            delay: 1500,
            action: 'showMusic'
        },
        {
            type: 'user',
            message: '我体验了下这个难度有点低啊',
            delay: 2500
        },
        {
            type: 'ai',
            message: '好的，让我们来提高一些难度吧',
            delay: 1500,
            action: 'showValues'
        }
    ];
    
    // 演示按钮点击事件
    if (demoBtn) {
        demoBtn.addEventListener('click', function() {
            if (isDemoPlaying) {
                stopDemo();
            } else {
                startDemo();
            }
        });
    }
    
    // 开始演示
    function startDemo() {
        isDemoPlaying = true;
        demoBtn.classList.add('playing');
        demoBtn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16"/>
                <rect x="14" y="4" width="4" height="16"/>
            </svg>
            停止
        `;
        
        // 清空聊天记录
        globalChat.innerHTML = '';
        
        // 开始播放预设对话
        playDemoSequence(0);
    }
    
    // 停止演示
    function stopDemo() {
        isDemoPlaying = false;
        if (demoTimeout) {
            clearTimeout(demoTimeout);
            demoTimeout = null;
        }
        demoBtn.classList.remove('playing');
        demoBtn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
            </svg>
            演示
        `;
    }
    
    // 播放演示序列
    function playDemoSequence(index) {
        if (!isDemoPlaying || index >= demoConversation.length) {
            if (index >= demoConversation.length) {
                // 演示结束，重置按钮状态
                setTimeout(() => {
                    stopDemo();
                }, 2000);
            }
            return;
        }
        
        const step = demoConversation[index];
        
        demoTimeout = setTimeout(() => {
            if (!isDemoPlaying) return;
            
            if (step.type === 'user') {
                // 添加用户消息
                addUserMessage(step.message, globalChat);
            } else if (step.type === 'ai') {
                // 添加AI消息
                addAIMessageForDemo(step.message, globalChat);
                
                // 执行对应的动作（显示卡片）
                if (step.action) {
                    setTimeout(() => {
                        if (!isDemoPlaying) return;
                        executeDemoAction(step.action, globalChat);
                    }, 800);
                }
            }
            
            // 播放下一步
            playDemoSequence(index + 1);
        }, step.delay);
    }
    
    // 演示专用的添加AI消息函数（不触发自动资源推荐）
    function addAIMessageForDemo(message, chatHistory) {
        const messageElement = createMessageElement(message, 'ai');
        chatHistory.appendChild(messageElement);
        scrollToBottom(chatHistory);
    }
    
    // 执行演示动作
    function executeDemoAction(action, chatHistory) {
        switch(action) {
            case 'showPages':
                addRecommendPagesForDemo(chatHistory);
                break;
            case 'showArt':
                addRecommendArtForDemo(chatHistory);
                break;
            case 'showMusic':
                addRecommendMusicForDemo(chatHistory);
                break;
            case 'showValues':
                addRecommendValuesForDemo(chatHistory);
                break;
        }
    }
    
    // 演示专用的推荐页面卡片（三消游戏相关）
    function addRecommendPagesForDemo(chatHistory) {
        const resourceHTML = `
            <div class="ai-resource recommend-pages message demo-card">
                <div class="resource-title">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M14 2H6C5.4 2 5 2.4 5 3V13C5 13.6 5.4 14 6 14H14C14.6 14 15 13.6 15 13V3C15 2.4 14.6 2 14 2ZM14 13H6V3H14V13Z"/>
                        <path d="M3 4H1V14C1 14.6 1.4 15 2 15H12V13H3V4Z"/>
                    </svg>
                    推荐三消玩法
                </div>
                <div class="pages-container">
                    <div class="page-item">
                        <div class="page-preview" style="background: linear-gradient(135deg, #FF6B6B, #FFE66D);">
                            <span style="font-size: 24px;">🍬</span>
                            <div>糖果消除</div>
                        </div>
                        <div class="page-tags">
                            <span class="tag">[经典]</span>
                            <span class="tag">[休闲]</span>
                        </div>
                        <button class="apply-btn">应用</button>
                    </div>
                    <div class="page-item">
                        <div class="page-preview" style="background: linear-gradient(135deg, #4ECDC4, #44A08D);">
                            <span style="font-size: 24px;">💎</span>
                            <div>宝石消除</div>
                        </div>
                        <div class="page-tags">
                            <span class="tag">[华丽]</span>
                            <span class="tag">[特效]</span>
                        </div>
                        <button class="apply-btn">应用</button>
                    </div>
                    <div class="page-item">
                        <div class="page-preview" style="background: linear-gradient(135deg, #A8E6CF, #88D8A3);">
                            <span style="font-size: 24px;">🐾</span>
                            <div>动物消除</div>
                        </div>
                        <div class="page-tags">
                            <span class="tag">[可爱]</span>
                            <span class="tag">[萌系]</span>
                        </div>
                        <button class="apply-btn">应用</button>
                    </div>
                </div>
            </div>
        `;
        
        const resourceElement = document.createElement('div');
        resourceElement.innerHTML = resourceHTML;
        chatHistory.appendChild(resourceElement);
        scrollToBottom(chatHistory);
        
        // 添加动画效果
        const card = resourceElement.querySelector('.demo-card');
        if (card) {
            card.style.animation = 'slideInUp 0.5s ease';
        }
    }
    
    // 演示专用的推荐美术卡片（背景相关）
    function addRecommendArtForDemo(chatHistory) {
        const resourceHTML = `
            <div class="ai-resource recommend-art message demo-card">
                <div class="resource-title">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M14 2H2C1.4 2 1 2.4 1 3V13C1 13.6 1.4 14 2 14H14C14.6 14 15 13.6 15 13V3C15 2.4 14.6 2 14 2ZM14 13H2V3H14V13Z"/>
                        <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" stroke-width="1"/>
                    </svg>
                    生成背景图片
                </div>
                <div class="art-container">
                    <div class="art-item">
                        <div class="art-preview" style="background: linear-gradient(180deg, #87CEEB 0%, #E0F6FF 50%, #98FB98 100%);">
                            <span style="font-size: 28px;">🏞️</span>
                        </div>
                        <div class="art-name">清新自然</div>
                        <button class="apply-btn">应用</button>
                    </div>
                    <div class="art-item">
                        <div class="art-preview" style="background: linear-gradient(180deg, #FFD700 0%, #FFA500 50%, #FF6347 100%);">
                            <span style="font-size: 28px;">🌅</span>
                        </div>
                        <div class="art-name">暖色夕阳</div>
                        <button class="apply-btn">应用</button>
                    </div>
                    <div class="art-item">
                        <div class="art-preview" style="background: linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);">
                            <span style="font-size: 28px;">🌌</span>
                        </div>
                        <div class="art-name">星空梦幻</div>
                        <button class="apply-btn">应用</button>
                    </div>
                    <div class="art-item">
                        <div class="art-preview" style="background: linear-gradient(180deg, #FF69B4 0%, #FFB6C1 50%, #FFC0CB 100%);">
                            <span style="font-size: 28px;">🍭</span>
                        </div>
                        <div class="art-name">糖果世界</div>
                        <button class="apply-btn">应用</button>
                    </div>
                </div>
            </div>
        `;
        
        const resourceElement = document.createElement('div');
        resourceElement.innerHTML = resourceHTML;
        chatHistory.appendChild(resourceElement);
        scrollToBottom(chatHistory);
        
        // 添加动画效果
        const card = resourceElement.querySelector('.demo-card');
        if (card) {
            card.style.animation = 'slideInUp 0.5s ease';
        }
    }
    
    // 演示专用的推荐音乐卡片（音效相关）
    function addRecommendMusicForDemo(chatHistory) {
        const resourceHTML = `
            <div class="ai-resource recommend-music message demo-card">
                <div class="resource-title">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M14 2H6C5.4 2 5 2.4 5 3V13C5 13.6 5.4 14 6 14H14C14.6 14 15 13.6 15 13V3C15 2.4 14.6 2 14 2ZM14 13H6V3H14V13Z"/>
                        <path d="M11 5L8 8L11 11" stroke="currentColor" stroke-width="1" fill="none"/>
                    </svg>
                    生成按钮音效
                </div>
                <div class="music-list">
                    <div class="music-item">
                        <button class="play-btn">▶</button>
                        <div class="music-info">
                            <div class="music-name">清脆点击音</div>
                            <div class="music-duration">0:02</div>
                        </div>
                        <button class="apply-btn">应用</button>
                    </div>
                    <div class="music-item">
                        <button class="play-btn">▶</button>
                        <div class="music-info">
                            <div class="music-name">魔法音效</div>
                            <div class="music-duration">0:03</div>
                        </div>
                        <button class="apply-btn">应用</button>
                    </div>
                    <div class="music-item">
                        <button class="play-btn">▶</button>
                        <div class="music-info">
                            <div class="music-name">泡泡破裂音</div>
                            <div class="music-duration">0:02</div>
                        </div>
                        <button class="apply-btn">应用</button>
                    </div>
                </div>
            </div>
        `;
        
        const resourceElement = document.createElement('div');
        resourceElement.innerHTML = resourceHTML;
        chatHistory.appendChild(resourceElement);
        scrollToBottom(chatHistory);
        
        // 添加动画效果
        const card = resourceElement.querySelector('.demo-card');
        if (card) {
            card.style.animation = 'slideInUp 0.5s ease';
        }
        
        // 添加播放按钮事件
        const playBtns = resourceElement.querySelectorAll('.play-btn');
        playBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                if (this.textContent === '▶') {
                    this.textContent = '⏸';
                } else {
                    this.textContent = '▶';
                }
            });
        });
    }
    
    // 演示专用的推荐数值卡片（难度调整相关）
    function addRecommendValuesForDemo(chatHistory) {
        const resourceHTML = `
            <div class="ai-resource recommend-values message demo-card">
                <div class="resource-title">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M14 2H2C1.4 2 1 2.4 1 3V13C1 13.6 1.4 14 2 14H14C14.6 14 15 13.6 15 13V3C15 2.4 14.6 2 14 2ZM14 13H2V3H14V13Z"/>
                        <path d="M4 6H12M4 9H12M4 12H8" stroke="currentColor" stroke-width="1" fill="none"/>
                    </svg>
                    修改游戏数值
                </div>
                <div class="value-summary">
                    <div class="value-title">难度提升方案</div>
                    <div class="value-desc">根据您的反馈调整的游戏参数</div>
                </div>
                <div class="value-table">
                    <div class="table-row">
                        <span class="table-key">步数限制</span>
                        <span class="table-value" style="color: #FF6B6B;">20 <span style="font-size: 12px; color: #888;">← 25</span></span>
                    </div>
                    <div class="table-row">
                        <span class="table-key">目标分数</span>
                        <span class="table-value" style="color: #4ECDC4;">5000 <span style="font-size: 12px; color: #888;">← 3000</span></span>
                    </div>
                    <div class="table-row">
                        <span class="table-key">障碍物数量</span>
                        <span class="table-value" style="color: #4ECDC4;">8 <span style="font-size: 12px; color: #888;">← 3</span></span>
                    </div>
                    <div class="table-row">
                        <span class="table-key">特殊元素</span>
                        <span class="table-value">炸弹、彩虹糖</span>
                    </div>
                </div>
                <div class="value-actions">
                    <button class="action-btn value-btn">查看详情</button>
                    <button class="apply-btn value-btn">应用调整</button>
                </div>
            </div>
        `;
        
        const resourceElement = document.createElement('div');
        resourceElement.innerHTML = resourceHTML;
        chatHistory.appendChild(resourceElement);
        scrollToBottom(chatHistory);
        
        // 添加动画效果
        const card = resourceElement.querySelector('.demo-card');
        if (card) {
            card.style.animation = 'slideInUp 0.5s ease';
        }
    }
    
    // 添加卡片进入动画的CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .demo-card {
            animation: slideInUp 0.5s ease;
        }
    `;
    document.head.appendChild(style);

    // ==================== 策划模块功能 ====================
    
    // 模拟数据：记忆库词条
    let memoryStoreData = [
        { id: 1, keyword: '主角名字', value: '李逍遥', category: '角色设定', source: 'AI提取' },
        { id: 2, keyword: '游戏类型', value: '开放世界RPG', category: '核心设定', source: 'AI提取' },
        { id: 3, keyword: '世界观', value: '仙侠古风', category: '世界观', source: 'AI提取' },
        { id: 4, keyword: '核心玩法', value: '御剑飞行+回合制战斗', category: '玩法机制', source: 'AI提取' }
    ];
    
    // 美术参考图数据
    let artRefData = [
        { id: 1, name: '角色参考A.jpg', type: '角色', thumb: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)' },
        { id: 2, name: '场景概念B.jpg', type: '背景', thumb: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' },
        { id: 3, name: 'UI风格C.jpg', type: 'UI', thumb: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)' },
        { id: 4, name: '特效参考D.jpg', type: '特效', thumb: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)' },
        { id: 5, name: '图标集E.jpg', type: '图标', thumb: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }
    ];
    
    // 音频参考数据
    let audioRefData = [
        { id: 1, name: '战斗BGM.mp3', type: 'BGM' },
        { id: 2, name: '点击音效.mp3', type: 'SFX' },
        { id: 3, name: '角色配音.mp3', type: 'VO' }
    ];
    
    // 版本管理数据
    let versionData = [
        { id: 1, version: 'v1.2.5', date: '2024-01-15', author: '张三', desc: '修复战斗系统BUG', current: true },
        { id: 2, version: 'v1.2.4', date: '2024-01-12', author: '李四', desc: '新增角色技能系统', current: false },
        { id: 3, version: 'v1.2.3', date: '2024-01-10', author: '王五', desc: '优化UI交互体验', current: false },
        { id: 4, version: 'v1.2.2', date: '2024-01-08', author: '张三', desc: '调整数值平衡', current: false },
        { id: 5, version: 'v1.2.1', date: '2024-01-05', author: '李四', desc: '新增副本关卡', current: false },
        { id: 6, version: 'v1.2.0', date: '2024-01-01', author: '王五', desc: '大版本更新', current: false }
    ];
    
    // 模拟数据：配置表
    let configTablesData = [
        {
            id: 'character',
            name: '角色配置表',
            description: '定义游戏中所有角色的基础属性、成长曲线和战斗数值',
            pages: ['角色列表页', '战斗场景', '角色详情页'],
            columns: ['ID', '名称', '职业', '攻击力', '防御力'],
            columnDesc: {
                'ID': '角色唯一标识符',
                '名称': '角色显示名称',
                '职业': '角色职业类型（近战/远程/辅助）',
                '攻击力': '基础攻击数值，影响造成伤害',
                '防御力': '基础防御数值，影响受到伤害'
            },
            data: [
                { ID: '001', 名称: '战士', 职业: '近战', 攻击力: '100', 防御力: '80' },
                { ID: '002', 名称: '法师', 职业: '远程', 攻击力: '80', 防御力: '50' },
                { ID: '003', 名称: '刺客', 职业: '近战', 攻击力: '120', 防御力: '60' }
            ]
        },
        {
            id: 'level',
            name: '关卡配置表',
            description: '配置游戏关卡信息，包括关卡名称、难度等级和通关奖励',
            pages: ['第一章地图', '第二章地图'],
            columns: ['关卡ID', '关卡名', '难度', '奖励'],
            columnDesc: {
                '关卡ID': '关卡唯一标识符',
                '关卡名': '关卡显示名称',
                '难度': '关卡难度等级（简单/中等/困难）',
                '奖励': '通关后获得的奖励内容'
            },
            data: [
                { 关卡ID: 'L01', 关卡名: '新手村', 难度: '简单', 奖励: '100金币' },
                { 关卡ID: 'L02', 关卡名: '迷雾森林', 难度: '中等', 奖励: '200金币' }
            ]
        },
        {
            id: 'item',
            name: '道具配置表',
            description: '定义游戏中所有道具的信息，包括消耗品、装备等类型',
            pages: ['背包页面', '商店页面'],
            columns: ['道具ID', '道具名', '类型', '效果'],
            columnDesc: {
                '道具ID': '道具唯一标识符',
                '道具名': '道具显示名称',
                '类型': '道具类型（消耗品/装备/材料）',
                '效果': '道具使用效果描述'
            },
            data: [
                { 道具ID: 'I01', 道具名: '生命药水', 类型: '消耗品', 效果: '恢复50HP' },
                { 道具ID: 'I02', 道具名: '铁剑', 类型: '装备', 效果: '攻击+10' }
            ]
        },
        {
            id: 'skill',
            name: '技能配置表',
            description: '配置角色技能数据，包括技能消耗、伤害效果等',
            pages: ['技能树页面', '战斗场景'],
            columns: ['技能ID', '技能名', '消耗', '伤害'],
            columnDesc: {
                '技能ID': '技能唯一标识符',
                '技能名': '技能显示名称',
                '消耗': '释放技能所需的资源消耗',
                '伤害': '技能造成的伤害数值'
            },
            data: [
                { 技能ID: 'S01', 技能名: '火球术', 消耗: '20MP', 伤害: '100' },
                { 技能ID: 'S02', 技能名: '治疗术', 消耗: '30MP', 伤害: '0' }
            ]
        }
    ];
    
    // 当前选中的配置表
    let currentConfigTable = null;
    
    // 获取DOM元素
    const memoryList = document.getElementById('memoryList');
    const configGrid = document.getElementById('configGrid');
    const planningContainer = document.querySelector('.planning-container');
    const configDetail = document.getElementById('configDetail');
    const backToListBtn = document.getElementById('backToListBtn');
    const saveConfigBtn = document.getElementById('saveConfigBtn');
    const addRowBtn = document.getElementById('addRowBtn');
    const aiFillDetailBtn = document.getElementById('aiFillDetailBtn');
    
    // 记忆库管理弹窗相关元素
    const manageMemoryBtn = document.getElementById('manageMemoryBtn');
    const memoryModal = document.getElementById('memoryModal');
    const memoryModalOverlay = document.getElementById('memoryModalOverlay');
    const memoryModalClose = document.getElementById('memoryModalClose');
    const memoryManageList = document.getElementById('memoryManageList');
    const memoryKeywordInput = document.getElementById('memoryKeywordInput');
    const memoryValueInput = document.getElementById('memoryValueInput');
    const memoryAddBtn = document.getElementById('memoryAddBtn');
    const memoryCount = document.getElementById('memoryCount');
    
    // 更新记忆库数量显示
    function updateMemoryCount() {
        if (memoryCount) {
            memoryCount.textContent = memoryStoreData.length;
        }
    }
    
    // 打开记忆库管理弹窗
    function openMemoryModal() {
        if (memoryModal) {
            memoryModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            renderMemoryManageList();
        }
    }
    
    // 关闭记忆库管理弹窗
    function closeMemoryModal() {
        if (memoryModal) {
            memoryModal.style.display = 'none';
            document.body.style.overflow = '';
        }
    }
    
    // 渲染记忆库管理列表
    function renderMemoryManageList() {
        if (!memoryManageList) return;
        memoryManageList.innerHTML = memoryStoreData.map(memory => `
            <div class="memory-manage-item" data-id="${memory.id}">
                <span class="memory-manage-keyword">${memory.keyword}</span>
                <span class="memory-manage-value">${memory.value}</span>
                <button class="memory-manage-delete" data-id="${memory.id}">✕</button>
            </div>
        `).join('');
        
        // 绑定删除事件
        memoryManageList.querySelectorAll('.memory-manage-delete').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.dataset.id);
                deleteMemoryItem(id);
            });
        });
    }
    
    // 删除记忆词条
    function deleteMemoryItem(id) {
        memoryStoreData = memoryStoreData.filter(m => m.id !== id);
        renderMemoryManageList();
        updateMemoryCount();
    }
    
    // 添加记忆词条
    function addMemoryItemFromModal() {
        const keyword = memoryKeywordInput.value.trim();
        const value = memoryValueInput.value.trim();
        
        if (!keyword || !value) {
            showToast('请输入关键词和值');
            return;
        }
        
        const newMemory = {
            id: Date.now(),
            keyword: keyword,
            value: value,
            category: '自定义',
            source: '手动添加'
        };
        
        memoryStoreData.push(newMemory);
        memoryKeywordInput.value = '';
        memoryValueInput.value = '';
        renderMemoryManageList();
        updateMemoryCount();
        showToast('已添加记忆');
    }
    
    // ==================== 美术参考库管理 ====================
    const manageArtRefBtn = document.getElementById('manageArtRefBtn');
    const artRefModal = document.getElementById('artRefModal');
    const artRefModalOverlay = document.getElementById('artRefModalOverlay');
    const artRefModalClose = document.getElementById('artRefModalClose');
    const artRefList = document.getElementById('artRefList');
    const artRefCount = document.getElementById('artRefCount');
    
    function updateArtRefCount() {
        if (artRefCount) {
            artRefCount.textContent = artRefData.length;
        }
    }
    
    function openArtRefModal() {
        if (artRefModal) {
            artRefModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            renderArtRefList();
        }
    }
    
    function closeArtRefModal() {
        if (artRefModal) {
            artRefModal.style.display = 'none';
            document.body.style.overflow = '';
        }
    }
    
    function renderArtRefList() {
        if (!artRefList) return;
        artRefList.innerHTML = artRefData.map(item => `
            <div class="art-ref-item" data-id="${item.id}">
                <div class="art-ref-thumb" style="background: ${item.thumb};"></div>
                <div class="art-ref-info">
                    <div class="art-ref-name">${item.name}</div>
                    <span class="art-ref-type">${item.type}</span>
                </div>
                <button class="art-ref-delete" data-id="${item.id}">✕</button>
            </div>
        `).join('');
        
        artRefList.querySelectorAll('.art-ref-delete').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.dataset.id);
                deleteArtRefItem(id);
            });
        });
    }
    
    function deleteArtRefItem(id) {
        artRefData = artRefData.filter(item => item.id !== id);
        renderArtRefList();
        updateArtRefCount();
        showToast('已删除参考图');
    }
    
    // ==================== 音效参考库管理 ====================
    const manageAudioRefBtn = document.getElementById('manageAudioRefBtn');
    const audioRefModal = document.getElementById('audioRefModal');
    const audioRefModalOverlay = document.getElementById('audioRefModalOverlay');
    const audioRefModalClose = document.getElementById('audioRefModalClose');
    const audioRefList = document.getElementById('audioRefList');
    const audioRefCount = document.getElementById('audioRefCount');
    
    function updateAudioRefCount() {
        if (audioRefCount) {
            audioRefCount.textContent = audioRefData.length;
        }
    }
    
    function openAudioRefModal() {
        if (audioRefModal) {
            audioRefModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            renderAudioRefList();
        }
    }
    
    function closeAudioRefModal() {
        if (audioRefModal) {
            audioRefModal.style.display = 'none';
            document.body.style.overflow = '';
        }
    }
    
    function renderAudioRefList() {
        if (!audioRefList) return;
        const typeColors = {
            'BGM': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            'SFX': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            'VO': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
        };
        
        audioRefList.innerHTML = audioRefData.map(item => `
            <div class="audio-ref-item" data-id="${item.id}">
                <div class="audio-ref-icon" style="background: ${typeColors[item.type]};">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 18V5l12-2v13"/>
                        <circle cx="6" cy="18" r="3"/>
                        <circle cx="18" cy="16" r="3"/>
                    </svg>
                </div>
                <div class="audio-ref-info">
                    <div class="audio-ref-name">${item.name}</div>
                    <span class="audio-ref-type ${item.type.toLowerCase()}">${item.type}</span>
                </div>
                <button class="audio-ref-delete" data-id="${item.id}">✕</button>
            </div>
        `).join('');
        
        audioRefList.querySelectorAll('.audio-ref-delete').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.dataset.id);
                deleteAudioRefItem(id);
            });
        });
    }
    
    function deleteAudioRefItem(id) {
        audioRefData = audioRefData.filter(item => item.id !== id);
        renderAudioRefList();
        updateAudioRefCount();
        showToast('已删除音频');
    }
    
    // ==================== 版本管理库 ====================
    const manageVersionBtn = document.getElementById('manageVersionBtn');
    const versionModal = document.getElementById('versionModal');
    const versionModalOverlay = document.getElementById('versionModalOverlay');
    const versionModalClose = document.getElementById('versionModalClose');
    const versionList = document.getElementById('versionList');
    const versionCount = document.getElementById('versionCount');
    
    function updateVersionCount() {
        if (versionCount) {
            versionCount.textContent = versionData.length;
        }
    }
    
    function openVersionModal() {
        if (versionModal) {
            versionModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            renderVersionList();
        }
    }
    
    function closeVersionModal() {
        if (versionModal) {
            versionModal.style.display = 'none';
            document.body.style.overflow = '';
        }
    }
    
    function renderVersionList() {
        if (!versionList) return;
        versionList.innerHTML = versionData.map(item => `
            <div class="version-item ${item.current ? 'current' : ''}" data-id="${item.id}">
                <div class="version-info">
                    <div class="version-number">${item.version}</div>
                    <div class="version-meta">
                        <span class="version-date">${item.date}</span>
                        <span class="version-author">${item.author}</span>
                    </div>
                    <div class="version-desc">${item.desc}</div>
                </div>
                ${item.current ? '<span class="version-current-badge">当前</span>' : `<button class="version-rollback-btn" data-id="${item.id}">回滚</button>`}
            </div>
        `).join('');
        
        versionList.querySelectorAll('.version-rollback-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.dataset.id);
                rollbackVersion(id);
            });
        });
    }
    
    function rollbackVersion(id) {
        versionData.forEach(v => v.current = false);
        const target = versionData.find(v => v.id === id);
        if (target) {
            target.current = true;
            renderVersionList();
            showToast(`已回滚到 ${target.version}`);
        }
    }
    
    // 渲染配置表网格
    function renderConfigGrid() {
        if (!configGrid) return;
        configGrid.innerHTML = configTablesData.map(config => `
            <div class="config-card" data-id="${config.id}">
                <div class="config-card-title">${config.name}</div>
                <div class="config-card-desc">${config.description}</div>
                <div class="config-card-pages">${config.pages.length}个关联页面</div>
                <button class="config-card-btn view-detail-btn" data-id="${config.id}">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                    </svg>
                    查看详情
                </button>
            </div>
        `).join('');
        
        // 绑定卡片点击事件
        configGrid.querySelectorAll('.config-card').forEach(card => {
            card.addEventListener('click', function(e) {
                if (e.target.classList.contains('view-detail-btn') || e.target.closest('.view-detail-btn')) {
                    e.stopPropagation();
                    const id = e.target.closest('.view-detail-btn').dataset.id;
                    showConfigDetail(id);
                } else {
                    const id = this.dataset.id;
                    showConfigDetail(id);
                }
            });
        });
    }
    
    // 显示配置表详情
    function showConfigDetail(configId) {
        currentConfigTable = configTablesData.find(c => c.id === configId);
        if (!currentConfigTable) return;
        
        // 隐藏列表，显示详情
        planningContainer.style.display = 'none';
        configDetail.style.display = 'block';
        
        // 更新标题
        document.getElementById('detailTitle').textContent = currentConfigTable.name;
        
        // 更新配置表说明和关联页面信息
        document.getElementById('detailInfo').innerHTML = `
            <div class="detail-desc">${currentConfigTable.description}</div>
            <div class="detail-pages"><strong>关联页面:</strong> ${currentConfigTable.pages.join(', ')}</div>
        `;
        
        // 渲染表格
        renderConfigTable();
    }
    
    // 渲染配置表表格
    function renderConfigTable() {
        if (!currentConfigTable) return;
        
        const tableHead = document.getElementById('tableHead');
        const tableBody = document.getElementById('tableBody');
        
        // 表头 - 带字段说明
        tableHead.innerHTML = `
            <tr>
                ${currentConfigTable.columns.map(col => `
                    <th>
                        <div class="th-title">${col}</div>
                        <div class="th-desc">${currentConfigTable.columnDesc[col] || ''}</div>
                    </th>
                `).join('')}
            </tr>
        `;
        
        // 表体
        tableBody.innerHTML = currentConfigTable.data.map((row, index) => `
            <tr data-index="${index}">
                ${currentConfigTable.columns.map(col => `
                    <td><input type="text" value="${row[col] || ''}" data-col="${col}" data-row="${index}"></td>
                `).join('')}
            </tr>
        `).join('');
    }
    
    // 返回列表
    function backToList() {
        configDetail.style.display = 'none';
        planningContainer.style.display = 'block';
        currentConfigTable = null;
    }
    
    // 添加行
    function addRow() {
        if (!currentConfigTable) return;
        
        const newRow = {};
        currentConfigTable.columns.forEach(col => {
            newRow[col] = '';
        });
        currentConfigTable.data.push(newRow);
        renderConfigTable();
    }
    
    // AI填充（卡片上）
    function handleAIFill(configId) {
        const config = configTablesData.find(c => c.id === configId);
        if (!config) return;
        
        // 模拟AI填充效果
        showToast(`正在AI填充「${config.name}」...`);
        
        setTimeout(() => {
            // 模拟填充一些空值
            let fillCount = 0;
            config.data.forEach(row => {
                config.columns.forEach(col => {
                    if (!row[col]) {
                        row[col] = generateMockValue(col);
                        fillCount++;
                    }
                });
            });
            
            showToast(`已填充 ${fillCount} 个空值`);
            
            // 如果在详情页，刷新表格
            if (currentConfigTable && currentConfigTable.id === configId) {
                renderConfigTable();
            }
        }, 1000);
    }
    
    // AI填充（详情页）
    function handleAIFillDetail() {
        if (!currentConfigTable) return;
        
        showToast('AI正在分析并填充数据...');
        
        setTimeout(() => {
            let fillCount = 0;
            currentConfigTable.data.forEach(row => {
                currentConfigTable.columns.forEach(col => {
                    if (!row[col]) {
                        row[col] = generateMockValue(col);
                        fillCount++;
                    }
                });
            });
            
            // 如果没有空值，优化现有值
            if (fillCount === 0) {
                showToast('数据已完整，无需填充');
            } else {
                showToast(`已填充 ${fillCount} 个空值`);
            }
            
            renderConfigTable();
        }, 800);
    }
    
    // 生成模拟值
    function generateMockValue(column) {
        const mocks = {
            'ID': 'NEW' + Math.floor(Math.random() * 1000),
            '名称': '新项目' + Math.floor(Math.random() * 100),
            '职业': ['近战', '远程', '辅助'][Math.floor(Math.random() * 3)],
            '攻击力': Math.floor(Math.random() * 100 + 50).toString(),
            '防御力': Math.floor(Math.random() * 80 + 30).toString(),
            '关卡ID': 'L' + Math.floor(Math.random() * 100),
            '关卡名': '新关卡' + Math.floor(Math.random() * 100),
            '难度': ['简单', '中等', '困难'][Math.floor(Math.random() * 3)],
            '奖励': Math.floor(Math.random() * 500 + 100) + '金币',
            '道具ID': 'I' + Math.floor(Math.random() * 1000),
            '道具名': '新道具' + Math.floor(Math.random() * 100),
            '类型': ['消耗品', '装备', '材料'][Math.floor(Math.random() * 3)],
            '效果': '效果' + Math.floor(Math.random() * 10),
            '技能ID': 'S' + Math.floor(Math.random() * 100),
            '技能名': '新技能' + Math.floor(Math.random() * 100),
            '消耗': Math.floor(Math.random() * 50 + 10) + 'MP',
            '伤害': Math.floor(Math.random() * 200 + 50).toString()
        };
        return mocks[column] || '数据' + Math.floor(Math.random() * 100);
    }
    
    // 保存配置表
    function saveConfig() {
        if (!currentConfigTable) return;
        
        // 收集输入框的数据
        const inputs = document.querySelectorAll('#tableBody input');
        inputs.forEach(input => {
            const col = input.dataset.col;
            const rowIndex = parseInt(input.dataset.row);
            if (currentConfigTable.data[rowIndex]) {
                currentConfigTable.data[rowIndex][col] = input.value;
            }
        });
        
        showToast('配置表已保存');
    }
    
    // 上传文档
    // 添加记忆词条
    // 显示提示
    function showToast(message) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: #8974C6;
            color: #fff;
            padding: 12px 20px;
            border-radius: 8px;
            font-size: 13px;
            z-index: 9999;
            animation: slideInRight 0.3s ease;
        `;
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }

    // ==================== 资源管理功能 ====================
    
    // 示例资源数据
    const resourcesData = [
        { id: 1, name: '首页背景图.png', type: 'art', tag: 'background', page: 'home', size: '2.4MB', format: 'PNG', source: 'ai', status: 'used', usage: ['首页'] },
        { id: 2, name: '主角角色.png', type: 'art', tag: 'character', page: 'game', size: '1.8MB', format: 'PNG', source: 'local', status: 'used', usage: ['游戏页'] },
        { id: 3, name: '主界面BGM.mp3', type: 'music', tag: 'bgm', page: 'home', size: '4.2MB', format: 'MP3', source: 'ai', status: 'used', usage: ['首页', '设置页'] },
        { id: 4, name: '按钮点击音效.wav', type: 'music', tag: 'sfx', page: 'home', size: '156KB', format: 'WAV', source: 'local', status: 'used', usage: ['首页', '游戏页', '商店页'] },
        { id: 5, name: '游戏UI套装.png', type: 'art', tag: 'ui', page: 'game', size: '3.1MB', format: 'PNG', source: 'ai', status: 'used', usage: ['游戏页'] },
        { id: 6, name: '商店图标集.png', type: 'art', tag: 'icon', page: 'shop', size: '890KB', format: 'PNG', source: 'local', status: 'used', usage: ['商店页'] },
        { id: 7, name: '战斗音效组.mp3', type: 'music', tag: 'sfx', page: 'game', size: '2.8MB', format: 'MP3', source: 'ai', status: 'used', usage: ['游戏页'] },
        { id: 8, name: '角色头像框.png', type: 'art', tag: 'ui', page: 'home', size: '456KB', format: 'PNG', source: 'local', status: 'unused', usage: [] },
        { id: 9, name: '胜利特效.png', type: 'art', tag: 'effect', page: 'game', size: '1.2MB', format: 'PNG', source: 'ai', status: 'used', usage: [] },
        { id: 10, name: '设置页背景.png', type: 'art', tag: 'background', page: 'settings', size: '1.5MB', format: 'PNG', source: 'local', status: 'used', usage: ['设置页'] },
        { id: 11, name: '金币图标.png', type: 'art', tag: 'icon', page: 'shop', size: '234KB', format: 'PNG', source: 'ai', status: 'used', usage: ['商店页', '游戏页'] },
        { id: 12, name: '道具图标集.png', type: 'art', tag: 'icon', page: 'shop', size: '1.1MB', format: 'PNG', source: 'local', status: 'used', usage: ['商店页'] },
        { id: 13, name: '游戏背景乐.mp3', type: 'music', tag: 'bgm', page: 'game', size: '5.6MB', format: 'MP3', source: 'ai', status: 'used', usage: ['游戏页'] },
        { id: 14, name: '失败音效.wav', type: 'music', tag: 'sfx', page: 'game', size: '234KB', format: 'WAV', source: 'local', status: 'used', usage: ['游戏页'] },
        { id: 15, name: '角色待机动画.png', type: 'art', tag: 'character', page: 'game', size: '2.3MB', format: 'PNG', source: 'ai', status: 'used', usage: [] },
        { id: 16, name: '弹窗UI.png', type: 'art', tag: 'ui', page: 'unassigned', size: '678KB', format: 'PNG', source: 'local', status: 'unused', usage: [] },
        { id: 17, name: '升级特效.png', type: 'art', tag: 'effect', page: 'game', size: '890KB', format: 'PNG', source: 'ai', status: 'used', usage: ['游戏页'] },
        { id: 18, name: '菜单背景音乐.mp3', type: 'music', tag: 'bgm', page: 'settings', size: '3.4MB', format: 'MP3', source: 'local', status: 'used', usage: ['设置页'] },
        { id: 19, name: '关卡开始音乐.mp3', type: 'music', tag: 'bgm', page: 'game', size: '3.8MB', format: 'MP3', source: 'ai', status: 'used', usage: ['游戏页'] },
        { id: 20, name: '获得道具音效.mp3', type: 'music', tag: 'sfx', page: 'game', size: '128KB', format: 'MP3', source: 'local', status: 'used', usage: ['游戏页'] },
        { id: 21, name: '商店背景音乐.mp3', type: 'music', tag: 'bgm', page: 'shop', size: '4.5MB', format: 'MP3', source: 'ai', status: 'used', usage: ['商店页'] },
        { id: 22, name: '打开背包音效.wav', type: 'music', tag: 'sfx', page: 'game', size: '89KB', format: 'WAV', source: 'local', status: 'used', usage: ['游戏页'] },
        { id: 23, name: '剧情背景音乐.mp3', type: 'music', tag: 'bgm', page: 'story', size: '6.2MB', format: 'MP3', source: 'ai', status: 'used', usage: ['剧情页'] },
        { id: 24, name: '抽奖音效.wav', type: 'music', tag: 'sfx', page: 'gacha', size: '256KB', format: 'WAV', source: 'ai', status: 'used', usage: ['抽卡页'] }
    ];

    // 资源管理状态
    let currentSubTab = 'art'; // 'art' 或 'music'
    let currentFilter = { type: 'all' };
    let selectedResources = new Set();
    let isBatchMode = false;

    // 初始化资源管理
    function initResourcesManager() {
        renderResourcesByType();
        bindResourceEvents();
    }

    // 根据当前子标签渲染资源
    function renderResourcesByType() {
        if (currentSubTab === 'art') {
            renderArtGrid();
        } else {
            renderMusicList();
        }
        updateResourceCount();
    }

    // 渲染美术资源网格
    function renderArtGrid() {
        const grid = document.getElementById('artGrid');
        if (!grid) return;

        const artResources = resourcesData.filter(r => r.type === 'art' && (currentFilter.type === 'all' || r.tag === currentFilter.type));
        
        grid.innerHTML = artResources.map(resource => `
            <div class="resource-card" data-id="${resource.id}">
                <div class="resource-preview">
                    <div class="default-thumbnail"></div>
                </div>
                <div class="resource-info">
                    <div class="resource-name">${resource.name}</div>
                    <div class="resource-meta">
                        <span class="resource-specs">${resource.format} · ${resource.size}</span>
                    </div>
                </div>
                <div class="resource-actions">
                    <button class="resource-action-btn btn-local" data-action="local" data-id="${resource.id}" title="本地替换">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                            <polyline points="17 8 12 3 7 8"/>
                            <line x1="12" y1="3" x2="12" y2="15"/>
                        </svg>
                        本地
                    </button>
                    <button class="resource-action-btn btn-ai" data-action="ai" data-id="${resource.id}" title="AI替换">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                            <path d="M2 17l10 5 10-5"/>
                            <path d="M2 12l10 5 10-5"/>
                        </svg>
                        AI
                    </button>
                    <button class="resource-action-btn btn-finetune" data-action="finetune" data-id="${resource.id}" title="微调">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                        微调
                    </button>
                    <button class="resource-action-btn btn-export" data-action="export" data-id="${resource.id}" title="导出">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                            <polyline points="7 10 12 15 17 10"/>
                            <line x1="12" y1="15" x2="12" y2="3"/>
                        </svg>
                        导出
                    </button>
                </div>
            </div>
        `).join('');
    }

    // 渲染音乐资源列表
    function renderMusicList() {
        const list = document.getElementById('musicList');
        if (!list) return;

        const musicResources = resourcesData.filter(r => r.type === 'music' && (currentFilter.type === 'all' || r.tag === currentFilter.type));
        
        list.innerHTML = musicResources.map(resource => `
            <div class="music-item" data-id="${resource.id}">
                <div class="music-waveform">
                    <div class="wave-bar"></div>
                    <div class="wave-bar"></div>
                    <div class="wave-bar"></div>
                    <div class="wave-bar"></div>
                    <div class="wave-bar"></div>
                </div>
                <div class="music-info">
                    <div class="music-name">${resource.name}</div>
                    <div class="music-meta">
                        ${resource.format} · ${resource.size}
                        <span class="music-tag ${resource.tag}">${getTagLabel(resource.tag)}</span>
                    </div>
                </div>
                <div class="music-actions">
                    <button class="music-action-btn" data-action="local" data-id="${resource.id}" title="本地替换">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                            <polyline points="17 8 12 3 7 8"/>
                            <line x1="12" y1="3" x2="12" y2="15"/>
                        </svg>
                    </button>
                    <button class="music-action-btn" data-action="ai" data-id="${resource.id}" title="AI替换">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                            <path d="M2 17l10 5 10-5"/>
                            <path d="M2 12l10 5 10-5"/>
                        </svg>
                    </button>
                    <button class="music-action-btn" data-action="finetune" data-id="${resource.id}" title="微调">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                    </button>
                    <button class="music-action-btn" data-action="export" data-id="${resource.id}" title="导出">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                            <polyline points="7 10 12 15 17 10"/>
                            <line x1="12" y1="15" x2="12" y2="3"/>
                        </svg>
                    </button>
                </div>
            </div>
        `).join('');
    }

    // 更新资源计数
    function updateResourceCount() {
        const countEl = document.getElementById('totalResourceCount');
        if (!countEl) return;
        
        if (currentSubTab === 'art') {
            const artCount = resourcesData.filter(r => r.type === 'art' && (currentFilter.type === 'all' || r.tag === currentFilter.type)).length;
            countEl.textContent = artCount;
        } else {
            const musicCount = resourcesData.filter(r => r.type === 'music' && (currentFilter.type === 'all' || r.tag === currentFilter.type)).length;
            countEl.textContent = musicCount;
        }
    }

    // 获取标签显示文本
    function getTagLabel(tag) {
        const labels = {
            ui: 'UI', character: '角色', background: '背景', effect: '特效', icon: '图标',
            bgm: 'BGM', sfx: '音效'
        };
        return labels[tag] || tag;
    }

    // 获取标签显示文本
    function getTagLabel(tag) {
        const labels = {
            ui: 'UI', character: '角色', background: '背景', effect: '特效', icon: '图标',
            bgm: 'BGM', sfx: '音效'
        };
        return labels[tag] || tag;
    }

    // 绑定资源相关事件
    function bindResourceEvents() {
        // 子标签切换事件
        const subTabBtns = document.querySelectorAll('.sub-tab-btn');
        subTabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                subTabBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentSubTab = this.dataset.subtab;
                currentFilter.type = 'all'; // 重置筛选
                
                // 切换显示内容
                const artGrid = document.getElementById('artGrid');
                const musicList = document.getElementById('musicList');
                const artFilter = document.getElementById('artFilter');
                const musicFilter = document.getElementById('musicFilter');
                const artStylePreset = document.getElementById('artStylePreset');
                const musicStylePreset = document.getElementById('musicStylePreset');
                
                if (currentSubTab === 'art') {
                    artGrid.style.display = 'grid';
                    musicList.style.display = 'none';
                    artFilter.style.display = 'flex';
                    musicFilter.style.display = 'none';
                    if (artStylePreset) artStylePreset.style.display = 'block';
                    if (musicStylePreset) musicStylePreset.style.display = 'none';
                } else {
                    artGrid.style.display = 'none';
                    musicList.style.display = 'flex';
                    artFilter.style.display = 'none';
                    musicFilter.style.display = 'flex';
                    if (artStylePreset) artStylePreset.style.display = 'none';
                    if (musicStylePreset) musicStylePreset.style.display = 'block';
                }
                
                // 重置筛选按钮状态
                document.querySelectorAll('.resources-type-filter').forEach(filter => {
                    filter.querySelectorAll('.type-filter-btn').forEach((btn, idx) => {
                        btn.classList.toggle('active', idx === 0);
                    });
                });
                
                renderResourcesByType();
            });
        });

        // 美术资源类型筛选按钮事件
        const artFilterBtns = document.querySelectorAll('#artFilter .type-filter-btn');
        artFilterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                artFilterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentFilter.type = this.dataset.type;
                renderArtGrid();
                updateResourceCount();
            });
        });

        // 音乐资源类型筛选按钮事件
        const musicFilterBtns = document.querySelectorAll('#musicFilter .type-filter-btn');
        musicFilterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                musicFilterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentFilter.type = this.dataset.type;
                renderMusicList();
                updateResourceCount();
            });
        });

        // 美术资源卡片点击事件（事件委托）
        const artGrid = document.getElementById('artGrid');
        if (artGrid) {
            artGrid.addEventListener('click', function(e) {
                const actionBtn = e.target.closest('.resource-action-btn');
                if (actionBtn) {
                    e.stopPropagation();
                    const action = actionBtn.dataset.action;
                    const id = parseInt(actionBtn.dataset.id);
                    handleResourceAction(action, id);
                    return;
                }

                const card = e.target.closest('.resource-card');
                if (!card) return;

                const id = parseInt(card.dataset.id);
                openResourceDetail(id);
            });
        }

        // 音乐资源列表点击事件（事件委托）
        const musicList = document.getElementById('musicList');
        if (musicList) {
            musicList.addEventListener('click', function(e) {
                const actionBtn = e.target.closest('.music-action-btn');
                if (actionBtn) {
                    e.stopPropagation();
                    const action = actionBtn.dataset.action;
                    const id = parseInt(actionBtn.dataset.id);
                    handleResourceAction(action, id);
                    return;
                }

                const item = e.target.closest('.music-item');
                if (!item) return;

                const id = parseInt(item.dataset.id);
                openResourceDetail(id);
            });
        }

        // 批量操作按钮
        const batchButtons = document.querySelectorAll('.batch-btn');
        batchButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const action = this.dataset.action;
                handleBatchAction(action);
            });
        });

        // 上传按钮
        const uploadBtn = document.getElementById('resourceUploadBtn');
        if (uploadBtn) {
            uploadBtn.addEventListener('click', function() {
                const input = document.createElement('input');
                input.type = 'file';
                input.multiple = true;
                input.accept = 'image/*,audio/*';
                input.onchange = function(e) {
                    const files = Array.from(e.target.files);
                    files.forEach(file => {
                        const newResource = {
                            id: Date.now() + Math.random(),
                            name: file.name,
                            type: file.type.startsWith('image/') ? 'art' : 'music',
                            tag: file.type.startsWith('image/') ? 'ui' : 'bgm',
                            page: 'unassigned',
                            size: formatFileSize(file.size),
                            format: file.name.split('.').pop().toUpperCase(),
                            source: 'local',
                            status: 'unused',
                            usage: []
                        };
                        resourcesData.push(newResource);
                    });
                    renderResourcesByType();
                    showToast(`已上传 ${files.length} 个资源`);
                };
                input.click();
            });
        }

        // 模态框关闭事件
        const modalOverlay = document.getElementById('modalOverlay');
        const modalClose = document.getElementById('modalClose');
        
        if (modalOverlay) {
            modalOverlay.addEventListener('click', closeResourceDetail);
        }
        if (modalClose) {
            modalClose.addEventListener('click', closeResourceDetail);
        }

        // 模态框操作按钮
        const modalReplaceLocal = document.getElementById('modalReplaceLocal');
        const modalReplaceAI = document.getElementById('modalReplaceAI');
        const modalExport = document.getElementById('modalExport');

        if (modalReplaceLocal) {
            modalReplaceLocal.addEventListener('click', function() {
                showToast('请选择本地文件进行替换');
            });
        }

        if (modalReplaceAI) {
            modalReplaceAI.addEventListener('click', function() {
                showToast('AI替换功能已启动');
            });
        }

        if (modalExport) {
            modalExport.addEventListener('click', function() {
                showToast('资源导出中...');
            });
        }

        // 搜索功能
        const searchInput = document.getElementById('resourceSearch');
        if (searchInput) {
            searchInput.addEventListener('input', function() {
                const keyword = this.value.toLowerCase();
                const grid = document.getElementById('resourcesGrid');
                const cards = grid.querySelectorAll('.resource-card');
                
                cards.forEach(card => {
                    const id = parseInt(card.dataset.id);
                    const resource = resourcesData.find(r => r.id === id);
                    const match = resource && resource.name.toLowerCase().includes(keyword);
                    card.style.display = match ? 'block' : 'none';
                });
            });
        }

        // 上传弹窗事件绑定
        const uploadModalClose = document.getElementById('uploadModalClose');
        const uploadModalCancel = document.getElementById('uploadModalCancel');
        const uploadModalConfirm = document.getElementById('uploadModalConfirm');
        const uploadModalOverlay = document.getElementById('uploadModalOverlay');
        
        if (uploadModalClose) {
            uploadModalClose.addEventListener('click', closeUploadModal);
        }
        if (uploadModalCancel) {
            uploadModalCancel.addEventListener('click', closeUploadModal);
        }
        if (uploadModalConfirm) {
            uploadModalConfirm.addEventListener('click', confirmUpload);
        }
        if (uploadModalOverlay) {
            uploadModalOverlay.addEventListener('click', closeUploadModal);
        }
    }

    // 当前正在处理的资源（用于上传弹窗）
    let currentUploadResource = null;

    // 处理资源操作按钮
    function handleResourceAction(action, id) {
        const resource = resourcesData.find(r => r.id === id);
        if (!resource) return;

        switch(action) {
            case 'local':
                // 本地替换 - 打开上传弹窗
                currentUploadResource = resource;
                openUploadModal(resource);
                break;
            case 'ai':
                // AI替换 - 向对话框发送消息
                sendAIMessage(resource);
                break;
            case 'finetune':
                // 微调
                showToast(`打开 ${resource.name} 微调面板`);
                break;
            case 'export':
                // 导出
                showToast(`正在导出 ${resource.name}...`);
                setTimeout(() => {
                    showToast(`${resource.name} 导出成功`);
                }, 1000);
                break;
        }
    }

    // 打开上传弹窗
    function openUploadModal(resource) {
        const modal = document.getElementById('resourceUploadModal');
        const title = document.getElementById('uploadModalTitle');
        const dropzone = document.getElementById('uploadDropzone');
        const fileInput = document.getElementById('uploadFileInput');
        const previewContainer = document.getElementById('uploadPreviewContainer');
        
        if (!modal) return;
        
        // 设置标题
        if (title) {
            title.textContent = `替换资源 - ${resource.name}`;
        }
        
        // 重置状态
        if (dropzone) dropzone.style.display = 'flex';
        if (previewContainer) previewContainer.style.display = 'none';
        
        // 显示弹窗
        modal.style.display = 'flex';
        
        // 绑定点击上传区域事件
        if (dropzone) {
            dropzone.onclick = () => fileInput?.click();
        }
        
        // 绑定文件选择事件
        if (fileInput) {
            fileInput.onchange = (e) => handleFileSelect(e, resource);
        }
    }

    // 关闭上传弹窗
    function closeUploadModal() {
        const modal = document.getElementById('resourceUploadModal');
        if (modal) {
            modal.style.display = 'none';
        }
        currentUploadResource = null;
    }

    // 处理文件选择
    function handleFileSelect(e, resource) {
        const file = e.target.files[0];
        if (!file) return;
        
        const dropzone = document.getElementById('uploadDropzone');
        const previewContainer = document.getElementById('uploadPreviewContainer');
        const previewImg = document.getElementById('uploadPreviewImg');
        const fileName = document.getElementById('uploadFileName');
        const fileSize = document.getElementById('uploadFileSize');
        
        // 显示预览
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                if (previewImg) previewImg.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
        
        // 更新文件信息
        if (fileName) fileName.textContent = file.name;
        if (fileSize) fileSize.textContent = formatFileSize(file.size);
        
        // 切换显示
        if (dropzone) dropzone.style.display = 'none';
        if (previewContainer) previewContainer.style.display = 'flex';
        
        // 保存文件引用
        currentUploadResource.tempFile = file;
    }

    // 确认上传
    function confirmUpload() {
        if (!currentUploadResource || !currentUploadResource.tempFile) {
            showToast('请先选择文件');
            return;
        }
        
        const file = currentUploadResource.tempFile;
        currentUploadResource.name = file.name;
        currentUploadResource.size = formatFileSize(file.size);
        currentUploadResource.format = file.name.split('.').pop().toUpperCase();
        currentUploadResource.source = 'local';
        delete currentUploadResource.tempFile;
        
        renderResourcesGrid();
        closeUploadModal();
        showToast(`已替换为本地文件: ${file.name}`);
    }

    // 发送AI消息到对话框
    function sendAIMessage(resource) {
        let message = '';
        
        if (resource.type === 'music') {
            // 音乐资源：使用音乐风格消息格式
            message = `帮我按音乐风格和参考图，重新生成 #${resource.name}#`;
        } else {
            // 美术资源：使用美术风格消息格式
            const styleTextarea = document.querySelector('#artStylePreset textarea');
            const styleDesc = styleTextarea ? styleTextarea.value.trim() : '';
            
            message = `帮我按照美术风格`;
            if (styleDesc) {
                message += `「${styleDesc}」`;
            }
            message += `和参考图，重新生成 #${resource.name}#`;
        }
        
        // 填充到输入框并聚焦
        if (globalMessageInput) {
            globalMessageInput.value = message;
            globalMessageInput.focus();
            globalMessageInput.style.height = 'auto';
            globalMessageInput.style.height = Math.min(globalMessageInput.scrollHeight, 120) + 'px';
            
            showToast('已生成AI替换消息，请查看对话框');
        }
    }

    // 切换资源选择状态
    function toggleResourceSelection(id) {
        if (selectedResources.has(id)) {
            selectedResources.delete(id);
        } else {
            selectedResources.add(id);
        }
        renderResourcesGrid();
    }

    // 处理批量操作
    function handleBatchAction(action) {
        const count = selectedResources.size;
        
        switch(action) {
            case 'tag':
                showToast(`已为 ${count} 个资源添加标签`);
                break;
            case 'export':
                showToast(`正在导出 ${count} 个资源...`);
                break;
            case 'delete':
                if (confirm(`确定要删除选中的 ${count} 个资源吗？`)) {
                    selectedResources.forEach(id => {
                        const index = resourcesData.findIndex(r => r.id === id);
                        if (index > -1) resourcesData.splice(index, 1);
                    });
                    selectedResources.clear();
                    renderResourcesGrid();
                    showToast(`已删除 ${count} 个资源`);
                }
                break;
        }
    }

    // 打开资源详情
    let currentResourceId = null;

    function openResourceDetail(id) {
        const resource = resourcesData.find(r => r.id === id);
        if (!resource) return;

        currentResourceId = id;

        // 填充模态框数据
        document.getElementById('modalResourceName').textContent = resource.name;
        document.getElementById('modalResourceType').textContent = resource.type === 'art' ? '美术资源' : '音乐资源';
        document.getElementById('modalResourceTag').textContent = getTagLabel(resource.tag);
        document.getElementById('modalResourcePage').textContent = getPageLabel(resource.page);
        document.getElementById('modalResourceSize').textContent = resource.size;
        document.getElementById('modalResourceFormat').textContent = resource.format;
        document.getElementById('modalResourceSource').textContent = resource.source === 'ai' ? 'AI生成' : '本地上传';

        // 使用位置
        const usageList = document.getElementById('modalUsageList');
        if (resource.usage && resource.usage.length > 0) {
            usageList.innerHTML = resource.usage.map(u => `<span class="usage-tag">${u}</span>`).join('');
        } else {
            usageList.innerHTML = '<span style="color: #6B6D71; font-size: 12px;">暂无使用位置</span>';
        }

        // 预览区域
        const preview = document.getElementById('modalPreview');
        if (resource.type === 'music') {
            preview.innerHTML = `
                <div class="audio-waveform" style="height: 80px;">
                    <div class="wave-bar" style="width: 6px;"></div>
                    <div class="wave-bar" style="width: 6px;"></div>
                    <div class="wave-bar" style="width: 6px;"></div>
                    <div class="wave-bar" style="width: 6px;"></div>
                    <div class="wave-bar" style="width: 6px;"></div>
                    <div class="wave-bar" style="width: 6px;"></div>
                    <div class="wave-bar" style="width: 6px;"></div>
                    <div class="wave-bar" style="width: 6px;"></div>
                </div>
            `;
        } else {
            preview.innerHTML = `<span class="preview-icon">${getResourceIcon(resource.tag)}</span>`;
        }

        // 显示模态框
        document.getElementById('resourceDetailModal').style.display = 'flex';
    }

    // 关闭资源详情
    function closeResourceDetail() {
        document.getElementById('resourceDetailModal').style.display = 'none';
        currentResourceId = null;
    }

    // 获取页面标签
    function getPageLabel(page) {
        const labels = {
            all: '全部页面', home: '首页', game: '游戏页', 
            shop: '商店页', settings: '设置页', unassigned: '未分配'
        };
        return labels[page] || page;
    }

    // 格式化文件大小
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + sizes[i];
    }

    // 初始化资源管理
    initResourcesManager();

    // ==================== 人格选择功能 ====================
    
    // 人格数据
    const personaData = {
        planning: [
            { id: 'miyamoto', name: '宫本茂', title: '玩法直觉派', desc: '任天堂招牌制作人，擅长从生活中提炼游戏乐趣', works: '《超级马里奥》《塞尔达传说》', color: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)', icon: 'M12 2L2 7l10 5 10-5-10-5z' },
            { id: 'miyazaki', name: '宫崎英高', title: '硬核挑战派', desc: 'FromSoftware创始人，以高难度和碎片化叙事著称', works: '《黑暗之魂》《艾尔登法环》', color: 'linear-gradient(135deg, #2c3e50 0%, #1a252f 100%)', icon: 'M12 2L2 7l10 5 10-5-10-5z' },
            { id: 'kojima', name: '小岛秀夫', title: '叙事沉浸派', desc: '电影化游戏先驱，追求极致的叙事体验', works: '《合金装备》《死亡搁浅》', color: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)', icon: 'M12 2L2 7l10 5 10-5-10-5z' },
            { id: 'chen', name: '陈星汉', title: '情感体验派', desc: 'thatgamecompany创始人，专注情感共鸣的游戏设计', works: '《风之旅人》《光·遇》', color: 'linear-gradient(135deg, #f39c12 0%, #d68910 100%)', icon: 'M12 2L2 7l10 5 10-5-10-5z' },
            { id: 'wright', name: '威尔·莱特', title: '系统模拟派', desc: '模拟游戏之父，擅长构建复杂系统', works: '《模拟人生》《模拟城市》', color: 'linear-gradient(135deg, #27ae60 0%, #1e8449 100%)', icon: 'M12 2L2 7l10 5 10-5-10-5z' },
            { id: 'meier', name: '席德·梅尔', title: '策略深度派', desc: '文明系列创始人，策略游戏大师', works: '《文明》系列《海盗！》', color: 'linear-gradient(135deg, #9b59b6 0%, #7d3c98 100%)', icon: 'M12 2L2 7l10 5 10-5-10-5z' },
            { id: 'carmack', name: '约翰·卡马克', title: '技术革新派', desc: 'id Software创始人，3D游戏技术先驱', works: '《毁灭战士》《雷神之锤》', color: 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)', icon: 'M12 2L2 7l10 5 10-5-10-5z' },
            { id: 'sakaguchi', name: '坂口博信', title: '剧情史诗派', desc: '最终幻想之父，JRPG传奇制作人', works: '《最终幻想》系列《蓝龙》', color: 'linear-gradient(135deg, #e67e22 0%, #d35400 100%)', icon: 'M12 2L2 7l10 5 10-5-10-5z' },
            { id: 'aonuma', name: '青沼英二', title: '探索解谜派', desc: '塞尔达传说系列现任制作人', works: '《塞尔达传说：荒野之息》', color: 'linear-gradient(135deg, #16a085 0%, #0e6655 100%)', icon: 'M12 2L2 7l10 5 10-5-10-5z' },
            { id: 'kamiya', name: '神谷英树', title: '动作华丽派', desc: '白金工作室创始人，动作游戏大师', works: '《鬼泣》《猎天使魔女》', color: 'linear-gradient(135deg, #c0392b 0%, #922b21 100%)', icon: 'M12 2L2 7l10 5 10-5-10-5z' }
        ],
        art: [
            { id: 'shinkai', name: '新海诚', title: '光影唯美派', desc: '日本动画导演，以细腻的光影和唯美的画面著称', works: '《你的名字》《天气之子》', color: 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
            { id: 'burton', name: '蒂姆·伯顿', title: '哥特暗黑派', desc: '好莱坞鬼才导演，独特的哥特式视觉风格', works: '《剪刀手爱德华》《僵尸新娘》', color: 'linear-gradient(135deg, #2d3436 0%, #000000 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
            { id: 'kon', name: '今敏', title: '现实迷幻派', desc: '日本动画大师，现实与梦境交织的视觉风格', works: '《红辣椒》《千年女优》', color: 'linear-gradient(135deg, #e84393 0%, #d63031 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
            { id: 'oshi', name: '押井守', title: '冷峻科幻派', desc: '日本动画导演，冷峻写实的科幻美学', works: '《攻壳机动队》《天使之卵》', color: 'linear-gradient(135deg, #636e72 0%, #2d3436 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
            { id: 'amano', name: '天野喜孝', title: '幻想飘逸派', desc: '日本插画大师，飘逸梦幻的幻想风格', works: '《最终幻想》系列插画', color: 'linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
            { id: 'yonezu', name: '米津玄师', title: '视觉音乐派', desc: '日本音乐人，MV视觉风格独特前卫', works: '《Lemon》《打上花火》MV', color: 'linear-gradient(135deg, #fd79a8 0%, #e84393 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
            { id: 'kusama', name: '草间弥生', title: '波点艺术派', desc: '日本艺术家，标志性的波点和无限镜屋', works: '《无限镜屋》《南瓜》', color: 'linear-gradient(135deg, #e17055 0%, #d63031 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
            { id: 'moebius', name: '莫比斯', title: '科幻线条派', desc: '法国漫画大师，线条流畅的科幻美学', works: '《印卡石》《阿扎克》', color: 'linear-gradient(135deg, #00b894 0%, #00cec9 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
            { id: 'murakami', name: '村上隆', title: '超扁平派', desc: '日本艺术家，超扁平艺术风格创始人', works: '《太阳花》《骷髅头》', color: 'linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
            { id: 'hadid', name: '扎哈·哈迪德', title: '流线建筑派', desc: '建筑大师，流线型未来主义建筑美学', works: '《广州大剧院》《望京SOHO》', color: 'linear-gradient(135deg, #b2bec3 0%, #636e72 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' }
        ],
        audio: [
            { id: 'zimmer', name: '汉斯·季默', title: '史诗交响派', desc: '好莱坞配乐大师，宏大的交响电子融合风格', works: '《星际穿越》《盗梦空间》', color: 'linear-gradient(135deg, #2c3e50 0%, #1a252f 100%)', icon: 'M9 18V5l12-2v13' },
            { id: 'sakamoto', name: '坂本龙一', title: '氛围极简派', desc: '日本音乐大师，极简主义电子音乐', works: '《末代皇帝》《战场上的快乐圣诞》', color: 'linear-gradient(135deg, #ecf0f1 0%, #bdc3c7 100%)', icon: 'M9 18V5l12-2v13' },
            { id: 'hisaishi', name: '久石让', title: '治愈旋律派', desc: '日本作曲家，温暖治愈的旋律大师', works: '《千与千寻》《天空之城》', color: 'linear-gradient(135deg, #81ecec 0%, #00cec9 100%)', icon: 'M9 18V5l12-2v13' },
            { id: 'sawano', name: '泽野弘之', title: '燃情史诗派', desc: '日本作曲家，燃爆的史诗配乐风格', works: '《进击的巨人》《罪恶王冠》', color: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)', icon: 'M9 18V5l12-2v13' },
            { id: 'kanno', name: '菅野洋子', title: '爵士融合派', desc: '日本作曲家，融合爵士与多种音乐风格', works: '《星际牛仔》《攻壳机动队》', color: 'linear-gradient(135deg, #f39c12 0%, #d68910 100%)', icon: 'M9 18V5l12-2v13' },
            { id: 'vangelis', name: '范吉利斯', title: '电子氛围派', desc: '希腊电子音乐大师，科幻氛围音乐先驱', works: '《银翼杀手》《烈火战车》', color: 'linear-gradient(135deg, #9b59b6 0%, #7d3c98 100%)', icon: 'M9 18V5l12-2v13' },
            { id: 'williams', name: '约翰·威廉姆斯', title: '经典交响派', desc: '好莱坞传奇配乐大师，经典交响风格', works: '《星球大战》《哈利波特》', color: 'linear-gradient(135deg, #f1c40f 0%, #d4ac0d 100%)', icon: 'M9 18V5l12-2v13' },
            { id: 'shore', name: '霍华德·肖', title: '中古史诗派', desc: '加拿大作曲家，中古史诗风格大师', works: '《指环王》《霍比特人》', color: 'linear-gradient(135deg, #27ae60 0%, #1e8449 100%)', icon: 'M9 18V5l12-2v13' },
            { id: 'uematsu', name: '植松伸夫', title: '游戏旋律派', desc: '日本游戏音乐大师，FF系列御用作曲家', works: '《最终幻想》系列', color: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)', icon: 'M9 18V5l12-2v13' },
            { id: 'shimomura', name: '下村阳子', title: '多元融合派', desc: '日本女性作曲家，风格多元融合', works: '《王国之心》《街头霸王2》', color: 'linear-gradient(135deg, #e84393 0%, #d63031 100%)', icon: 'M9 18V5l12-2v13' }
        ],
        dev: [
            { id: 'torvalds', name: '林纳斯·托瓦兹', title: '简洁高效派', desc: 'Linux之父，追求代码的优雅与性能', works: 'Linux内核、Git版本控制', color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
            { id: 'gates', name: '比尔·盖茨', title: '商业工程派', desc: '微软创始人，将商业思维与工程技术完美结合', works: 'Windows操作系统、.NET框架', color: 'linear-gradient(135deg, #00b894 0%, #00cec9 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
            { id: 'gosling', name: '詹姆斯·高斯林', title: '稳健架构派', desc: 'Java之父，注重代码的健壮性和跨平台能力', works: 'Java语言、Java虚拟机', color: 'linear-gradient(135deg, #e17055 0%, #d63031 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
            { id: 'rossum', name: '吉多·范罗苏姆', title: '简洁优雅派', desc: 'Python之父，追求代码的可读性和简洁性', works: 'Python语言、Python标准库', color: 'linear-gradient(135deg, #f1c40f 0%, #f39c12 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
            { id: 'stroustrup', name: '比雅尼·斯特劳斯特鲁普', title: '系统抽象派', desc: 'C++之父，在系统级性能和高级抽象间取得平衡', works: 'C++语言、C++标准库', color: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
            { id: 'matsumoto', name: '松本行弘', title: '以人为本派', desc: 'Ruby之父，追求程序员的快乐和开发效率', works: 'Ruby语言、Ruby on Rails', color: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
            { id: 'hejlsberg', name: '安德斯·海尔斯伯格', title: '类型安全派', desc: 'C#和TypeScript之父，注重类型安全和开发工具', works: 'C#、TypeScript、Delphi', color: 'linear-gradient(135deg, #9b59b6 0%, #8e44ad 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
            { id: 'ritchie', name: '丹尼斯·里奇', title: '底层系统派', desc: 'C语言之父，现代编程语言的奠基人', works: 'C语言、Unix操作系统', color: 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
            { id: 'brendan', name: '布兰登·艾克', title: '快速原型派', desc: 'JavaScript之父，注重快速开发和动态特性', works: 'JavaScript语言、Mozilla浏览器', color: 'linear-gradient(135deg, #f39c12 0%, #e67e22 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' },
            { id: 'kay', name: '艾伦·凯', title: '面向对象派', desc: 'Smalltalk之父，面向对象编程的先驱', works: 'Smalltalk语言、图形用户界面', color: 'linear-gradient(135deg, #1abc9c 0%, #16a085 100%)', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' }
        ]
    };

    // 当前选中的人格
    let currentPersonaType = null;
    let currentPersonaCard = null;

    // 初始化人格选择功能
    function initPersonaSelector() {
        // 员工卡片的更换按钮
        const employeeReplaceBtn = document.querySelector('.employee-replace-btn');
        if (employeeReplaceBtn) {
            employeeReplaceBtn.addEventListener('click', function() {
                currentPersonaType = 'planning';
                currentPersonaCard = this.closest('.employee-card');
                openPersonaModal();
            });
        }
        
        // 设置页的人格卡片更换按钮
        const replaceBtns = document.querySelectorAll('.persona-replace-btn');
        replaceBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const card = this.closest('.persona-card');
                
                // 优先从data属性获取人格类型
                const personaType = this.dataset.personaType;
                if (personaType) {
                    currentPersonaType = personaType;
                } else {
                    // 兼容旧逻辑：从section标题判断
                    const section = card.closest('.settings-section');
                    const title = section.querySelector('.section-title').textContent;
                    
                    if (title.includes('策划')) {
                        currentPersonaType = 'planning';
                    } else if (title.includes('美术')) {
                        currentPersonaType = 'art';
                    } else if (title.includes('音频')) {
                        currentPersonaType = 'audio';
                    }
                }
                
                currentPersonaCard = card;
                openPersonaModal();
            });
        });

        // 弹窗关闭事件
        const modal = document.getElementById('personaModal');
        const overlay = document.getElementById('personaModalOverlay');
        const closeBtn = document.getElementById('personaModalClose');

        if (overlay) {
            overlay.addEventListener('click', closePersonaModal);
        }
        if (closeBtn) {
            closeBtn.addEventListener('click', closePersonaModal);
        }
    }

    // 打开人格选择弹窗
    function openPersonaModal() {
        const modal = document.getElementById('personaModal');
        const grid = document.getElementById('personaGrid');
        
        if (!modal || !grid || !currentPersonaType) return;

        // 渲染人格列表
        const personas = personaData[currentPersonaType];
        grid.innerHTML = personas.map(persona => `
            <div class="persona-select-card" data-id="${persona.id}">
                <div class="persona-select-avatar" style="background: ${persona.color}">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5">
                        <path d="${persona.icon}"/>
                    </svg>
                </div>
                <div class="persona-select-info">
                    <h5 class="persona-select-name">${persona.name}</h5>
                    <span class="persona-select-title">${persona.title}</span>
                    <p class="persona-select-desc">${persona.desc}</p>
                    <div class="persona-select-works">
                        <span class="works-label">代表作：</span>
                        <span class="works-value">${persona.works}</span>
                    </div>
                </div>
            </div>
        `).join('');

        // 添加点击事件
        const cards = grid.querySelectorAll('.persona-select-card');
        cards.forEach(card => {
            card.addEventListener('click', function() {
                const personaId = this.dataset.id;
                selectPersona(personaId);
            });
        });

        // 显示弹窗
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    // 关闭人格选择弹窗
    function closePersonaModal() {
        const modal = document.getElementById('personaModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
        currentPersonaType = null;
        currentPersonaCard = null;
    }

    // 选择人格
    function selectPersona(personaId) {
        if (!currentPersonaType || !currentPersonaCard) return;

        const persona = personaData[currentPersonaType].find(p => p.id === personaId);
        if (!persona) return;

        // 判断是员工卡片还是设置页的人格卡片
        if (currentPersonaCard.classList.contains('employee-card')) {
            // 更新员工卡片
            const avatarImg = currentPersonaCard.querySelector('.employee-avatar img');
            const nameEl = currentPersonaCard.querySelector('.employee-name');
            
            if (avatarImg) {
                // 使用dicebear API生成新头像
                avatarImg.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${persona.id}&backgroundColor=b6e3f4`;
            }
            if (nameEl) {
                nameEl.textContent = persona.name;
            }
        } else {
            // 更新设置页的人格卡片
            const avatar = currentPersonaCard.querySelector('.avatar-placeholder');
            const name = currentPersonaCard.querySelector('.persona-name');
            const desc = currentPersonaCard.querySelector('.persona-desc');

            if (avatar) {
                avatar.style.background = persona.color;
            }
            if (name) {
                name.textContent = persona.name;
            }
            if (desc) {
                desc.textContent = persona.title + '，' + persona.desc.split('，')[1];
            }
        }

        // 添加选择动画
        currentPersonaCard.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            currentPersonaCard.style.animation = '';
        }, 500);

        closePersonaModal();
    }

    // 初始化人格选择
    initPersonaSelector();
    
    // 绑定设定页跳转按钮事件
    const gotoBtns = document.querySelectorAll('.goto-btn');
    gotoBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.dataset.goto;
            
            // 切换到目标标签页
            panelTabs.forEach(t => {
                t.classList.remove('active');
                if (t.dataset.tab === targetTab) {
                    t.classList.add('active');
                }
            });
            
            tabContents.forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(targetTab).classList.add('active');
        });
    });
    
    // 绑定记忆库管理弹窗事件
    if (manageMemoryBtn) {
        manageMemoryBtn.addEventListener('click', openMemoryModal);
    }
    
    if (memoryModalOverlay) {
        memoryModalOverlay.addEventListener('click', closeMemoryModal);
    }
    
    if (memoryModalClose) {
        memoryModalClose.addEventListener('click', closeMemoryModal);
    }
    
    if (memoryAddBtn) {
        memoryAddBtn.addEventListener('click', addMemoryItemFromModal);
    }
    
    // 绑定美术参考库弹窗事件
    if (manageArtRefBtn) {
        manageArtRefBtn.addEventListener('click', openArtRefModal);
    }
    
    if (artRefModalOverlay) {
        artRefModalOverlay.addEventListener('click', closeArtRefModal);
    }
    
    if (artRefModalClose) {
        artRefModalClose.addEventListener('click', closeArtRefModal);
    }
    
    // 绑定音效参考库弹窗事件
    if (manageAudioRefBtn) {
        manageAudioRefBtn.addEventListener('click', openAudioRefModal);
    }
    
    if (audioRefModalOverlay) {
        audioRefModalOverlay.addEventListener('click', closeAudioRefModal);
    }
    
    if (audioRefModalClose) {
        audioRefModalClose.addEventListener('click', closeAudioRefModal);
    }
    
    // 绑定版本管理库弹窗事件
    if (manageVersionBtn) {
        manageVersionBtn.addEventListener('click', openVersionModal);
    }
    
    if (versionModalOverlay) {
        versionModalOverlay.addEventListener('click', closeVersionModal);
    }
    
    if (versionModalClose) {
        versionModalClose.addEventListener('click', closeVersionModal);
    }
    
    // 绑定事件
    if (backToListBtn) {
        backToListBtn.addEventListener('click', backToList);
    }
    
    if (saveConfigBtn) {
        saveConfigBtn.addEventListener('click', saveConfig);
    }
    
    if (addRowBtn) {
        addRowBtn.addEventListener('click', addRow);
    }
    
    if (aiFillDetailBtn) {
        aiFillDetailBtn.addEventListener('click', handleAIFillDetail);
    }
    
    // 初始化渲染
    updateMemoryCount();
    updateArtRefCount();
    updateAudioRefCount();
    updateVersionCount();
    renderConfigGrid();
    
    // 添加滑入动画样式
    const toastStyle = document.createElement('style');
    toastStyle.textContent = `
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.02); }
        }
    `;
    document.head.appendChild(toastStyle);

    // ==================== 页面编辑器功能 ====================
    
    // 页面数据
    const pageContents = {
        home: `
            <div class="demo-home">
                <div class="demo-header">游戏首页</div>
                <div class="demo-btn">开始游戏</div>
                <div class="demo-btn">设置</div>
            </div>
        `,
        game: `
            <div class="demo-game">
                <div class="demo-header">游戏界面</div>
                <div class="game-board">🎮</div>
                <div class="demo-btn">暂停</div>
            </div>
        `,
        shop: `
            <div class="demo-home">
                <div class="demo-header">商店</div>
                <div class="demo-shop">
                    <div class="shop-item">
                        <div class="shop-icon">💎</div>
                        <span>钻石 ×100</span>
                    </div>
                    <div class="shop-item">
                        <div class="shop-icon">⚡</div>
                        <span>体力 ×50</span>
                    </div>
                    <div class="shop-item">
                        <div class="shop-icon">🎁</div>
                        <span>礼包</span>
                    </div>
                </div>
            </div>
        `,
        settings: `
            <div class="demo-home">
                <div class="demo-header">设置</div>
                <div class="demo-settings">
                    <div class="setting-item">
                        <span>音效</span>
                        <span>开</span>
                    </div>
                    <div class="setting-item">
                        <span>音乐</span>
                        <span>开</span>
                    </div>
                    <div class="setting-item">
                        <span>通知</span>
                        <span>关</span>
                    </div>
                </div>
            </div>
        `,
        login: `
            <div class="demo-login">
                <div class="login-logo">🎮</div>
                <div class="login-input">用户名</div>
                <div class="login-input">密码</div>
                <div class="demo-btn">登录</div>
            </div>
        `,
        loading: `
            <div class="demo-loading">
                <div class="loading-spinner"></div>
                <div class="loading-text">加载中...</div>
            </div>
        `
    };

    // 初始化页面编辑器
    function initPageEditor() {
        // 分辨率下拉
        const resolutionDropdown = document.getElementById('resolutionDropdown');
        const resolutionBtn = resolutionDropdown?.querySelector('.toolbar-dropdown-btn');
        const resolutionMenu = document.getElementById('resolutionMenu');
        
        if (resolutionDropdown && resolutionBtn && resolutionMenu) {
            resolutionBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                closeAllDropdowns();
                resolutionDropdown.classList.toggle('show');
            });

            resolutionMenu.querySelectorAll('.dropdown-item').forEach(item => {
                item.addEventListener('click', function() {
                    const w = this.dataset.w;
                    const h = this.dataset.h;
                    resolutionBtn.querySelector('.resolution-text').textContent = `${w} × ${h}`;
                    resolutionDropdown.classList.remove('show');
                    updatePhoneSize(w, h);
                    showToast(`分辨率已切换: ${w}×${h}`);
                });
            });
        }

        // 导出下拉
        const exportDropdown = document.getElementById('exportDropdown');
        const exportBtn = document.getElementById('exportBtn');
        const exportMenu = document.getElementById('exportMenu');
        
        if (exportDropdown && exportBtn && exportMenu) {
            exportBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                closeAllDropdowns();
                exportDropdown.classList.toggle('show');
            });

            exportMenu.querySelectorAll('.dropdown-item').forEach(item => {
                item.addEventListener('click', function() {
                    exportDropdown.classList.remove('show');
                    showToast(`正在${this.textContent}...`);
                });
            });
        }

        // 运行按钮
        const runBtn = document.getElementById('runBtn');
        if (runBtn) {
            runBtn.addEventListener('click', function() {
                showToast('正在运行预览...');
            });
        }

        // 新建页面按钮
        const newPageBtn = document.getElementById('newPageBtn');
        if (newPageBtn) {
            newPageBtn.addEventListener('click', function() {
                showToast('新建页面功能');
            });
        }

        // 资源面板Tab切换
        const panelTabBtns = document.querySelectorAll('.panel-tab-btn');
        const devPanelContents = document.querySelectorAll('.dev-panel-content');
        
        panelTabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const tabId = this.dataset.panelTab;
                
                // 移除所有激活状态
                panelTabBtns.forEach(b => b.classList.remove('active'));
                devPanelContents.forEach(c => c.classList.remove('active'));
                
                // 激活当前Tab
                this.classList.add('active');
                document.getElementById('panel-' + tabId).classList.add('active');
            });
        });

        // 页面列表点击
        const pageCards = document.querySelectorAll('.page-card');
        pageCards.forEach(card => {
            card.addEventListener('click', function(e) {
                // 如果点击的是AI按钮，不切换页面
                if (e.target.closest('.card-action')) {
                    e.stopPropagation();
                    showToast('AI替换模板');
                    return;
                }
                
                const page = this.dataset.page;
                
                // 移除所有激活状态
                pageCards.forEach(p => p.classList.remove('active'));
                
                // 激活当前页面
                this.classList.add('active');
                
                // 更新预览内容
                updatePreview(page);
            });
        });
        
        // 开发面板 - 美术资源卡片按钮事件
        const devArtGrid = document.getElementById('artItems');
        if (devArtGrid) {
            devArtGrid.addEventListener('click', function(e) {
                const actionBtn = e.target.closest('.resource-action-btn');
                if (actionBtn) {
                    e.stopPropagation();
                    const card = actionBtn.closest('.resource-card');
                    const resourceName = card?.querySelector('.resource-name')?.textContent || '未知资源';
                    const resourceTag = card?.querySelector('.resource-tag')?.textContent || '';
                    
                    // 创建模拟资源对象
                    const mockResource = {
                        id: Date.now(),
                        name: resourceName,
                        type: 'art',
                        tag: resourceTag,
                        format: resourceName.split('.').pop()?.toUpperCase() || 'PNG',
                        size: card?.querySelector('.resource-specs')?.textContent?.split('·')[1]?.trim() || '0KB',
                        source: 'local'
                    };
                    
                    if (actionBtn.classList.contains('btn-ai')) {
                        // AI替换 - 发送消息到对话框
                        sendAIMessage(mockResource);
                    } else if (actionBtn.classList.contains('btn-local')) {
                        // 本地替换 - 打开上传弹窗
                        currentUploadResource = mockResource;
                        openUploadModal(mockResource);
                    } else if (actionBtn.classList.contains('btn-finetune')) {
                        showToast(`打开 ${resourceName} 微调面板`);
                    } else if (actionBtn.classList.contains('btn-export')) {
                        showToast(`正在导出 ${resourceName}...`);
                    }
                    return;
                }
                
                // 切换选中状态
                const card = e.target.closest('.resource-card');
                if (card) {
                    devArtGrid.querySelectorAll('.resource-card').forEach(c => c.classList.remove('selected'));
                    card.classList.add('selected');
                }
            });
        }
        
        // 开发面板 - 音乐资源项按钮事件
        const devMusicList = document.getElementById('musicItems');
        if (devMusicList) {
            devMusicList.addEventListener('click', function(e) {
                const actionBtn = e.target.closest('.music-action-btn');
                if (actionBtn) {
                    e.stopPropagation();
                    const item = actionBtn.closest('.music-item-vertical');
                    const resourceName = item?.querySelector('.music-name-vertical')?.textContent || '未知资源';
                    const resourceTag = item?.querySelector('.music-tag')?.textContent || '';
                    
                    // 创建模拟资源对象
                    const mockResource = {
                        id: Date.now(),
                        name: resourceName,
                        type: 'music',
                        tag: resourceTag,
                        format: resourceName.split('.').pop()?.toUpperCase() || 'MP3',
                        size: item?.querySelector('.music-meta-vertical span')?.textContent?.split('·')[1]?.trim() || '0KB',
                        source: 'local'
                    };
                    
                    if (actionBtn.title === 'AI替换') {
                        // AI替换 - 发送消息到对话框
                        sendAIMessage(mockResource);
                    } else if (actionBtn.title === '本地替换') {
                        // 本地替换 - 打开上传弹窗
                        currentUploadResource = mockResource;
                        openUploadModal(mockResource);
                    }
                    return;
                }
                
                // 切换选中状态
                const item = e.target.closest('.music-item-vertical');
                if (item) {
                    devMusicList.querySelectorAll('.music-item-vertical').forEach(i => i.classList.remove('selected'));
                    item.classList.add('selected');
                }
            });
        }

        // 文件夹展开/折叠
        const folderHeaders = document.querySelectorAll('.folder-header');
        folderHeaders.forEach(header => {
            header.addEventListener('click', function() {
                const folder = this.parentElement;
                folder.classList.toggle('collapsed');
            });
        });

        // 点击外部关闭下拉
        document.addEventListener('click', function() {
            closeAllDropdowns();
        });
    }

    // 关闭所有下拉菜单
    function closeAllDropdowns() {
        document.querySelectorAll('.toolbar-dropdown').forEach(d => {
            d.classList.remove('show');
        });
    }

    // 更新预览内容
    function updatePreview(page) {
        const screenContent = document.getElementById('screenContent');
        if (screenContent && pageContents[page]) {
            screenContent.innerHTML = pageContents[page];
        }
    }

    // 更新手机尺寸
    function updatePhoneSize(w, h) {
        const phoneFrame = document.getElementById('phoneFrame');
        if (phoneFrame) {
            // 根据分辨率调整显示比例，保持在大预览区内的合适大小
            const maxWidth = 400;
            const maxHeight = 750;
            const ratio = Math.min(maxWidth / w, maxHeight / h, 1);
            
            phoneFrame.style.width = `${w * ratio * 0.75}px`;
            phoneFrame.style.height = `${h * ratio * 0.75}px`;
        }
    }

    // 显示提示
    function showToast(message) {
        const existingToast = document.querySelector('.page-editor-toast');
        if (existingToast) {
            existingToast.remove();
        }

        const toast = document.createElement('div');
        toast.className = 'page-editor-toast';
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 80px;
            left: 50%;
            transform: translateX(-50%);
            background: #2D2F33;
            color: #C9C9C9;
            padding: 10px 20px;
            border-radius: 6px;
            font-size: 13px;
            z-index: 3000;
            animation: fadeInUp 0.3s ease;
            border: 1px solid #3A3C40;
        `;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }

    // ==================== 策划聊天页AI功能按钮 ====================

    // 初始化风格设定区域展开/收起功能
    initStyleSectionToggle();

    // 初始化页面编辑器
    initPageEditor();

    // 初始化玩法弹窗
    initGameplayModal();
});

// 风格设定区域展开/收起功能
function initStyleSectionToggle() {
    const toggleBtns = document.querySelectorAll('[data-section-toggle]');
    
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const sectionId = this.dataset.sectionToggle;
            const section = document.getElementById(sectionId);
            
            if (section) {
                const isExpanded = section.dataset.expanded !== 'false';
                const collapsedInfo = section.querySelector('.collapsed-persona-info');
                
                if (isExpanded) {
                    // 收起
                    section.dataset.expanded = 'false';
                    section.classList.add('collapsed');
                    if (collapsedInfo) {
                        collapsedInfo.style.display = 'flex';
                    }
                } else {
                    // 展开
                    section.dataset.expanded = 'true';
                    section.classList.remove('collapsed');
                    if (collapsedInfo) {
                        collapsedInfo.style.display = 'none';
                    }
                }
            }
        });
    });
}

// 玩法假数据
const gameplayData = [
    {
        id: 1,
        name: "签到打卡玩法",
        description: "通过每日签到奖励提升用户留存和日活，支持连续签到加成，有效提高用户粘性",
        status: "hot",
        indicators: [
            { name: "留存率", value: "+15%" },
            { name: "日活", value: "+10%" }
        ],
        scenes: ["新手引导", "日常活跃"],
        templates: [
            { id: 101, name: "经典版", icon: "📅" },
            { id: 102, name: "极简版", icon: "✓" },
            { id: 103, name: "游戏化版", icon: "🎮" },
            { id: 104, name: "日历版", icon: "📆" }
        ],
        filterType: "retention",
        isAdded: false
    },
    {
        id: 2,
        name: "限时折扣活动",
        description: "倒计时折扣活动，制造紧迫感促进用户付费转化，适用于节日促销和新品上线",
        status: "new",
        indicators: [
            { name: "付费率", value: "+25%" },
            { name: "ARPU", value: "+18%" }
        ],
        scenes: ["付费转化", "活动运营"],
        templates: [
            { id: 201, name: "倒计时版", icon: "⏰" },
            { id: 202, name: "进度条版", icon: "📊" },
            { id: 203, name: "弹窗版", icon: "💬" }
        ],
        filterType: "payment",
        isAdded: false
    },
    {
        id: 3,
        name: "邀请好友奖励",
        description: "老用户邀请新用户获得奖励，实现病毒式传播增长，降低获客成本",
        status: "hot",
        indicators: [
            { name: "新增用户", value: "+30%" },
            { name: "获客成本", value: "-20%" }
        ],
        scenes: ["用户增长", "社交裂变"],
        templates: [
            { id: 301, name: "链接分享版", icon: "🔗" },
            { id: 302, name: "海报分享版", icon: "🖼️" },
            { id: 303, name: "二维码版", icon: "📱" }
        ],
        filterType: "active",
        isAdded: false
    },
    {
        id: 4,
        name: "任务成就系统",
        description: "设置每日/每周任务，用户完成后获得奖励，提升用户活跃度和使用时长",
        status: "",
        indicators: [
            { name: "使用时长", value: "+22%" },
            { name: "周留存", value: "+12%" }
        ],
        scenes: ["新手引导", "日常活跃"],
        templates: [
            { id: 401, name: "列表版", icon: "📋" },
            { id: 402, name: "卡片版", icon: "🃏" },
            { id: 403, name: "进度版", icon: "📈" },
            { id: 404, name: "徽章版", icon: "🏅" },
            { id: 405, name: "3D版", icon: "🎲" }
        ],
        filterType: "active",
        isAdded: false
    },
    {
        id: 5,
        name: "VIP会员体系",
        description: "多层级会员权益体系，差异化服务促进高价值用户付费，提升LTV",
        status: "new",
        indicators: [
            { name: "付费率", value: "+20%" },
            { name: "LTV", value: "+35%" }
        ],
        scenes: ["付费转化", "用户分层"],
        templates: [
            { id: 501, name: "等级版", icon: "👑" },
            { id: 502, name: "卡片版", icon: "💳" },
            { id: 503, name: "对比版", icon: "⚖️" }
        ],
        filterType: "payment",
        isAdded: false
    },
    {
        id: 6,
        name: "抽奖转盘玩法",
        description: "大转盘抽奖活动，游戏化体验提升用户参与度，适合作为日常活跃手段",
        status: "hot",
        indicators: [
            { name: "日活", value: "+18%" },
            { name: "停留时长", value: "+15%" }
        ],
        scenes: ["日常活跃", "活动运营"],
        templates: [
            { id: 601, name: "经典转盘", icon: "🎯" },
            { id: 602, name: "九宫格", icon: "🔲" },
            { id: 603, name: "翻牌子", icon: "🎴" },
            { id: 604, name: "摇一摇", icon: "📳" }
        ],
        filterType: "active",
        isAdded: false
    }
];

// 当前选中的玩法和模板
let currentGameplaySelections = {};

// 初始化玩法弹窗
function initGameplayModal() {
    const newPageBtn = document.getElementById('newPageBtn');
    const gameplayModal = document.getElementById('gameplayModal');
    const gameplayModalClose = document.getElementById('gameplayModalClose');
    const gameplayModalOverlay = document.getElementById('gameplayModalOverlay');
    const gameplaySearchInput = document.getElementById('gameplaySearchInput');
    const filterTags = document.querySelectorAll('.filter-tag');

    // 打开弹窗
    if (newPageBtn) {
        newPageBtn.addEventListener('click', function() {
            openGameplayModal();
        });
    }

    // 关闭弹窗
    if (gameplayModalClose) {
        gameplayModalClose.addEventListener('click', closeGameplayModal);
    }

    if (gameplayModalOverlay) {
        gameplayModalOverlay.addEventListener('click', closeGameplayModal);
    }

    // 搜索功能
    if (gameplaySearchInput) {
        gameplaySearchInput.addEventListener('input', function() {
            const keyword = this.value.toLowerCase();
            renderGameplayList(keyword, getCurrentFilter());
        });
    }

    // 筛选标签
    filterTags.forEach(tag => {
        tag.addEventListener('click', function() {
            filterTags.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            const filter = this.dataset.filter;
            renderGameplayList(gameplaySearchInput ? gameplaySearchInput.value.toLowerCase() : '', filter);
        });
    });
}

// 获取当前筛选条件
function getCurrentFilter() {
    const activeTag = document.querySelector('.filter-tag.active');
    return activeTag ? activeTag.dataset.filter : 'all';
}

// 打开玩法弹窗
function openGameplayModal() {
    const gameplayModal = document.getElementById('gameplayModal');
    if (gameplayModal) {
        gameplayModal.style.display = 'flex';
        gameplayModal.classList.add('show');
        renderGameplayList('', 'all');
    }
}

// 关闭玩法弹窗
function closeGameplayModal() {
    const gameplayModal = document.getElementById('gameplayModal');
    if (gameplayModal) {
        gameplayModal.classList.remove('show');
        setTimeout(() => {
            gameplayModal.style.display = 'none';
        }, 200);
    }
}

// 渲染玩法列表
function renderGameplayList(keyword, filter) {
    const gameplayList = document.getElementById('gameplayList');
    if (!gameplayList) return;

    // 过滤数据
    let filteredData = gameplayData.filter(item => {
        const matchKeyword = !keyword || 
            item.name.toLowerCase().includes(keyword) || 
            item.description.toLowerCase().includes(keyword);
        const matchFilter = filter === 'all' || item.filterType === filter;
        return matchKeyword && matchFilter;
    });

    // 生成HTML
    gameplayList.innerHTML = filteredData.map(gameplay => {
        const statusTag = gameplay.status === 'hot' ? 
            '<span class="gameplay-status-tag hot">🔥热门</span>' : 
            gameplay.status === 'new' ? 
            '<span class="gameplay-status-tag new">🆕新上线</span>' : '';

        const indicatorsHtml = gameplay.indicators.map(ind => 
            `<span class="gameplay-indicator">${ind.name} ${ind.value}</span>`
        ).join('');

        const scenesHtml = gameplay.scenes.map(scene => 
            `<span class="gameplay-scene">${scene}</span>`
        ).join('');

        const selectedTemplateId = currentGameplaySelections[gameplay.id];
        const templatesHtml = gameplay.templates.map((template, index) => {
            const isSelected = selectedTemplateId ? 
                selectedTemplateId === template.id : 
                index === 0;
            return `
                <div class="template-item ${isSelected ? 'selected' : ''}" 
                     data-gameplay-id="${gameplay.id}" 
                     data-template-id="${template.id}"
                     onclick="selectTemplate(${gameplay.id}, ${template.id})">
                    <div class="template-thumb">
                        <div class="template-placeholder">${template.icon}</div>
                    </div>
                    <div class="template-name">${template.name}</div>
                </div>
            `;
        }).join('');

        const actionHtml = gameplay.isAdded ? 
            `<div class="gameplay-added-label">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"/>
                </svg>
                已添加
            </div>` :
            `<button class="gameplay-add-btn" onclick="addGameplay(${gameplay.id})">添加</button>`;

        return `
            <div class="gameplay-card ${gameplay.isAdded ? 'added' : ''}" data-gameplay-id="${gameplay.id}">
                <div class="gameplay-card-header">
                    ${statusTag}
                    <span class="gameplay-name">${gameplay.name}</span>
                </div>
                <div class="gameplay-desc">${gameplay.description}</div>
                <div class="gameplay-indicators">${indicatorsHtml}</div>
                <div class="gameplay-scenes">${scenesHtml}</div>
                <div class="gameplay-templates">
                    <div class="gameplay-templates-label">选择模板</div>
                    <div class="templates-scroll">${templatesHtml}</div>
                </div>
                <div class="gameplay-actions">${actionHtml}</div>
            </div>
        `;
    }).join('');

    // 如果没有数据
    if (filteredData.length === 0) {
        gameplayList.innerHTML = `
            <div style="text-align: center; padding: 60px 20px; color: #6B6D71;">
                <div style="font-size: 48px; margin-bottom: 16px;">🔍</div>
                <div style="font-size: 14px; margin-bottom: 8px;">未找到相关玩法</div>
                <div style="font-size: 12px;">换个关键词试试</div>
            </div>
        `;
    }
}

// 选择模板
function selectTemplate(gameplayId, templateId) {
    currentGameplaySelections[gameplayId] = templateId;
    
    // 更新UI
    const card = document.querySelector(`.gameplay-card[data-gameplay-id="${gameplayId}"]`);
    if (card) {
        const templateItems = card.querySelectorAll('.template-item');
        templateItems.forEach(item => {
            item.classList.remove('selected');
            if (parseInt(item.dataset.templateId) === templateId) {
                item.classList.add('selected');
            }
        });
    }
}

// 添加玩法
function addGameplay(gameplayId) {
    const gameplay = gameplayData.find(g => g.id === gameplayId);
    if (!gameplay) return;

    const selectedTemplateId = currentGameplaySelections[gameplayId] || gameplay.templates[0].id;
    const selectedTemplate = gameplay.templates.find(t => t.id === selectedTemplateId);

    // 标记为已添加
    gameplay.isAdded = true;

    // 显示成功提示
    showToast(`${gameplay.name} 添加成功`);

    // 重新渲染列表
    renderGameplayList(
        document.getElementById('gameplaySearchInput')?.value.toLowerCase() || '',
        getCurrentFilter()
    );
}
