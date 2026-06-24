export type SceneData = {title: string; eyebrow: string; narration: string; caption: string; visuals: string[]; step: number; duration: number};
export const scenes: SceneData[] = [
  {title: '部署网站，不是上传文件那么简单', eyebrow: '0 → 可访问', narration: '本地打开没问题，部署到服务器却一片空白？别慌。用九十秒，走完一条可验证的网站上线链路。', caption: '从本地到公网，只差这六步', visuals: ['本地：可以打开', '线上：却打不开', '六步：找到断点'], step: 0, duration: 240},
  {title: '先看清整条链路', eyebrow: '问题定位', narration: '浏览器先通过域名找到服务器，再由 Nginx 把网站内容交给用户。任何一环断了，外网就打不开。', caption: '浏览器 → DNS → 服务器 → Nginx → 网站', visuals: ['浏览器发起访问', 'DNS 查找服务器', '服务器接收请求', 'Nginx 返回网站'], step: 1, duration: 390},
  {title: '第一步：准备服务器', eyebrow: 'SERVER', narration: '准备一台 Linux 云服务器，创建非 root 管理用户，并只开放业务需要的端口。静态网站通常是八十和四百四十三。', caption: '最小权限 · 仅开放 80 / 443', visuals: ['ssh deploy@example.com', '创建普通管理用户', '只开放 80 / 443'], step: 2, duration: 420},
  {title: '第二步：把构建产物交给 Nginx', eyebrow: 'CONTAINER', narration: '在本地执行构建，得到 dist 目录。用 Compose 启动 Nginx，并把 dist 以只读方式挂载进去。这样，部署方式可以重复执行。', caption: 'build → dist → Docker Compose → Nginx', visuals: ['执行 build 得到 dist', 'Compose 启动 Nginx', 'dist 只读挂载'], step: 3, duration: 480},
  {title: '第三步：域名解析与 HTTPS', eyebrow: 'DNS + TLS', narration: '把域名的 A 记录指向服务器公网 IP。解析生效且八十端口可访问后，再通过 ACME 客户端申请证书，并配置自动续期。', caption: '先解析，再签证书；不要把密钥写进代码', visuals: ['A 记录 → 服务器 IP', '80 端口可以访问', '申请并自动续期证书'], step: 4, duration: 480},
  {title: '最后：验证，然后维护', eyebrow: 'CHECKLIST', narration: '用无痕窗口访问域名，确认 HTTPS、小屏幕和错误页面。然后查看日志、做好备份、及时更新镜像。部署完成，不等于维护结束。', caption: '解析 ✓ 端口 ✓ HTTPS ✓ 日志 ✓ 备份 ✓', visuals: ['无痕窗口访问域名', '查看日志与错误页', '备份、更新、监控'], step: 6, duration: 690},
];
