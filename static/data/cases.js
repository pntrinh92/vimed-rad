/* The four test cases shown in Figs. 6-9 of the paper.
 * gt: the radiologist's reference report (one date removed from the CT report).
 * outputs: the stored test-set predictions of the three paper variants for the same study,
 *          copied verbatim from the evaluation files (not re-generated, not edited).
 * en: the English gist of the reference, as printed in the paper figure. */
window.VIMED_CASES = [
 {
  "id": "xray",
  "modality": "xray",
  "fig": 6,
  "title": "Chest X-ray",
  "sub": "Frontal radiograph",
  "img": "static/img/cases/xray.jpg",
  "figImg": "static/img/cases/fig6-xray.png",
  "en": "Lung fields: calcified nodule in the upper third of the right lung. Enlarged cardiac silhouette. Calcified aorta. Pleura, bony thorax, diaphragm: no abnormality.",
  "gtNote": "",
  "gt": "- Hai phế trường: Nốt vôi 1/3 trên phổi phải\n- Rốn phổi: Hình dạng và vị trí trong giới dạng bình thường.\n- Khí-phế quản: Không thấy bất thường.\n- Bóng tim to\n- Bóng mạch máu lớn: Động mạch chủ vôi hóa\n- Màng phổi: Không thấy bất thường.\n- Mô mềm thành ngực: Không thấy bất thường.\n- Khung xương lồng ngực: Không thấy bất thường.\n- Vòm hoành: Không thấy bất thường.\n- Chi tiết khác: Không.\nNốt vôi 1/3 trên phổi phải Động mạch chủ vôi hóa Bóng tim to",
  "outputs": {
   "single": "Bóng tim không to. Quai động mạch chủ vồng, vôi hóa. Dày mô kẽ rải rác hai phế trường. Góc sườn hoành hai bên nhọn. Thoái hóa cột sống ngực.",
   "joint_i": "Bóng tim không to. Quai động mạch chủ vồng, vôi hóa. Dày mô kẽ rải rác hai phế trường.",
   "joint_f": "Bóng tim không to. Chưa ghi nhận hình ảnh bất thường đậm độ trường phổi hai bên."
  }
 },
 {
  "id": "ct",
  "modality": "ct",
  "fig": 7,
  "title": "Chest CT",
  "sub": "Lung and mediastinal windows",
  "img": "static/img/cases/ct.jpg",
  "figImg": "static/img/cases/fig7-ct.png",
  "en": "Right perihilar soft-tissue mass, 43 × 30 mm, spiculated, with adjacent atelectasis. Post-surgical calcification in the right upper lobe; bilateral emphysema. Impression: right perihilar mass with right hilar nodes, suggestive of secondary lesions.",
  "gtNote": "One prior-study date was removed from this report for the web page.",
  "gt": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực, trường khảo sát từ nền cổ đến hết cơ hoành, có tiêm thuốc tương phản, đa thì (thì không thuốc, thì động mạch, thì tĩnh mạch). Nhận xét: - Khối tổn thương đậm độ mô mềm vùng cạnh rốn phổi phải dmax 43x30mm, xóa mờ ranh giới với trung thất, bờ tua gai, gây xẹp nhu mô phổi lân cận, bắt thuốc mạnh không đồng nhất sau tiêm. - Dấu vôi hóa sau phẫu thuật thùy trên phổi phải. - Khí phế thũng cận vách và trung tâm tiểu thùy hai phổi. - Nốt vôi hóa nhu mô thùy trên phổi trái d 5mm. - Nốt tổn thương kính mờ phân thùy S3 trái d 7mm. - Dày thành phế quản và dải xơ xẹp rải rác hai phổi. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Vài hạch rốn phổi phả 10R dmax 13x10mm, bắt thuốc mạnh sau tiêm. - Không thấy hình ảnh huyết khối trong các mạch máu lớn vùng khảo sát. - Vữa xơ, vôi hóa rải rác động mạch chủ. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực.\nKẾT LUẬN: - Khối tổn thương đậm độ mô mềm vùng cạnh rốn phổi phải và hạch rốn phổi phải, nghĩ tổn thương thứ phát. Kích thước tổn thương phổi có tăng so với phim cũ.\n- Dấu vôi hóa sau phẫu thuật thùy trên phổi phải.\n- Khí phế thũng cận vách và trung tâm tiểu thùy hai phổi.\n- Nốt vôi hóa nhu mô thùy trên phổi trái.\n- Nốt tổn thương kính mờ phân thùy S3 trái, không đặc hiệu, không thay đổi so với phim cũ.\n- Dày thành phế quản và dải xơ xẹp rải rác hai phổi.\n- Vữa xơ, vôi hóa rải rác động mạch chủ.\n- Thoái hóa cột sống ngực.",
  "outputs": {
   "single": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực, trường khảo sát từ nền cổ đến hết cơ hoành, có tiêm thuốc tương phản, đa thì (thì không thuốc, thì động mạch, thì tĩnh mạch). Nhận xét: - Dày mô kẽ rải rác hai phổi. - Dải xơ mỏng phân thùy S5 hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Không thấy hình ảnh huyết khối trong các mạch máu lớn vùng khảo sát. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Dày mô kẽ rải rác hai phổi. Dải xơ mỏng phân thùy S5 hai phổi.",
   "joint_i": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực, trường khảo sát từ nền cổ đến hết cơ hoành, có tiêm thuốc tương phản, đa thì (thì không thuốc, thì động mạch, thì tĩnh mạch). Nhận xét: - Nốt đặc phân thùy S5 bên phải d# 10x12mm, bờ đều, ngấm thuốc không đồng nhất. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Không thấy hình ảnh huyết khối trong các mạch máu lớn vùng khảo sát. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Nốt đặc phân thùy S5 bên phải, theo dõi viêm.",
   "joint_f": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực, trường khảo sát từ nền cổ đến hết cơ hoành, có tiêm thuốc tương phản, đa thì (thì không thuốc, thì động mạch, thì tĩnh mạch). Nhận xét: - Dày mô kẽ và dải xơ mỏng rải rác hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Không thấy hình ảnh huyết khối trong các mạch máu lớn vùng khảo sát. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to. - Vôi hóa động mạch chủ ngực và hệ mạch vành. - Thoái hóa cột sống ngực.\nKẾT LUẬN: - Dày mô kẽ và dải xơ mỏng rải rác hai phổi.\n- Vôi hóa động mạch chủ ngực và hệ mạch vành.\n- Thoái hóa cột sống ngực."
  }
 },
 {
  "id": "mri",
  "modality": "mri",
  "fig": 8,
  "title": "Brain MRI",
  "sub": "FLAIR · T1c · T1 · T2",
  "img": "static/img/cases/mri.jpg",
  "figImg": "static/img/cases/fig8-mri.png",
  "en": "Acute cerebellar vermis hemorrhage, 40 × 30 mm, with perilesional edema. Fourth-ventricle compression causing hydrocephalus; intraventricular hemorrhage. Acute infarct in the left corona radiata; multiple microbleeds.",
  "gtNote": "",
  "gt": "Hình ảnh chụp sọ não với các chuỗi xung: Axial T1TSE, T2TSE, T2GRE, DWI, FLAIR, T1W+Gd; Coronal T2TSE; nhận xét: - Mảng xuất huyết thùy nhộng tiểu não d# 40x30mm, giai đoạn cấp, phù não quanh tổn thương, đè ép não thất IV gây giãn hệ thống não thất ( não thất III# 10mm, não thất bên hai bên Chỉ số Evans #032 ), sau tiêm không bắt quang - Nốt nhồi máu mới vành tia trái. - Nhiều nốt vi xuất huyết rải rác trên và dưới lều. - Nhiều ổ nhỏ tổn thương nhân bèo hai bên, chất trắng sâu rải rác hai bán cầu, chất trắng cạnh não thất bên hai bên. Các tổn thương có tín hiệu cao trên T2TSE-FLAIR, thấp trên T1TSE và không có tính hệ thống. Trục tổn thương không xác định. - Không thấy bất thường tín hiệu và cấu trúc hành-cuống não và hai bán cầu tiểu não. - Các bể não và rãnh vỏ não hai bán cầu không giãn, không có tín hiệu bất thường. - Xuất huyết hệ thống não thất. - Cấu trúc đường giữa không thay đổi. - Không thấy bất thường xương hộp sọ và phần mềm dưới da",
  "outputs": {
   "single": "Khảo sát MRI sọ não có tiêm thuốc tương phản với các chuỗi xung Axial T1TSE, Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE, Sagital T1FS+Gd 3D (+ tái tạo Coronal), Axial T1FS+Gd. Nhận xét:  - Vài ổ nhỏ tổn thương chất trắng sâu rải rác hai bán cầu, chất trắng cạnh não thất bên hai bên. Các tổn thương có tín hiệu cao trên T2TSE-FLAIR, thấp trên T1TSE và  không có tính hệ thống. Trục tổn thương không xác định.   - Cấu trúc đường giữa không bị chèn đẩy.  - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu.  - Các bể não và rãnh não không có bất thường về hình dáng và kích thước.  - Không thấy bất thường Flow void mạch máu nội sọ.  - Không có bất thường về tín hiệu và hình dạng xương sọ.  - Dày nhẹ niêm mạc xoang sàng- xoang hàm hai bên.",
   "joint_i": "Khảo sát MRI sọ não có tiêm thuốc tương phản với các chuỗi xung Axial T1TSE, Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE, Sagital T1FS+Gd 3D (+ tái tạo Coronal), Axial T1FS+Gd. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Không thấy tụ dịch trong các xoang cạnh mũi.",
   "joint_f": "Khảo sát MRI sọ não có tiêm thuốc tương phản với các chuỗi xung Axial T1TSE, Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE, Sagital T1FS+Gd 3D (+ tái tạo Coronal), Axial T1FS+Gd. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Không thấy tụ dịch trong các xoang cạnh mũi."
  }
 },
 {
  "id": "pet",
  "modality": "pet",
  "fig": 9,
  "title": "PET/CT",
  "sub": "Chest region of a whole-body scan",
  "img": "static/img/cases/pet.jpg",
  "figImg": "static/img/cases/fig9-pet.png",
  "en": "Right upper lobe nodule, 11 × 17 mm, FDG-avid (SUVmax 11). Right supraclavicular, mediastinal and left hilar nodes; largest 26 × 17 mm (SUVmax 10). Bilateral 10 mm axillary nodes without uptake; no effusion.",
  "gtNote": "",
  "gt": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh nốt tỷ trọng tổ chức ở nhu mô thùy trên phổi phải kích thước 11 x 17 mm, tăng chuyển hóa FDG (SUVmax: 11). Hình ảnh hạch thượng đòn phải, dọc bên phải và trước khí quản, dưới quai động mạch chủ, rốn phổi trái, hạch lớn nhất kích thước 26 x 17 mm, tăng chuyển hóa FDG (SUVmax: 10). Hình ảnh vài hạch nách, kích thước 10 mm, không tăng chuyển hóa FDG ở hố nách hai bên.",
  "outputs": {
   "single": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch trung thất ở trước khí quản, trước carina và dưới quai động mạch chủ (hạch lớn nhất có kích thước 10 x 12 mm), tăng chuyển hóa FDG (SUVmax: 4,5). Hình ảnh nốt mờ ở thùy trên phổi phải, kích thước 10 x 12 mm, tăng chuyển hóa FDG (SUVmax: 4,5). Hình ảnh vài hạch nách, kích thước 10 mm, không tăng chuyển hóa FDG ở hố nách hai bên.",
   "joint_i": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG. Chưa phát hiện hình ảnh tăng chuyển hóa FDG bất thường, khu trú ở hai phổi.",
   "joint_f": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh nốt mờ ở ngoại vi thùy trên phổi phải có kích thước 12 x 10 mm, tăng chuyển hóa FDG (SUVmax: 4,5). Hình ảnh vài hạch trung thất ở trước khí quản, trước carina và dưới quai động mạch chủ, kích thước 10 mm, tăng chuyển hóa FDG (SUVmax: 3,5). Hình ảnh vài hạch nách, kích thước 10 mm, không tăng chuyển hóa FDG ở hố nách hai bên."
  }
 }
];
