# AIRP 小手机 · 第一阶段

将本目录内的 index.html、css、js 上传至 GitHub 仓库根目录。Settings → Pages → Deploy from a branch → main / (root) → Save。等待发布后打开 Pages 提供的 HTTPS 地址。

设置中可调整壁纸、磨砂、字体、锁屏、API 配置、图标及主题备份。下拉顶部状态栏打开控制中心；点击底部横条回桌面。长按桌面图标进入编辑。数据保存在当前浏览器，清除网站数据会丢失；分享链接不会分享数据。API 密钥仅保留在本次页面会话中。

本阶段是系统外壳。微信、角色、世界书、音乐等为明确标记的预留入口，尚无聊天功能。API 配置支持 OpenAI 兼容的 /models 和 /chat/completions，服务需允许浏览器跨域访问。无账号注册或云同步；应用注册指代码中的 reg() 模块注册。真正的用户账号需要后端认证和数据库。

更新时保留相同 Pages 地址和存储键 airp.settings、IndexedDB airp-assets。字体和壁纸备份请另行保留原文件。主题导出不含字体文件。
