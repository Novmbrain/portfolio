---
allowed-tools: Bash(git status:*), Bash(git diff:*), Bash(git log:*), Bash(vercel list:*), Bash(vercel inspect:*)
description: 查看项目状态 - Git 变更和 Vercel 部署状态
---

# 项目状态检查

快速查看当前项目的 Git 和部署状态。

## Git 状态

```bash
git status --short
git log --oneline -5
```

## Vercel 部署状态

```bash
vercel list --limit 3
```

输出摘要：
- 未提交的变更数量
- 最近的提交记录
- 最新的部署状态和 URL
