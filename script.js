function showCertificate() {
  const code = document.getElementById("codeInput").value.trim();
  const certificateArea = document.getElementById("certificateArea");

  if (code === "") {
    alert("請輸入序號");
    return;
  }

  // 顯示電子獎狀
  certificateArea.classList.remove("hidden");
}
