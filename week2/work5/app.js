// Function หลัก รับ callback เป็น parameter
function processOrder(callback) {
  const orderStatus = "จัดส่งสำเร็จแล้ว";
  callback(orderStatus);
}

// เรียกใช้ พร้อมส่ง anonymous function เป็น callback
processOrder(function (status) {
  console.log(`สถานะสินค้าของคุณ: ${status}`);
});