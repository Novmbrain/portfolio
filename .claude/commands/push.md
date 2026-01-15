---
allowed-tools: Bash(git push:*), Bash(git status:*), Bash(git log:*), Bash(git branch:*)
description: 快速推送 - 将已提交的代码推送到 GitHub 并触发 Vercel 部署
---

# 快速推送到 GitHub

将本地提交推送到远程仓库，触发 Vercel 自动部署。

## 检查待推送的提交

```bash
git log --oneline @{u}..HEAD 2>/dev/null || git log --oneline -3
```

## 执行推送

```bash
git push origin $(git branch --show-current)
```

## 完成提示

推送成功后提供：
- GitHub 仓库链接
- Vercel Dashboard 链接
- 预计部署完成时间（约 30-60 秒）
