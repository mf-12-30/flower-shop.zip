const pack = document.getElementById("pack"); // نمسك قائمة الباقات
const price = document.getElementById("price"); // نمسك مكان عرض السعر

pack.addEventListener("change", function () { // يعمل الكود عند تغيير الاختيار
  if (pack.value === "") { // إذا لم يختر الزائر باقة
    price.textContent = "اختر باقة لعرض سعرها"; // نعرض رسالة تنبيه
  } else { // إذا اختار باقة
    const amount = Number(pack.value).toLocaleString("en-US"); // نحول السعر إلى رقم بفواصل
    price.textContent = "السعر: " + amount + " دينار"; // نعرض السعر في الصفحة
  } // نهاية الشرط
}); // نهاية الدالة
