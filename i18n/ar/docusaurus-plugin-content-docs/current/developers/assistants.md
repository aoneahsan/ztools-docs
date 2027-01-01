---
id: assistants
title: "ربط Claude أو ChatGPT أو Claude Code أو Cursor بـ ZTools"
description: "اربط Claude أو ChatGPT أو Claude Code أو Cursor بـ ZTools عبر MCP، واختر ما يمكنه قراءته وتعديله، وأكّد عمليات الإزالة التي يطلبها، وافصله متى شئت."
sidebar_label: "المساعدون"
sidebar_position: 3
topics: [developers, mcp, assistants, claude, chatgpt]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# المساعدون

**اربط Claude أو ChatGPT أو Claude Code أو Cursor، واطلب منه العثور على إعداد محفوظ أو ترتيب مجموعة أو تغيير وجهة رمز QR.** لا يعمل إلا بما تسمح به، ولا يزيل شيئًا أبدًا دون موافقتك في ZTools. ويستخدم كل المساعدين العنوان نفسه:

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp
```

هذا هو خادم MCP الخاص بـ ZTools. لا تحتاج إلى مفتاح: يرسلك المساعد إلى ZTools لتسجّل الدخول عبر Google وتختار ما يمكنه فعله. وتعرض صفحة **تطبيقات أخرى**، ضمن **المساعدون**، العنوان مع زر نسخ.

## الربط {#connecting}

### Claude {#claude}

1. في Claude، افتح **Settings** ثم **Connectors**، واختر **Add custom connector**.
2. سمّه ZTools والصق العنوان أعلاه.
3. اختر **Connect**. يُفتح ZTools، فسجّل الدخول عبر Google واختر ما يمكن لـ Claude فعله.

### ChatGPT {#chatgpt}

1. في ChatGPT، افتح **Settings** ثم **Apps and connectors** ثم **Advanced**، وفعّل developer mode. يجب أن تسمح خطتك في ChatGPT بالموصلات المخصصة.
2. اختر **Create**، وسمّه ZTools، والصق العنوان أعلاه، واختر **OAuth**.
3. يفتح ChatGPT موقع ZTools، فسجّل الدخول عبر Google واختر ما يمكنه فعله.

### Claude Code {#claude-code}

1. في الطرفية، شغّل:

   ```bash
   claude mcp add --transport http ztools https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp
   ```

2. شغّل Claude Code، واكتب `/mcp`، واختر **ztools**، ثم **Authenticate**.
3. يفتح متصفحك ZTools، فسجّل الدخول عبر Google واختر ما يمكن لـ Claude Code فعله.

### Cursor {#cursor}

1. افتح **Cursor Settings** ثم **MCP** وأضف خادمًا، أو ضع هذا في `~/.cursor/mcp.json`:

   ```json
   {
     "mcpServers": {
       "ztools": { "url": "https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp" }
     }
   }
   ```

2. يعرض Cursor أن **ztools** يحتاج إلى تسجيل دخول. اختره.
3. يُفتح ZTools في متصفحك، فسجّل الدخول عبر Google واختر ما يمكن لـ Cursor فعله.

## ما توافق عليه {#what-you-agree-to}

اسم الصفحة التي تُفتح **ربط Claude بـ ZTools**، وفيه اسم مساعدك. تذكر من صنع التطبيق وإلى أين يعيدك، ثم تعرض الجدول نفسه الذي لمفتاح الوصول: **قراءة** و**تعديل** و**إزالة** لكل جزء من بياناتك في ZTools، و**قراءة عناصر الفريق والعناصر المشتركة**. وخطتك وحدودها واستخدام اليوم مشمولة دائمًا وللقراءة فقط. وتسرد فقرة [ما تصل إليه كل خانة](./access-keys.md#what-each-tick-reaches) هذه الأجزاء.

يمكنك تسمية الاتصال بما لا يتجاوز 60 حرفًا، مثل «Claude على حاسوبي المحمول». ثم اختر **موافقة**، أو **رفض** لئلا تشارك شيئًا. يبقى الطلب صالحًا 10 دقائق، وبعدها ابدأ الربط من جديد من المساعد.

عندما يكون [تسجيل الدخول بخطوتين](./two-step-sign-in.md) مفعّلًا، يطلب الربط الرمز من تطبيق المصادقة، حتى على متصفح محفوظ. ونراسلك بالبريد الإلكتروني كلما رُبط مساعد.

لا يرى المساعد إلا الأدوات التي تسمح بها خاناته. يمكنه السرد والقراءة والإنشاء والتعديل، ويمكنه أن يطلب الإزالة، مجرد طلب، في كل جزء حُددت له خانة **إزالة**. ولا يمكنه أبدًا الوصول إلى ما في [قائمة ما لا يُوصل إليه](./index.md#what-an-outside-app-can-never-reach)، ولا إدارة المفاتيح أو الاتصالات الأخرى أو تسجيل الدخول بخطوتين.

## الإزالة تنتظر موافقتك {#removing-waits-for-your-yes}

لا يزيل المساعد شيئًا في خطوة واحدة أبدًا. عندما تطلب منه حذف إعداد محفوظ، يحصل على رابط إلى ZTools ويمرره إليك:

```text
https://ztools.zaions.com/developers/confirm/<request id>
```

تذكر صفحة **تأكيد إزالة** ما طُلبت إزالته، وما يحتويه، وما يُزال معه. لرمز QR هي عمليات مسحه، ويتوقف الرمز المطبوع عن توجيه الناس. وللمجموعة هو التجميع فقط، وتبقى الأدوات. اختر **إزالة** أو **الإبقاء عليه**. لا يمكن لنموذج أن يوافق نيابة عنك.

تنتهي صلاحية الطلب بعد 10 دقائق، ولا يُزال شيء. والإبقاء على العنصر لا يرسل ردًا إلى المساعد، بل تنتهي صلاحية الطلب فحسب. ويظهر الطلب المنتظر أيضًا في **تطبيقات أخرى** بعبارة **بانتظارك**، مع **اطّلع وقرر**.

## إعادة التسمية والفصل {#renaming-and-disconnecting}

لكل مساعد متصل صف في **تطبيقات أخرى**: اسمه، ومتى رُبط، ومتى استُخدم آخر مرة.

- تغيّر **إعادة التسمية** اسم الصف. اترك الاسم فارغًا للعودة إلى اسم المساعد نفسه.
- اختر **إزالة** ثم اضغط ثانية، فيفقد المساعد الوصول فورًا. يُرفض طلبه التالي، ويجب ربطه من جديد من البداية.

## كم مساعدًا يمكنك ربطه {#how-many-you-can-connect}

تسمح الخطة المجانية بـ 3 مساعدين. وتسمح ZTools Pro وGrowth Pro وGrowth Pro Team بـ 10، وتسمح Growth Ultimate وGrowth Ultimate Team بـ 25. وتُحتسب طلباتهم مع طلبات مفاتيحك ضمن [الطلبات في اليوم](./api.md#rate-limits).

## ما يقرؤه المساعد هو ما كتبته أنت {#your-own-writing}

تعود أسماء الإعدادات المحفوظة والملاحظات على عمليات التشغيل المحفوظة وأوصاف المجموعات إلى المساعد كبيانات، كما كتبتها تمامًا. ويخبر ZTools المساعد بذلك. ومع هذا، إذا لصقت في ملاحظة نصًا من مكان آخر، فسيقرؤه أيضًا المساعد الذي يقرأ الملاحظة لاحقًا.

## لمطوري عملاء MCP {#for-mcp-client-developers}

يعمل الخادم ببروتوكول MCP عبر Streamable HTTP على العنوان أعلاه. ودون رمز يجيب بـ `401` مع ترويسة `WWW-Authenticate` تشير إلى البيانات الوصفية للمورد المحمي لديه:

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp/.well-known/oauth-protected-resource
```

خادم التفويض هو `https://luzmtjynzrxwqwzlswjq.supabase.co/auth/v1`، مع تسجيل ديناميكي للعملاء وPKCE. وأسماء الأدوات هي `list_<resource>` و`get_<resource>` و`create_<resource>` و`update_<resource>` و`prepare_delete_<resource>`، والموارد من [واجهة API](./api.md). ويعمل مفتاح الوصول أيضًا كرمز bearer، لعميل تشغّله بنفسك.
