# 资料调研：怎么在服务器上部署网站

调研日期：2026-06-24  
视频范围：Linux 服务器上部署一个已构建的静态或前端网站；用 Docker Compose 承载 Nginx，并用域名和 HTTPS 对外提供服务。

## 核心概念

- **服务器**：一台具备公网可达 IP 的 Linux 主机，负责运行服务和保存站点文件。
- **域名与 DNS**：用户访问域名时，DNS 将域名解析到服务器 IP；证书签发前，域名必须能正确解析并从公网访问。
- **容器与 Compose**：Docker 将应用和其运行环境打包；Compose 用单个 YAML 文件描述、启动与维护相关服务。
- **Nginx**：可直接提供静态文件，也可把请求转发到运行在本机的后端服务。
- **TLS/HTTPS**：通过证书加密浏览器与服务器之间的传输。Let's Encrypt 提供自动化证书签发服务，但域名控制权验证是必要前提。

## 行业现状与可复用路径

常见的生产部署路径是：代码在本地或 CI 构建 → 上传或拉取构建产物 → Web 服务器提供文件或反向代理 → DNS 指向服务器 → 申请并续期 HTTPS 证书 → 用日志、健康检查和监控维护。容器化的价值在于让启动方式和依赖更可复现；它并不替代密钥管理、备份、权限控制或升级。

## 关键事实（不使用未经核验的市场数据）

- Nginx 官方入门指南说明：配置由指令和块构成；配置变更后可通过信号重载，而不会中断已处理的连接。
- Docker 官方文档将 Compose 描述为用单一 YAML 配置定义并运行多容器应用的工具。
- Let's Encrypt 的入门文档说明：证书申请需要证明对域名的控制权，并建议使用 ACME 客户端自动化管理。
- OWASP Docker 安全速查表强调：避免在镜像或环境变量中硬编码秘密、最小化权限，并保持镜像更新。

## 案例

本视频的演示案例：一页已经打包好的企业官网。服务器仅暴露 80/443 端口；Nginx 容器将 `dist/` 映射为只读静态目录。实际使用时，将 `dist/` 替换为你的构建输出；动态站点则把 Nginx 的 `proxy_pass` 指向应用服务。

## 可视化素材建议

- 浏览器 → DNS → 服务器 → Nginx → 网站文件的流动图。
- 终端命令以“示意代码卡片”呈现，不展示真实凭据。
- 发布检查清单：解析、端口、HTTPS、访问验证、日志与备份。

## 引用来源

1. [Nginx Beginner's Guide](https://nginx.org/en/docs/beginners_guide.html)（官方文档，访问核验：HTTP 200）
2. [Docker Docs: What is Docker?](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-docker/)（官方文档）
3. [Docker Docs: Compose](https://docs.docker.com/guides/docker-compose/)（官方文档）
4. [Let's Encrypt: Getting Started](https://letsencrypt.org/getting-started/)（官方文档，访问核验：HTTP 200）
5. [OWASP Docker Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html)（安全实践）

## 调研限制与处理

本次自动检索接口触发访问验证，改用官方直链进行核验。视频因此不使用任何需要第三方市场统计支撑的数字结论；所有操作性结论均回链至官方文档或 OWASP。
