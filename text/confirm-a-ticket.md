# 按下「确认」之后，工单改了吗？

作者　斯瑞（Sirui）

原文　https://youngthre33.github.io/sirui-archive/works/confirm-a-ticket/

记录日期　2026-11-03　·　随笔

最近更新　2026-12-22T23:55:00Z

相关能力　[Python](https://youngthre33.github.io/sirui-archive/skills/python/)，[AI 应用开发](https://youngthre33.github.io/sirui-archive/skills/ai-applications/)，[写作](https://youngthre33.github.io/sirui-archive/skills/writing/)

如果预览期间有人先改了工单，再点确认会发生什么？顺着三层函数找答案。

读 ticket_app 时，我把问题缩小到一个按钮。假设屏幕上的预览写着“待处理”，我想把它改成“处理中”。在我点确认之前，另一个人已经把这张单办完了。

## 先拿回预览
ticket_actions.py 里的 confirm_status_change_request 会核对申请属于谁、现在是什么状态。第一次确认时，它从预览里取出工单编号、标题、旧状态和新状态。

## 把旧状态也带到数据库
ticket_service.py 里的 update_ticket_status_if_unchanged 把这四个值交给 ticket_repository.py。编号只说明改哪一张单，旧标题和旧状态才让之前看到的那一版有机会被核对。

## 如果已经变了
没有可以更新的记录时，调用方收到 None，申请标为失败，页面提示重新准备修改。已经执行成功的同一份申请再次确认时，会返回留存的结果。

这是基于项目代码整理的阅读笔记。要验证并发行为，还需要在相同条件下实际运行。
