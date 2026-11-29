# 财务自由之路

`freedom.yunfeng.co` 的独立静态站点。部署目录是 `dist/`，不需要构建步骤或外部运行时依赖。

## 页面结构

- `dist/index.html`：投资学习框架、研究路径、三则历史案例、研究清单与原始资料链接。
- `dist/styles.css`：响应式样式；不依赖外部字体或图片服务。
- `dist/script.js`：移动端导航、浏览器本地研究清单、复制复盘模板。
- `dist/favicon.svg`、`dist/robots.txt`、`dist/sitemap.xml`：站点图标与搜索引擎元数据。

研究清单仅写入访客自己的浏览器 `localStorage`，不会上传。案例保留原始来源链接，Linda Raschke 的图表被标注为教学示例，并非一笔经证实的实际交易。
“优秀交易员”导航及案例区入口直接链接到外部的 [Trader-Archives](https://suoha888.github.io/Trader-Archives/) 总站；该站收录熬鹰等交易员档案。

## 本地查看

在本目录执行 `python3 -m http.server 8000 --directory dist`，然后打开 `http://localhost:8000/`。

## 部署

Cloudflare Pages 可将项目根目录设为 `freedom-yunfeng`，输出目录设为 `dist`；构建命令留空。自定义域名为 `freedom.yunfeng.co`。
