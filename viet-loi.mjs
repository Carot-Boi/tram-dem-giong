// Lời đọc của Trạm Đêm. Sửa ở đây rồi chạy: node viet-loi.mjs  (ghi loi-doc/*.txt và ../src/loi.json)
// doc: chữ cho máy đọc (viết số và chữ tắt thành tiếng). phude: chữ hiện trên trang, bỏ trống thì dùng luôn doc.
import fs from "node:fs";
const LOI = {
  "tram": { doc: "Chào mừng bạn đến Trạm Đêm. Nửa đêm, trời mưa, cả trạm chỉ còn hai chúng ta. Đi nào, tôi cho bạn xem thứ bạn vẫn đổ vào xe mà chưa từng nhìn kỹ." },
  "voi": { doc: "Đây là vòi bơm mà bạn vẫn thấy ở cây xăng. Bên trong không hề có máy tính, chỉ có lò xo, một tấm màng cao su, và ba viên bi nhỏ. Bạn giữ nút bơm thử xem." },
  "voi-bom": { doc: "Van mở rồi, xăng đang chảy. Bạn để ý đầu vòi nhé." },
  "voi-day": { doc: "Đấy, nó tự ngắt rồi. Lần sau đi đổ xăng, vòi đã tự ngắt thì bạn đừng bóp thêm nữa, vì xăng có thể tràn ra ngoài." },
  "voi-ra": { doc: "Mười tám món, không món nào thừa. Bạn bấm vào một món để cầm lên xem." },
  "ong": { doc: "Bây giờ chúng ta chui vào miệng vòi, lội ngược dòng xăng xuống lòng đất." },
  "be": { doc: "Cái bể này nằm ngay dưới chân bạn mỗi lần ghé trạm. Ba ngăn chứa ba loại nhiên liệu, không trộn vào nhau. Ống to để xe bồn nhập hàng, ống nhỏ để hút lên trụ bơm." },
  "chon": { doc: "Vì sao phải chôn bể xuống đất? Vì dưới này nhiệt độ ổn định, xăng ít bay hơi. Nằm sâu cũng tránh được va chạm, nắng và lửa, mà phía trên xe vẫn ra vào thoải mái." },
  "nhap": { doc: "Xe bồn tới rồi đây. Xăng theo ống to chảy xuống tận gần đáy bể, để khỏi bắn tung tóe và sinh tĩnh điện. Mực xăng dâng lên tới đâu, hơi xăng bị đẩy ra theo ống thông hơi tới đó." },
  "hut": { doc: "Giờ thì hút lên trụ bơm. Xăng đi theo ống nhỏ này. Miệng ống nằm cách đáy một đoạn, để không hút phải nước và cặn lắng bên dưới." },
  "nhien-lieu": { doc: "Đây là nhiên liệu khi phóng to khoảng một trăm triệu lần. Khi cháy, các phân tử này kết hợp với ô xy và tỏa nhiệt, hơi nóng đó đẩy xe bạn chạy. Bạn bấm vào từng loại, tôi kể rõ cho nghe.", phude: "Đây là nhiên liệu khi phóng to khoảng một trăm triệu lần. Khi cháy, các phân tử này kết hợp với oxy và tỏa nhiệt, hơi nóng đó đẩy xe bạn chạy. Bạn bấm vào từng loại, tôi kể rõ cho nghe." },
  "e10": { doc: "Xăng E mười. Đây là phân tử i xô ốc tan, một chất có trong xăng. Nó gọn và nhiều nhánh, nên bị nén mạnh vẫn không tự cháy. Nhờ vậy xăng chờ đúng lúc bu gi đánh lửa mới cháy, máy chạy êm và không bị gõ. Trong xăng E mười còn có mười phần trăm cồn sinh học.", phude: "Xăng E10. Đây là phân tử isooctan, một chất có trong xăng. Nó gọn và nhiều nhánh, nên bị nén mạnh vẫn không tự cháy. Nhờ vậy xăng chờ đúng lúc bugi đánh lửa mới cháy, máy chạy êm và không bị gõ. Trong xăng E10 còn có mười phần trăm cồn sinh học." },
  "e5": { doc: "Xăng E năm. Đây là phân tử ê ta non, tức là cồn, thường làm từ sắn, ngô hoặc mía. Viên màu đỏ là ô xy. Vì mang sẵn ô xy trong mình nên cồn giúp xăng cháy trọn hơn, và nó cũng khó tự cháy khi bị nén. Xăng E năm có năm phần trăm cồn, còn lại là xăng thường.", phude: "Xăng E5. Đây là phân tử etanol, tức là cồn, thường làm từ sắn, ngô hoặc mía. Viên màu đỏ là oxy. Vì mang sẵn oxy trong mình nên cồn giúp xăng cháy trọn hơn, và nó cũng khó tự cháy khi bị nén. Xăng E5 có năm phần trăm cồn, còn lại là xăng thường." },
  "do": { doc: "Dầu đi ê zen. Đây là phân tử xê tan, một mạch thẳng gồm mười sáu nguyên tử các bon. Mạch dài và thẳng thì rất dễ tự cháy khi gặp nóng. Máy dầu nén không khí cho thật nóng rồi mới phun dầu vào, dầu tự bốc cháy ngay, nên không cần bu gi.", phude: "Dầu diesel. Đây là phân tử xêtan, một mạch thẳng gồm mười sáu nguyên tử cacbon. Mạch dài và thẳng thì rất dễ tự cháy khi gặp nóng. Máy dầu nén không khí cho thật nóng rồi mới phun dầu vào, dầu tự bốc cháy ngay, nên không cần bugi." },
  "thap": { doc: "Dầu thô từ dưới mỏ lên thì chưa dùng được ngay. Người ta nung nóng nó, cho bay hơi, rồi để nguội dần theo từng tầng. Cùng một mẻ dầu mà ra được cả ga nấu ăn lẫn nhựa đường.", phude: "Dầu thô từ dưới mỏ lên thì chưa dùng được ngay. Người ta nung nóng nó, cho bay hơi, rồi để nguội dần theo từng tầng. Cùng một mẻ dầu mà ra được cả gas nấu ăn lẫn nhựa đường." },
  "dong-co": { doc: "Còn đây là nơi xăng kết thúc hành trình. Hai mươi món khớp với nhau từng chút một. Bạn cuộn thêm, nó sẽ tự rã ra cho xem." },
  "moi-no": { doc: "Máy lắp xong rồi. Bạn có muốn nổ máy thử không? Bấm nút đỏ ở giữa nhé. Còn thích yên tĩnh thì cứ cuộn tiếp." },
  "no-may": { doc: "Máy nổ rồi! Hút, nén, nổ, xả. Bốn nhịp mới có một nhịp sinh ra sức kéo. Bạn kéo cây kim để lên ga thử xem." },
  "ga-lon": { doc: "Ôi, nhẹ tay thôi bạn ơi, cả xóm đang ngủ!" },
  "dung-sai": { doc: "Nghỉ chân một lát nhé. Quán sửa xe đóng cửa, đèn cũng tắt hết rồi. Tôi đố bạn bốn câu, trúng câu nào tôi thắp cho một bóng đèn." },
  "hoi-0": { doc: "Có người đặt báo thức bốn giờ sáng để đi đổ xăng, vì nghe nói đổ sớm thì được nhiều hơn. Theo bạn, đúng hay sai?" },
  "hoi-1": { doc: "Câu này nghe hơi lạ nhé. Thứ bốc cháy là hơi xăng, chứ không phải xăng lỏng. Đúng hay sai?" },
  "hoi-2": { doc: "Đang đổ xăng thì người yêu gọi. Nhiều người bảo, điện thoại là thủ phạm chính gây cháy ở trạm xăng. Đúng hay sai?" },
  "hoi-3": { doc: "Câu cuối, nhiều dân chơi xe cũng trật. Chỉ số ốc tan càng cao thì xăng càng chứa nhiều năng lượng. Đúng hay sai?" },
  "dung-0": { doc: "Chuẩn rồi! Bạn cứ ngủ cho đã giấc." },
  "sai-0": { doc: "Tiếc quá, bạn vừa mất một giấc ngủ ngon!" },
  "dung-1": { doc: "Đúng luôn! Bạn tinh ý thật đấy." },
  "sai-1": { doc: "Ấy, câu này lừa được nhiều người lắm." },
  "dung-2": { doc: "Chính xác! Điện thoại được minh oan rồi." },
  "sai-2": { doc: "Khoan đã, tội nghiệp cái điện thoại." },
  "dung-3": { doc: "Trúng luôn! Bạn rành xăng hơn nhiều người rồi đấy." },
  "sai-3": { doc: "Hụt mất rồi! Câu này khó thật mà." },
  "ket-0": { doc: "Không trúng câu nào, nhưng bạn vừa biết thêm bốn điều mới, vậy là lời rồi. Cuộn tiếp đi, trời sắp sáng." },
  "ket-1": { doc: "Bạn trúng một trên bốn câu. Một bóng đèn cũng đủ ấm quán rồi. Cuộn tiếp đi, trời sắp sáng." },
  "ket-2": { doc: "Bạn trúng hai trên bốn câu. Vậy là nửa quán đã sáng đèn. Cuộn tiếp đi, trời sắp sáng." },
  "ket-3": { doc: "Bạn trúng ba trên bốn câu. Suýt nữa là sáng cả quán. Cuộn tiếp đi, trời sắp sáng." },
  "ket-4": { doc: "Bốn trên bốn! Cả quán sáng đèn vì bạn. Hôm nào rảnh, qua đứng bán xăng với tôi nhé. Cuộn tiếp đi, trời sắp sáng." },
  "nen-e10": { doc: "Tôi nén thử xăng nhé. Ép lại, các phân tử chen sát nhau và nóng lên, mà vẫn chưa cháy. Phải có tia lửa bu gi thì nó mới bùng lên." },
  "nen-e5": { doc: "Tôi nén thử cồn nhé. Ép lại, nóng lên, mà nó vẫn chưa cháy. Cũng phải chờ tia lửa bu gi thì nó mới bùng lên." },
  "nen-do": { doc: "Tôi nén thử dầu đi ê zen nhé. Ép lại, nóng dần lên, và nó tự bốc cháy, chẳng cần tia lửa nào." },
  "tang-0": { doc: "Cặn nặng, trên ba trăm năm mươi độ. Nó ở lại đáy tháp, dùng làm nhựa đường, dầu ma dút, hoặc đem chế biến tiếp." },
  "tang-1": { doc: "Dầu đi ê zen, từ hai trăm đến ba trăm năm mươi độ. Dùng cho xe tải, tàu thuyền và máy phát điện." },
  "tang-2": { doc: "Dầu hỏa, từ một trăm năm mươi đến hai trăm bảy mươi lăm độ. Phần lớn trở thành nhiên liệu cho máy bay phản lực." },
  "tang-3": { doc: "Xăng, từ bốn mươi đến hai trăm độ. Còn phải xử lý và pha trộn thêm mới đủ chuẩn để đổ vào xe." },
  "tang-4": { doc: "Khí hóa lỏng, dưới hai mươi độ. Nhẹ nhất, bay lên tới đỉnh tháp. Đây là loại ga trong bình nấu ăn." },
  "dap-0": { doc: "Bể nằm dưới đất nên nhiệt độ xăng gần như không đổi trong ngày. Đổ sáng hay đổ trưa cũng vậy thôi, chênh lệch không đáng kể." },
  "dap-1": { doc: "Xăng lỏng phải bay hơi và trộn với không khí thì mới cháy được. Vì vậy trạm xăng rất để ý tới hơi xăng và tia lửa." },
  "dap-2": { doc: "Viện Thiết bị Dầu khí Mỹ không ghi nhận vụ cháy nào do điện thoại. Tĩnh điện mới đáng lo hơn. Dù vậy, bạn vẫn nên làm theo biển báo tại trạm." },
  "dap-3": { doc: "Chỉ số này chỉ cho biết xăng chịu nén tốt tới đâu, không phải xăng mạnh hơn. Bạn cứ dùng đúng loại mà nhà sản xuất xe khuyên là đủ." },
  "binh-minh": { doc: "Trời sáng rồi. Hóa đơn của bạn đây, không đồng. Cảm ơn bạn đã đi cùng tôi suốt đêm. Đi đường cẩn thận nhé." }
};
// Từng món rã ra: lấy tên và chữ trong ../src/viewer.js, chỉ đổi vài từ máy khó đọc.
const DOC = [["1 mm", "một mi li mét"], ["Venturi", "ven tu ri"], ["Bugi", "Bu gi"], ["bugi", "bu gi"]], MON = {};
const ma = fs.readFileSync("../src/viewer.js", "utf8");
for (const [ten, model] of [["NOZZLE", "nozzle"], ["ENGINE", "engine"]]) {
  const khoi = ma.match(new RegExp(`const ${ten} = \\[([\\s\\S]*?)\\n\\];`))[1];
  for (const [, id, name, text] of khoi.matchAll(/\["(\w+)", "([^"]+)", "([^"]+)"/g)) MON[`mon/${model}-${id}`] = { doc: DOC.reduce((s, [a, b]) => s.replaceAll(a, b), `${name}. ${text}`) };
}
fs.mkdirSync("loi-doc/mon", { recursive: true });
for (const [id, v] of Object.entries({ ...LOI, ...MON })) { const f = `loi-doc/${id}.txt`, t = v.doc + "\n"; if (!fs.existsSync(f) || fs.readFileSync(f, "utf8") !== t) fs.writeFileSync(f, t); }
fs.writeFileSync("../src/loi.json", JSON.stringify(Object.fromEntries(Object.entries(LOI).map(([k, v]) => [k, v.phude || v.doc])), null, 1));
console.log(Object.keys(LOI).length, "đoạn,", Object.keys(MON).length, "món,", Object.values({ ...LOI, ...MON }).reduce((n, v) => n + v.doc.length, 0), "chữ cái");
