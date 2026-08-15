# Skill Manager Spec

## Why
解决 Windows 文件管理器无法全局预览 skill 目录结构的问题：无法快速定位目标 skill、无法预览 skill 包内部完整内容、无法可视化批量操作（同步、删除、移动）。

## What Changes
- 创建 React + Vite + Tailwind + shadcn/ui 前端项目
- 创建 Fastify + Node.js 后端项目
- 实现技能树展示（左侧目录）
- 实现技能预览面板（右侧内容）
- 实现同步状态检测与 zip 生成
- 实现 INDEX.md 解析与更新
- 实现搜索与筛选功能
- 实现批量操作（同步、删除）

## Impact
- 新项目目录：`skill-manager/`
- 管理目标目录：`skill-main/` 和 `input-zip/`
- 无现有代码受影响（全新项目）

## ADDED Requirements

### Requirement: 项目初始化
系统 SHALL 创建前后端项目基础结构，包含必要的配置文件和依赖。

#### Scenario: 前端项目初始化
- **WHEN** 执行前端初始化
- **THEN** 生成 Vite + React + TypeScript 项目，配置 Tailwind CSS 和 shadcn/ui

#### Scenario: 后端项目初始化
- **WHEN** 执行后端初始化
- **THEN** 生成 Fastify + TypeScript 项目，配置必要依赖（fs-extra、archiver、marked）

### Requirement: 技能列表展示
系统 SHALL 扫描 skill-main 目录并以树形结构展示所有技能。

#### Scenario: 目录扫描
- **WHEN** 启动应用或刷新
- **THEN** 后端扫描 skill-main 目录，返回分类和技能列表

#### Scenario: 树形渲染
- **WHEN** 前端接收技能列表
- **THEN** 左侧面板以树形结构展示分类（可折叠）和技能节点

### Requirement: 技能预览
系统 SHALL 在右侧面板展示选中技能的完整内容。

#### Scenario: SKILL.md 预览
- **WHEN** 用户点击技能节点
- **THEN** 右侧面板显示 SKILL.md 内容（Markdown 渲染）

#### Scenario: 文件列表
- **WHEN** 用户点击技能节点
- **THEN** 右侧面板显示技能目录下所有文件（scripts、references 等）

#### Scenario: 文件切换
- **WHEN** 用户点击文件列表中的文件
- **THEN** 预览区域切换显示该文件内容（代码高亮或文本）

### Requirement: 同步状态检测
系统 SHALL 检测每个技能的同步状态并可视化显示。

#### Scenario: 状态计算
- **WHEN** 扫描技能目录
- **THEN** 对比 skill-main 和 input-zip 的时间戳，计算状态（synced/pending/missing）

#### Scenario: 状态显示
- **WHEN** 渲染技能树
- **THEN** 每个技能节点旁显示状态指示器（绿色=已同步，黄色=待同步，橙色=缺失）

### Requirement: Zip 同步
系统 SHALL 支持单个和批量同步技能到 zip 文件。

#### Scenario: 单技能同步
- **WHEN** 用户点击"同步"按钮
- **THEN** 后端生成 zip 文件到 input-zip 对应目录

#### Scenario: 批量同步
- **WHEN** 用户选中多个技能并点击"同步选中"
- **THEN** 后端批量生成所有选中技能的 zip 文件

#### Scenario: 同步全部缺失
- **WHEN** 用户点击"同步全部"
- **THEN** 后端同步所有状态为 missing 的技能

### Requirement: INDEX.md 管理
系统 SHALL 解析 INDEX.md 并支持更新操作。

#### Scenario: INDEX 解析
- **WHEN** 启动应用
- **THEN** 后端解析 INDEX.md 表格，提取技能名称、链接、描述

#### Scenario: INDEX 更新
- **WHEN** 用户删除或移动技能
- **THEN** 后端自动更新 INDEX.md 对应记录

### Requirement: 搜索与筛选
系统 SHALL 支持按名称/描述搜索和按分类/状态筛选。

#### Scenario: 名称搜索
- **WHEN** 用户输入搜索关键词
- **THEN** 技能树只显示名称或描述匹配的技能

#### Scenario: 分类筛选
- **WHEN** 用户选择分类下拉
- **THEN** 技能树只显示该分类下的技能

#### Scenario: 状态筛选
- **WHEN** 用户选择状态下拉
- **THEN** 技能树只显示对应状态的技能

### Requirement: 删除操作
系统 SHALL 支持删除技能并清理相关文件。

#### Scenario: 删除确认
- **WHEN** 用户点击删除按钮
- **THEN** 显示确认对话框，列出将删除的内容

#### Scenario: 删除执行
- **WHEN** 用户确认删除
- **THEN** 删除 skill-main 目录、input-zip zip 文件、更新 INDEX.md

### Requirement: 主题切换
系统 SHALL 支持浅色/深色/跟随系统三种主题。

#### Scenario: 主题切换
- **WHEN** 用户点击主题按钮
- **THEN** 界面切换为对应主题样式

## MODIFIED Requirements
无（全新项目）

## REMOVED Requirements
无（全新项目）