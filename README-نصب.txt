بسته CSS بخش نظرات — وب‌سایت Hamid Sasani

محتویات:
- comments.css : استایل بخش نظرات با تم تیره، رنگ طلایی و پشتیبانی فارسی/RTL

روش نصب:
1) فایل comments.css را از ZIP خارج کنید.
2) آن را در ریشه مخزن GitHub، کنار style.css و index.html قرار دهید.
3) در بخش <head> فایل index.html و همچنین post.html، این خط را بعد از لینک style.css اضافه کنید:

<link rel="stylesheet" href="{{ '/comments.css' | relative_url }}">

4) تغییرات را Commit کنید.

نکته:
این بسته فقط CSS است و جایگزین comments.js یا کد HTML بخش نظرات نمی‌شود.
