# AI Tickets

[年轻的斯瑞 Young thre3](https://youngthre33.github.io/sirui-archive/about/) · 项目 · 记录于 2026-12-22 · [原文](https://youngthre33.github.io/sirui-archive/works/ticket-app/)

相关实践　[AI 应用开发](https://youngthre33.github.io/sirui-archive/skills/ai-applications/) · [Python](https://youngthre33.github.io/sirui-archive/skills/python/) · [知识检索](https://youngthre33.github.io/sirui-archive/skills/retrieval/)

> 我做的 AI 工单助手。它能整理客户问题、检索资料并给出处理建议。修改工单前，由人核对并确认。

这是我学习 FDE（Forward Deployed Engineering）时持续使用的项目。我把学习过程放在同一个工单应用里，沿着真实的请求读代码。

## 一张工单能做什么
输入客户问题，系统会给工单分配一个编号。生成建议时，页面会显示摘要、分类、优先级、判断理由和下一步。生成这些文字保留了原来的工单状态。

## 怎样核对回答
查询已有工单和咨询知识库资料是两个入口。以产品容量为例，选择资料问答后，可以把回答里的数字和展开的来源逐项比对。这里使用的是练习资料。

## 我在练习什么
当人说“把这张工单改成处理中”，系统先返回预览。我要能顺着调用链找出预览在哪里生成、哪次请求才写入数据，以及原来的状态已经改变时程序会怎样处理。

项目性质为个人学习实践，开发过程中有 AI 辅助。

项目地址 · [AI Tickets · GitHub 项目目录](https://github.com/Youngthre33/fde-90-days-/tree/main/ticket_app)
