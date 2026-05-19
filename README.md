# 408 Study Site

这是一个按学习进度逐步扩展的 408 考研学习网站。

当前已建设内容：

- 数据结构第 7 章：查找
- 折半查找、BST、AVL、B 树、散列表交互动画
- 重点公式、常考题型、例题解析、章节验收清单

## 本地打开

直接打开：

```text
output/index.html
```

或启动静态服务器：

```bash
python -m http.server 5178 --bind 127.0.0.1
```

然后访问：

```text
http://127.0.0.1:5178/output/
```

## GitHub Pages

本仓库使用 GitHub Actions 部署 `output/` 目录。推送到 `main` 后，会自动发布为 GitHub Pages 网站。

## 资料说明

原始 PDF 教材资料放在本地 `408/` 和 `数学1/` 目录中。由于这些 PDF 体积较大且属于第三方教材资料，公开仓库不上传原始 PDF，只上传基于学习过程整理的网页、脚本和生成结果。

