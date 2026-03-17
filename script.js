// GenesisAI 登录页面交互逻辑

document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const loginForm = document.getElementById('loginForm');
    const loginBtn = document.getElementById('loginBtn');
    const btnText = loginBtn.querySelector('.btn-text');
    const loadingSpinner = loginBtn.querySelector('.loading-spinner');
    const forgotPasswordLink = document.getElementById('forgotPassword');
    const forgotPasswordModal = document.getElementById('forgotPasswordModal');
    const closeModalBtn = document.getElementById('closeModal');
    const sendResetBtn = document.getElementById('sendReset');
    const signupLink = document.getElementById('signupLink');

    // 登录表单提交
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // 简单验证
        if (!validateEmail(email)) {
            showError('email', '请输入有效的邮箱地址');
            return;
        }
        
        if (password.length < 6) {
            showError('password', '密码至少需要6个字符');
            return;
        }
        
        // 显示加载状态
        showLoading();
        
        // 模拟登录请求
        simulateLogin(email, password);
    });

    // 忘记密码功能
    forgotPasswordLink.addEventListener('click', function(e) {
        e.preventDefault();
        showForgotPasswordModal();
    });

    // 关闭模态框
    closeModalBtn.addEventListener('click', function() {
        hideForgotPasswordModal();
    });

    // 点击模态框背景关闭
    forgotPasswordModal.addEventListener('click', function(e) {
        if (e.target === forgotPasswordModal) {
            hideForgotPasswordModal();
        }
    });

    // 发送重置链接
    sendResetBtn.addEventListener('click', function() {
        const resetEmail = document.getElementById('resetEmail').value;
        
        if (!validateEmail(resetEmail)) {
            alert('请输入有效的邮箱地址');
            return;
        }
        
        // 模拟发送重置链接
        simulateResetEmail(resetEmail);
    });

    // 注册链接（占位功能）
    signupLink.addEventListener('click', function(e) {
        e.preventDefault();
        alert('注册功能正在开发中...');
    });

    // 邮箱验证函数
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // 显示错误状态
    function showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        field.classList.add('error');
        
        // 移除之前的错误提示
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // 添加错误提示
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.style.color = '#E74C3C';
        errorElement.style.fontSize = '12px';
        errorElement.style.marginTop = '4px';
        errorElement.textContent = message;
        
        field.parentNode.appendChild(errorElement);
        
        // 3秒后移除错误状态
        setTimeout(() => {
            field.classList.remove('error');
            if (errorElement.parentNode) {
                errorElement.remove();
            }
        }, 3000);
    }

    // 显示加载状态
    function showLoading() {
        loginBtn.classList.add('loading');
        btnText.style.opacity = '0';
        loadingSpinner.style.display = 'block';
        loginBtn.disabled = true;
    }

    // 隐藏加载状态
    function hideLoading() {
        loginBtn.classList.remove('loading');
        btnText.style.opacity = '1';
        loadingSpinner.style.display = 'none';
        loginBtn.disabled = false;
    }

    // 显示忘记密码模态框
    function showForgotPasswordModal() {
        forgotPasswordModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // 添加动画效果
        setTimeout(() => {
            forgotPasswordModal.style.opacity = '1';
            forgotPasswordModal.querySelector('.modal-content').style.transform = 'scale(1)';
        }, 10);
    }

    // 隐藏忘记密码模态框
    function hideForgotPasswordModal() {
        forgotPasswordModal.style.opacity = '0';
        forgotPasswordModal.querySelector('.modal-content').style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            forgotPasswordModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 300);
    }

    // 模拟登录请求
    function simulateLogin(email, password) {
        // 模拟网络延迟
        setTimeout(() => {
            // 这里应该是真实的API调用
            // 为了演示，我们假设登录成功
            if (email && password) {
                // 登录成功，跳转到项目页面
                loginSuccess();
            } else {
                // 登录失败
                loginFailed('登录失败，请检查邮箱和密码');
            }
        }, 2000);
    }

    // 登录成功处理
    function loginSuccess() {
        hideLoading();
        
        // 显示成功消息
        showSuccessMessage('登录成功！正在跳转...');
        
        // 跳转到主界面
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    }

    // 登录失败处理
    function loginFailed(message) {
        hideLoading();
        alert(message);
    }

    // 显示成功消息
    function showSuccessMessage(message) {
        const successElement = document.createElement('div');
        successElement.className = 'success-message';
        successElement.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #27AE60;
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 1001;
            animation: slideIn 0.3s ease;
        `;
        successElement.textContent = message;
        
        document.body.appendChild(successElement);
        
        // 3秒后移除
        setTimeout(() => {
            successElement.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (successElement.parentNode) {
                    successElement.remove();
                }
            }, 300);
        }, 3000);
    }

    // 模拟发送重置邮件
    function simulateResetEmail(email) {
        // 显示发送中状态
        sendResetBtn.textContent = '发送中...';
        sendResetBtn.disabled = true;
        
        setTimeout(() => {
            // 模拟发送成功
            sendResetBtn.textContent = '发送重置链接';
            sendResetBtn.disabled = false;
            
            hideForgotPasswordModal();
            showSuccessMessage('重置链接已发送到您的邮箱');
        }, 1500);
    }

    // 显示项目页面（临时演示）
    function showProjectPage() {
        // 创建项目页面内容
        const projectPage = document.createElement('div');
        projectPage.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: #222427;
            color: white;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            z-index: 1000;
        `;
        
        projectPage.innerHTML = `
            <div style="text-align: center; max-width: 500px; padding: 40px;">
                <h1 style="color: #8974C6; margin-bottom: 20px;">欢迎来到 GenesisAI</h1>
                <p style="color: #8B8D91; margin-bottom: 30px;">您已成功登录！这是项目交互页面。</p>
                <div style="background: #1A1B1D; padding: 30px; border-radius: 12px; border: 1px solid #2D2F33;">
                    <h3 style="margin-bottom: 20px;">项目列表</h3>
                    <p style="color: #8B8D91; margin-bottom: 20px;">暂无项目，请创建新项目开始使用。</p>
                    <button id="createProjectBtn" style="
                        background: linear-gradient(135deg, #8974C6, #A396D4);
                        border: none;
                        border-radius: 8px;
                        padding: 12px 24px;
                        color: white;
                        font-weight: 600;
                        cursor: pointer;
                        margin-bottom: 20px;
                    ">创建新项目</button>
                    <br>
                    <button id="logoutBtn" style="
                        background: #3A3C40;
                        border: none;
                        border-radius: 8px;
                        padding: 10px 20px;
                        color: white;
                        cursor: pointer;
                    ">退出登录</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(projectPage);
        
        // 添加创建项目按钮事件
        document.getElementById('createProjectBtn').addEventListener('click', function() {
            alert('创建项目功能正在开发中...');
        });
        
        // 添加退出登录按钮事件
        document.getElementById('logoutBtn').addEventListener('click', function() {
            projectPage.remove();
        });
    }

    // 添加CSS动画
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .modal {
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .modal-content {
            transform: scale(0.9);
            transition: transform 0.3s ease;
        }
    `;
    document.head.appendChild(style);
});