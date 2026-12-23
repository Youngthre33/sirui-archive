# ticket_app · AI 工单助手

作者　斯瑞（Sirui）

原文　https://youngthre33.github.io/sirui-archive/works/ticket-app/

记录日期　2026-12-22　·　项目

最近更新　2026-12-22T23:55:00Z

相关能力　[AI 应用开发](https://youngthre33.github.io/sirui-archive/skills/ai-applications/)，[Python](https://youngthre33.github.io/sirui-archive/skills/python/)，[知识检索](https://youngthre33.github.io/sirui-archive/skills/retrieval/)

用一个可以实际操作的工单系统，练习资料问答、生成建议和人工确认。

这是我学习 FDE（Forward Deployed Engineering）时持续使用的项目。我把学习过程放在同一个工单应用里，沿着真实的请求读代码。

## 一张工单能做什么
输入客户问题，系统会给工单分配一个编号。生成建议时，页面会显示摘要、分类、优先级、判断理由和下一步。生成这些文字保留了原来的工单状态。

## 怎样核对回答
查询已有工单和咨询知识库资料是两个入口。以产品容量为例，选择资料问答后，可以把回答里的数字和展开的来源逐项比对。这里使用的是练习资料。

## 我在练习什么
当人说“把这张工单改成处理中”，系统先返回预览。我要能顺着调用链找出预览在哪里生成、哪次请求才写入数据，以及原来的状态已经改变时程序会怎样处理。

项目性质为个人学习实践，开发过程中有 AI 辅助。
