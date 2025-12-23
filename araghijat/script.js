function togglePhone() {
  var p = document.getElementById("phone");
  p.type = p.type === "password" ? "text" : "password";
}

function getOrderText() {
  var product = localStorage.getItem("selectedProduct") || "نامشخص";
  var address = document.getElementById("address").value;
  var postal = document.getElementById("postal").value;
  var phone = document.getElementById("phone").value;

  return (
    "سفارش جدید از سایت عرقی جات خسروی نیا\n\n" +
    "محصول: " + product + "\n" +
    "آدرس: " + address + "\n" +
    "کد پستی: " + postal + "\n" +
    "شماره تماس: " + phone
  );
}

/* واتس اپ */
function sendWhatsApp() {
  var text = getOrderText();
  var url = "https://wa.me/989190420624?text=" + encodeURIComponent(text);
  window.open(url, "_blank");
}

/* تلگرام */
function sendTelegram() {
  var text = getOrderText();
  var url = "https://t.me/share/url?text=" + encodeURIComponent(text);
  window.open(url, "_blank");
}

/* ایتا */
function sendEitaa() {
  var text = getOrderText();
  var url = "https://eitaa.com/share?text=" + encodeURIComponent(text);
  window.open(url, "_blank");
}

/* بله */
function sendBale() {
  var text = getOrderText();
  var url = "https://bale.ai/share?text=" + encodeURIComponent(text);
  window.open(url, "_blank");
}