---
allowed-tools: Bash(git status:*), Bash(git add:*), Bash(git diff:*), Bash(git commit:*), Bash(git push:*), Bash(git log:*), Bash(git branch:*), Bash(vercel:*)
description: 完整部署流程 - 提交代码、推送 GitHub、触发 Vercel 部署
argument-hint: [commit message (可选)]
---

# 完整部署工作流

执行完整的部署流程：代码提交 → 推送 GitHub → Vercel 自动部署

## 步骤 1: 检查当前状态

检查工作区状态和变更：

```bash
git status
git diff --stat
```

## 步骤 2: 暂存变更

如果有未暂存的文件，将相关文件添加到暂存区：

```bash
git add <files>
```

## 步骤 3: 创建提交

根据变更内容生成语义化的提交信息。

**提交信息格式：**
- `feat:` 新功能
- `fix:` 修复 bug
- `docs:` 文档更新
- `style:` 代码格式调整
- `refactor:` 代码重构
- `perf:` 性能优化
- `chore:` 构建/工具变更

如果用户提供了参数 `$ARGUMENTS`，则使用该参数作为提交信息。

```bash
git commit -m "提交信息"
```

## 步骤 4: 推送到 GitHub

推送到远程仓库，这将自动触发 Vercel 部署：

```bash
git push origin $(git branch --show-current)
```

## 步骤 5: 确认部署

推送成功后：
- **main 分支** → 自动部署到生产环境
- **其他分支** → 创建预览部署

提供以下信息：
- GitHub 仓库链接
- Vercel 部署状态页面
- 生产环境 URL（如果是 main 分支）

## 注意事项

- 如果没有任何变更，提示用户并跳过
- 如果推送失败，检查是否需要先 pull
- 部署通常需要 30-60 秒完成
