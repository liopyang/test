# 服务器部署网站：从 0 到可访问

一支面向 B 站初学者的 Remotion 教学视频项目。视频以 Docker Compose + Nginx + Let's Encrypt 为主线，讲解将一个已构建的网站发布到 Linux 服务器的通用路径。

## 产物

渲染完成后，交付物位于 `deliverables/`：MP4、封面、缩略图、GIF 预览和策划文档。

## 本地使用

```powershell
npm run studio
npm run render
```

视频不包含任何真实 IP、域名、密码或私钥。示例中的 `example.com` 是占位域名。

## 主题范围

这不是某个云厂商的单一操作手册，而是一份可迁移的部署心智模型：准备服务器、上传构建产物、反向代理、HTTPS、验证与维护。生产环境请遵循所在平台和组织的安全基线。
