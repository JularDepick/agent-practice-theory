# How to update outdated version (how to get newest version)

## GitHub-Release方案

首选方案。按以下步骤理解并执行:

```md
curl https://raw.githubusercontent.com/JularDepick/agent-practice-theory/main/release-latest.json
查看命令输出的JSON字段 tag_name created_at
若: {tag_name} 领先于 {本文档文件父目录 ./README.md 头部 version 字段值}
执行:
  选定或创建一个空目录作为 {更新暂存目录}
  下载文件 https://github.com/JularDepick/agent-practice-theory/releases/download/{tag_name}/agent-practice-theory-{tag_name}@develop.zip 到 {更新暂存目录} 且 保持文件名称不变
  解压 下载的zip文件 到 {更新暂存目录} 下
  在 {更新暂存目录} 下 找到 how2update.md 并 记其父目录为 {develop模板目录}
  查看 {develop模板目录} {./README.md 头部 version 字段值} 并确保其与 {tag_name} 一致
  覆盖复制 {develop模板目录} 下的文件 AGENTS.md how2update.md how2use.md README.md 到 {本文档文件父目录}
  阅读 {develop模板目录} 下的文件 how2use.md 并按其指导执行
  清理 {更新暂存目录}
```

## JS-Delivr代理方案

次选方案。按以下步骤理解并执行:

```md
curl https://cdn.jsdelivr.net/gh/JularDepick/agent-practice-theory@main/release-latest.json
查看命令输出的JSON字段 tag_name created_at
若: {tag_name} 领先于 {本文档文件父目录 ./README.md 头部 version 字段值}
执行:
  选定或创建一个空目录作为 {更新暂存目录}
  curl https://cdn.jsdelivr.net/gh/JularDepick/agent-practice-theory@latest/agent-practice-theory/develop/tree.json
  按命令输出的JSON列表所表达的目录结构 在 {更新暂存目录} 下 做好准备
  按命令输出的JSON列表 从 https://cdn.jsdelivr.net/gh/JularDepick/agent-practice-theory@latest/agent-practice-theory/develop/{命令输出的JSON列表列表单个项} 逐个下载所有文件到 {更新暂存目录}
  在 {更新暂存目录} 下 找到 how2update.md 并 记其父目录为 {develop模板目录}
  查看 {develop模板目录} {./README.md 头部 version 字段值} 并确保其与 {tag_name} 一致
  覆盖复制 {develop模板目录} 下的文件 AGENTS.md how2update.md how2use.md README.md 到 {本文档文件父目录}
  阅读 {develop模板目录} 下的文件 how2use.md 并按其指导执行
  清理 {更新暂存目录}
```
