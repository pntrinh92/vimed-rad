/* Sample studies for the demo, built from the anonymous ViMed-Rad public sample (images re-sized for the web).
 * X-ray, CT, MRI: studies of the public test split. PET/CT: public scans that our experiments held out for testing.
 * Chosen as the studies where Joint-F agrees best with the radiologist (high translated GREEN, findings caught),
 * so they are better than average; Table 4 has the test-set averages.
 * gt: the radiologist's reference report; outputs: the stored test-set predictions of each variant (dates removed). */
window.VIMED_SAMPLES = [
 {
  "id": "xray_test_000227",
  "modality": "xray",
  "split": "test",
  "thumb": "static/samples/xray/xray_test_000227/thumb.jpg",
  "files": [
   {
    "role": "view1",
    "url": "static/samples/xray/xray_test_000227/view1.jpg",
    "name": "xray_test_000227_view1.jpg"
   }
  ],
  "bytes": 257144,
  "gt": "Bóng tim không to, động mạch chủ vồng dày mô kẽ rải rác hai phổi. Góc sườn hoành hai bên nhọn.",
  "outputs": {
   "single": "Bóng tim không to. Quai động mạch chủ vồng, vôi hóa. Dày mô kẽ rải rác hai phế trường. Góc sườn hoành hai bên nhọn. Thoái hóa cột sống ngực.",
   "joint_i": "Bóng tim không to. Quai động mạch chủ vồng. Vôi hóa cung động mạch chủ.",
   "joint_f": "Bóng tim không to. Quai động mạch chủ vồng, vôi hóa. Dày mô kẽ rải rác hai phế trường. Góc sườn hoành hai bên nhọn."
  },
  "green": 0.4,
  "matched": 2,
  "errors": 3
 },
 {
  "id": "xray_test_000142",
  "modality": "xray",
  "split": "test",
  "thumb": "static/samples/xray/xray_test_000142/thumb.jpg",
  "files": [
   {
    "role": "view1",
    "url": "static/samples/xray/xray_test_000142/view1.jpg",
    "name": "xray_test_000142_view1.jpg"
   }
  ],
  "bytes": 227497,
  "gt": "Bóng tim không to, vôi hóa cung động mạch chủ dày mô kẽ phổi phải góc sườn hoành hai bên nhọn còn ống sonde dạ dày",
  "outputs": {
   "single": "Bóng tim không to. Quai động mạch chủ vồng, vôi hóa. Dày mô kẽ rải rác hai phế trường. Góc sườn hoành hai bên nhọn. Thoái hóa cột sống ngực.",
   "joint_i": "Bóng tim không to. Quai động mạch chủ vồng. Dày mô kẽ rải rác hai phế trường.",
   "joint_f": "Bóng tim không to. Quai động mạch chủ vồng, vôi hóa. Dày mô kẽ rải rác hai phế trường. Góc sườn hoành hai bên nhọn."
  },
  "green": 0.33,
  "matched": 2,
  "errors": 4
 },
 {
  "id": "xray_test_000832",
  "modality": "xray",
  "split": "test",
  "thumb": "static/samples/xray/xray_test_000832/thumb.jpg",
  "files": [
   {
    "role": "view1",
    "url": "static/samples/xray/xray_test_000832/view1.jpg",
    "name": "xray_test_000832_view1.jpg"
   }
  ],
  "bytes": 226927,
  "gt": "Bóng tim to/ cung động mạch chủ vồng có vôi hóa. Theo dõi tràn dịch màng phổi phải lượng vừa.",
  "outputs": {
   "single": "Bóng tim to. Quai động mạch chủ vồng, vôi hóa. Dày mô kẽ rải rác hai phế trường. Góc sườn hoành hai bên nhọn. Thoái hóa cột sống ngực.",
   "joint_i": "Bóng tim không to. Vôi hóa cung động mạch chủ. Dày mô kẽ rải rác hai phế trường.",
   "joint_f": "Bóng tim to. Quai động mạch chủ rộng, có vôi hóa. Dày mô kẽ rải rác hai phế trường. Góc sườn hoành hai bên nhọn."
  },
  "green": 0.4,
  "matched": 2,
  "errors": 3
 },
 {
  "id": "xray_test_000267",
  "modality": "xray",
  "split": "test",
  "thumb": "static/samples/xray/xray_test_000267/thumb.jpg",
  "files": [
   {
    "role": "view1",
    "url": "static/samples/xray/xray_test_000267/view1.jpg",
    "name": "xray_test_000267_view1.jpg"
   }
  ],
  "bytes": 236750,
  "gt": "Bóng tim to, hình ảnh bít dù. Đậm vùng rốn phổi hai bên",
  "outputs": {
   "single": "Bóng tim to. Quai động mạch chủ vồng, vôi hóa. Mờ nhu mô thùy dưới phổi trái.",
   "joint_i": "Bóng tim không to. Quai động mạch chủ vồng. Dày mô kẽ rải rác hai phế trường.",
   "joint_f": "Bóng tim to. Quai động mạch chủ rộng, có vôi hóa. Dày mô kẽ rải rác hai phế trường. Góc sườn hoành hai bên nhọn."
  },
  "green": 0.25,
  "matched": 1,
  "errors": 3
 },
 {
  "id": "xray_test_000692",
  "modality": "xray",
  "split": "test",
  "thumb": "static/samples/xray/xray_test_000692/thumb.jpg",
  "files": [
   {
    "role": "view1",
    "url": "static/samples/xray/xray_test_000692/view1.jpg",
    "name": "xray_test_000692_view1.jpg"
   }
  ],
  "bytes": 205926,
  "gt": "Bóng tim không to. Vôi hóa quai động mạch chủ. Xơ nền phổi hai bên.",
  "outputs": {
   "single": "Bóng tim to. Quai động mạch chủ vồng, vôi hóa. Dày mô kẽ rải rác hai phế trường. Góc sườn hoành hai bên nhọn.",
   "joint_i": "Bóng tim không to. Quai động mạch chủ vồng, vôi hóa. Dày mô kẽ rải rác hai phế trường.",
   "joint_f": "Bóng tim không to. Quai động mạch chủ vồng, vôi hóa. Dày mô kẽ rải rác hai phế trường. Góc sườn hoành hai bên nhọn."
  },
  "green": 0.4,
  "matched": 2,
  "errors": 3
 },
 {
  "id": "xray_test_000558",
  "modality": "xray",
  "split": "test",
  "thumb": "static/samples/xray/xray_test_000558/thumb.jpg",
  "files": [
   {
    "role": "view1",
    "url": "static/samples/xray/xray_test_000558/view1.jpg",
    "name": "xray_test_000558_view1.jpg"
   }
  ],
  "bytes": 242440,
  "gt": "- Bóng tim không to\n- Không thấy hình tổn thương nhu mô phổi hai bên\n- Xơ đặc xương nhiều xương sườn hai bên, nghĩ gãy cũ. ThoáI hóa cột sống ngực",
  "outputs": {
   "single": "Bóng tim không to. Quai động mạch chủ vồng, vôi hóa. Dày mô kẽ rải rác hai phế trường. Góc sườn hoành hai bên nhọn. Thoái hóa cột sống ngực.",
   "joint_i": "Bóng tim không to. Quai động mạch chủ vồng. Xơ hóa nhu mô hai phổi.",
   "joint_f": "Bóng tim không to. Quai động mạch chủ vồng, vôi hóa. Dày mô kẽ rải rác hai phế trường. Góc sườn hoành hai bên nhọn. Thoái hóa cột sống ngực."
  },
  "green": 0.4,
  "matched": 2,
  "errors": 3
 },
 {
  "id": "xray_test_000615",
  "modality": "xray",
  "split": "test",
  "thumb": "static/samples/xray/xray_test_000615/thumb.jpg",
  "files": [
   {
    "role": "view1",
    "url": "static/samples/xray/xray_test_000615/view1.jpg",
    "name": "xray_test_000615_view1.jpg"
   },
   {
    "role": "view2",
    "url": "static/samples/xray/xray_test_000615/view2.jpg",
    "name": "xray_test_000615_view2.jpg"
   }
  ],
  "bytes": 497392,
  "gt": "Bóng tim không to. Nhu mô phổi chưa ghi nhận bất thường tăng tuần hoàn phổi hai bên",
  "outputs": {
   "single": "Bóng tim không to. Chưa ghi nhận bất thường nhu mô phổi hai bên.",
   "joint_i": "Bóng tim không to. Chưa ghi nhận bất thường nhu mô phổi hai bên.",
   "joint_f": "Bóng tim không to. Chưa ghi nhận bất thường đậm độ nhu mô phổi. Góc sườn hoành hai bên nhọn."
  },
  "green": 1.0,
  "matched": 2,
  "errors": 0
 },
 {
  "id": "xray_test_000818",
  "modality": "xray",
  "split": "test",
  "thumb": "static/samples/xray/xray_test_000818/thumb.jpg",
  "files": [
   {
    "role": "view1",
    "url": "static/samples/xray/xray_test_000818/view1.jpg",
    "name": "xray_test_000818_view1.jpg"
   }
  ],
  "bytes": 236236,
  "gt": "Hình bóng tim không to trường phổi hai bên sáng",
  "outputs": {
   "single": "Bóng tim không to. Chưa ghi nhận bất thường nhu mô phổi hai bên.",
   "joint_i": "Bóng tim không to. Chưa thấy bất thường nhu mô hai phổi.",
   "joint_f": "Bóng tim không to. Chưa ghi nhận bất thường nhu mô phổi hai bên."
  },
  "green": 1.0,
  "matched": 2,
  "errors": 0
 },
 {
  "id": "ct_test_0011",
  "modality": "ct",
  "split": "test",
  "thumb": "static/samples/ct/ct_test_0011/thumb.jpg",
  "files": [
   {
    "role": "series",
    "url": "static/samples/ct/ct_test_0011/series.nii.gz",
    "name": "ct_test_0011_series.nii.gz"
   }
  ],
  "bytes": 3015335,
  "gt": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Dày mô kẽ dạng đường phổi hai bên - Tổn thương dạng kính mờ rải rác hai phổi, giới hạn không rõ nghĩ do viêm - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên : không dày, không đóng vôi không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên : không to.\nKẾT LUẬN: - Dày mô kẽ dạng đường phổi hai bên - Tổn thương dạng kính mờ rải rác hai phổi, giới hạn không rõ nghĩ do viêm",
  "outputs": {
   "single": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Dày mô kẽ rải rác hai phổi. - Xơ xẹp dạng đường rải rác hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Dày mô kẽ rải rác hai phổi. Xơ xẹp dạng đường rải rác hai phổi.",
   "joint_i": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Nhu mô hai phổi: dải xơ mỏng phân thùy S5 phổi phải. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Hình ảnh dải xơ mỏng phân thùy S5 phổi phải.",
   "joint_f": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Dày mô kẽ kèm kính mờ rải rác hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Dày mô kẽ kèm kính mờ rải rác hai phổi."
  },
  "green": 1.0,
  "matched": 6,
  "errors": 0,
  "slice": 14
 },
 {
  "id": "ct_test_0009",
  "modality": "ct",
  "split": "test",
  "thumb": "static/samples/ct/ct_test_0009/thumb.jpg",
  "files": [
   {
    "role": "series",
    "url": "static/samples/ct/ct_test_0009/series.nii.gz",
    "name": "ct_test_0009_series.nii.gz"
   }
  ],
  "bytes": 4714515,
  "gt": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Tổn thương dạng kính mờ nhẹ thùy dưới hai phổi. - Dày mô kẽ hai phế trường. - Xẹp dạng đường thùy dưới phổi trái. - Thành phế quản hai bên dày. - Trung thất không rộng, không thấy tổn thương choán chỗ, vài hạch trung thất trên - giữa, dmax 10 mm, bờ đều, đồng nhất, không điển hình. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Thoái hóa cột sống ngực. - Vữa xơ, vôi hóa động mạch chủ ngực và hệ mạch vành. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: - Tổn thương dạng kính mờ nhẹ thùy dưới hai phổi, theo dõi viêm. - Dày mô kẽ hai phế trường. - Xẹp dạng đường thùy dưới phổi trái. - Thành phế quản hai bên dày. - Thoái hóa cột sống ngực. - Vữa xơ, vôi hóa động mạch chủ ngực và hệ mạch vành.",
  "outputs": {
   "single": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Dày mô kẽ rải rác hai phổi. - Dải xơ mỏng phân thùy S5 hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Thoái hóa cột sống ngực. - Vữa xơ, vôi hóa động mạch chủ ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: - Dày mô kẽ rải rác hai phổi.\n- Dải xơ mỏng phân thùy S5 hai phổi.\n- Thoái hóa cột sống ngực.\n- Vữa xơ, vôi hóa động mạch chủ ngực.",
   "joint_i": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực, trường khảo sát từ nền cổ đến hết cơ hoành, có tiêm thuốc tương phản, đa thì (thì không thuốc, thì động mạch, thì tĩnh mạch). Nhận xét: - Nhu mô hai phổi không có bất thường về đậm độ. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Không thấy hình ảnh huyết khối trong các mạch máu lớn vùng khảo sát. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Hiện tại không phát hiện bất thường trên hình ảnh cắt lớp vi tính ngực.",
   "joint_f": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực, trường khảo sát từ nền cổ đến hết cơ hoành, có tiêm thuốc tương phản, đa thì (thì không thuốc, thì động mạch, thì tĩnh mạch). Nhận xét: - Dày mô kẽ và tổn thương dạng kính mờ rải rác hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Không thấy hình ảnh huyết khối trong các mạch máu lớn vùng khảo sát. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to. - Vôi hóa động mạch chủ ngực và hệ mạch vành. - Thoái hóa cột sống ngực.\nKẾT LUẬN: - Dày mô kẽ và tổn thương dạng kính mờ rải rác hai phổi. - Vôi hóa động mạch chủ ngực và hệ mạch vành. - Thoái hóa cột sống ngực."
  },
  "green": 0.43,
  "matched": 3,
  "errors": 4,
  "slice": 33
 },
 {
  "id": "ct_test_0005",
  "modality": "ct",
  "split": "test",
  "thumb": "static/samples/ct/ct_test_0005/thumb.jpg",
  "files": [
   {
    "role": "series",
    "url": "static/samples/ct/ct_test_0005/series.nii.gz",
    "name": "ct_test_0005_series.nii.gz"
   }
  ],
  "bytes": 4680186,
  "gt": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực, trường khảo sát từ nền cổ đến hết cơ hoành, có tiêm thuốc tương phản, đa thì (thì không thuốc, thì động mạch, thì tĩnh mạch). Nhận xét: - Nốt kính mờ ở đỉnh phổi trái d#20x20mm - Nốt vôi hóa rải rác phân thùy S1+4 phổi phải, dmax#5mm. - Dày mô kẽ hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Vữa xơ, vôi hóa động mạch chủ ngực - Màng phổi hai bên : không dày, không đóng vôi không thấy tràn dịch và tràn khí. - Tuyến thượng thận hai bên : không to. - Thoái hóa cột sống ngực.\nKẾT LUẬN: - Nốt kính mờ ở đỉnh phổi trái. - Nốt vôi hóa rải rác phân thùy S1+4 phổi phải. - Dày mô kẽ hai phổi. - Vữa xơ, vôi hóa động mạch chủ ngực. - Thoái hóa cột sống ngực.",
  "outputs": {
   "single": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực, trường khảo sát từ nền cổ đến hết cơ hoành, có tiêm thuốc tương phản, đa thì (thì không thuốc, thì động mạch, thì tĩnh mạch). Nhận xét: - Dày mô kẽ rải rác hai phổi. - Dải xơ mỏng phân thùy S5 hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Không thấy hình ảnh huyết khối trong các mạch máu lớn vùng khảo sát. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Dày mô kẽ rải rác hai phổi. Dải xơ mỏng phân thùy S5 hai phổi.",
   "joint_i": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực, trường khảo sát từ nền cổ đến hết cơ hoành, có tiêm thuốc tương phản, đa thì (thì không thuốc, thì động mạch, thì tĩnh mạch). Nhận xét: - Nốt đặc phân thùy S5 bên phải d# 10x10mm, bờ đều, ngấm thuốc không đồng nhất. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Không thấy hình ảnh huyết khối trong các mạch máu lớn vùng khảo sát. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Nốt đặc phân thùy S5 bên phải, theo dõi viêm.",
   "joint_f": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực, trường khảo sát từ nền cổ đến hết cơ hoành, có tiêm thuốc tương phản, đa thì (thì không thuốc, thì động mạch, thì tĩnh mạch). Nhận xét: - Dày mô kẽ và tổn thương dạng kính mờ rải rác hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Không thấy hình ảnh huyết khối trong các mạch máu lớn vùng khảo sát. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to. - Vôi hóa động mạch chủ ngực và hệ mạch vành. - Thoái hóa cột sống ngực.\nKẾT LUẬN: - Dày mô kẽ và tổn thương dạng kính mờ rải rác hai phổi.\n- Vôi hóa động mạch chủ ngực và hệ mạch vành.\n- Thoái hóa cột sống ngực."
  },
  "green": 0.38,
  "matched": 3,
  "errors": 5,
  "slice": 48
 },
 {
  "id": "ct_test_0010",
  "modality": "ct",
  "split": "test",
  "thumb": "static/samples/ct/ct_test_0010/thumb.jpg",
  "files": [
   {
    "role": "series",
    "url": "static/samples/ct/ct_test_0010/series.nii.gz",
    "name": "ct_test_0010_series.nii.gz"
   }
  ],
  "bytes": 3666661,
  "gt": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Có vài nốt đặc và tổn thương mô kẽ dạng nụ cành, kính mờ rải rác tại S2 phổi trái. - Có vài nốt/xơ vôi rải rác tại đỉnh phổi hai bên, kèm theo giãn nhẹ phế quản cạnh xơ. - Thành phế quản: không dày. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to. - Hình túi ngực hai bên.\nKẾT LUẬN: Một số nốt đặc + tổn thương mô kẽ dạng nụ cành - kính mờ rải rác tại thùy S2 phổi trái; nghi các tổn thương do lao. Một số nốt/đám xơ vôi rải rác tại đỉnh phổi hai bên; có giãn nhẹ phế quản cạnh xơ; nghi tổn thương cũ do lao.",
  "outputs": {
   "single": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Dày mô kẽ dạng đường rải rác hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\n KẾT LUẬN: Dày mô kẽ dạng đường rải rác hai phổi.",
   "joint_i": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực, trường khảo sát từ nền cổ đến hết cơ hoành, có tiêm thuốc tương phản, đa thì (thì không thuốc, thì động mạch, thì tĩnh mạch). Nhận xét: - Nhu mô hai phổi không có bất thường về đậm độ. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Không thấy hình ảnh huyết khối trong các mạch máu lớn vùng khảo sát. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Hiện tại không phát hiện bất thường trên hình ảnh cắt lớp vi tính ngực.",
   "joint_f": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Dày mô kẽ và tổn thương dạng kính mờ rải rác hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Dày mô kẽ và tổn thương dạng kính mờ rải rác hai phổi."
  },
  "green": 0.5,
  "matched": 3,
  "errors": 3,
  "slice": 17
 },
 {
  "id": "ct_test_0014",
  "modality": "ct",
  "split": "test",
  "thumb": "static/samples/ct/ct_test_0014/thumb.jpg",
  "files": [
   {
    "role": "series",
    "url": "static/samples/ct/ct_test_0014/series.nii.gz",
    "name": "ct_test_0014_series.nii.gz"
   }
  ],
  "bytes": 4553295,
  "gt": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực, trường khảo sát từ nền cổ đến hết cơ hoành, có tiêm thuốc tương phản, đa thì (thì không thuốc, thì động mạch, thì tĩnh mạch). Nhận xét: - Nốt đặc dưới màng phổi S5 bên phải và phân thùy S6 bên trái, sát rãnh liên thùy, đường kính 5mm, bờ đều, dạng đa giác. - Dải xơ xẹp phân thùy S5 bên trái. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Vữa xơ, vôi hóa động mạch chủ ngực. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Thoái hóa cột sống ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: - Nốt đặc dưới màng phổi thùy S5 bên phải và phân thùy S6 bên trái, gợi ý lành tính, ít thay đổi so với film cũ. - Dải xơ xẹp phân thùy S5 bên trái.",
  "outputs": {
   "single": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực, trường khảo sát từ nền cổ đến hết cơ hoành, có tiêm thuốc tương phản, đa thì (thì không thuốc, thì động mạch, thì tĩnh mạch). Nhận xét: - Dày mô kẽ rải rác hai phổi. - Dải xơ mỏng phân thùy S5 hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Không thấy hình ảnh huyết khối trong các mạch máu lớn vùng khảo sát. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\n KẾT LUẬN: Dày mô kẽ rải rác hai phổi. Dải xơ mỏng phân thùy S5 hai phổi.",
   "joint_i": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực, trường khảo sát từ nền cổ đến hết cơ hoành, có tiêm thuốc tương phản, đa thì (thì không thuốc, thì động mạch, thì tĩnh mạch). Nhận xét: - Nhu mô hai phổi không có bất thường về đậm độ. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Không thấy hình ảnh huyết khối trong các mạch máu lớn vùng khảo sát. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Hiện tại không phát hiện bất thường trên hình ảnh cắt lớp vi tính ngực.",
   "joint_f": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực, trường khảo sát từ nền cổ đến hết cơ hoành, có tiêm thuốc tương phản, đa thì (thì không thuốc, thì động mạch, thì tĩnh mạch). Nhận xét: - Dày mô kẽ và dải xơ mỏng rải rác hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Không thấy hình ảnh huyết khối trong các mạch máu lớn vùng khảo sát. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to. - Vôi hóa động mạch chủ ngực và hệ mạch vành. - Thoái hóa cột sống ngực.\nKẾT LUẬN: - Dày mô kẽ và dải xơ mỏng rải rác hai phổi.\n- Vôi hóa động mạch chủ ngực và hệ mạch vành.\n- Thoái hóa cột sống ngực."
  },
  "green": 0.43,
  "matched": 3,
  "errors": 4,
  "slice": 55
 },
 {
  "id": "ct_test_0015",
  "modality": "ct",
  "split": "test",
  "thumb": "static/samples/ct/ct_test_0015/thumb.jpg",
  "files": [
   {
    "role": "series",
    "url": "static/samples/ct/ct_test_0015/series.nii.gz",
    "name": "ct_test_0015_series.nii.gz"
   }
  ],
  "bytes": 4768518,
  "gt": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Nhu mô hai phổi không có bất thường về đậm độ. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Vôi hóa rải rác động mạch chủ. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực. - Thoái hóa cột sống ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: - Vôi hóa rải rác động mạch chủ.\n- Thoái hóa cột sống ngực.",
  "outputs": {
   "single": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Dày mô kẽ và dải xơ mỏng rải rác hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Dày mô kẽ và dải xơ mỏng rải rác hai phổi.",
   "joint_i": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Nhu mô hai phổi: dải xơ mỏng phân thùy S5 phổi phải. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Hình ảnh dải xơ mỏng phân thùy S5 phổi phải.",
   "joint_f": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Dày mô kẽ và tổn thương dạng kính mờ rải rác hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Dày mô kẽ và tổn thương dạng kính mờ rải rác hai phổi."
  },
  "green": 0.86,
  "matched": 6,
  "errors": 1,
  "slice": 33
 },
 {
  "id": "ct_test_0003",
  "modality": "ct",
  "split": "test",
  "thumb": "static/samples/ct/ct_test_0003/thumb.jpg",
  "files": [
   {
    "role": "series",
    "url": "static/samples/ct/ct_test_0003/series.nii.gz",
    "name": "ct_test_0003_series.nii.gz"
   }
  ],
  "bytes": 3692673,
  "gt": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Nhu mô hai phổi không có bất thường về đậm độ. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực. - Gai xương thoái hóa cột sống ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Nhu mô hai phổi không có bất thường về đậm độ. Gai xương thoái hóa cột sống ngực.",
  "outputs": {
   "single": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Dày mô kẽ dạng đường rải rác hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Dày mô kẽ dạng đường rải rác hai phổi.",
   "joint_i": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Nhu mô hai phổi: dải xơ mảnh thuỳ giữa phổi phải. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Hình ảnh dải xơ mảnh thuỳ giữa phổi phải.",
   "joint_f": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Dày mô kẽ và dải xơ mỏng phân thùy S5 hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Dày mô kẽ và dải xơ mỏng phân thùy S5 hai phổi."
  },
  "green": 0.86,
  "matched": 6,
  "errors": 1,
  "slice": 17
 },
 {
  "id": "ct_test_0018",
  "modality": "ct",
  "split": "test",
  "thumb": "static/samples/ct/ct_test_0018/thumb.jpg",
  "files": [
   {
    "role": "series",
    "url": "static/samples/ct/ct_test_0018/series.nii.gz",
    "name": "ct_test_0018_series.nii.gz"
   }
  ],
  "bytes": 3231837,
  "gt": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Nhu mô hai phổi không có bất thường về đậm độ. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Hiện tại không phát hiện bất thường trên hình ảnh cắt lớp vi tính ngực.",
  "outputs": {
   "single": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Dày mô kẽ dạng đường rải rác hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Dày mô kẽ dạng đường rải rác hai phổi.",
   "joint_i": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Nhu mô hai phổi: dải xơ mảnh thuỳ giữa phổi phải. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Hình ảnh dải xơ mảnh thuỳ giữa phổi phải.",
   "joint_f": "MÔ TẢ: Khảo sát cắt lớp vi tính vùng ngực không tiêm thuốc tương phản, trường khảo sát từ nền cổ đến hết vòm hoành. Nhận xét: - Dày mô kẽ và tổn thương dạng kính mờ rải rác hai phổi. - Thành phế quản: không dày, không giãn. - Trung thất không rộng, không thấy tổn thương choán chỗ, không phát hiện hạch lớn. - Màng phổi hai bên: không dày, không đóng vôi, không thấy tràn dịch và tràn khí. - Không thấy bất thường phần mềm thành ngực và khung xương lồng ngực. - Tuyến thượng thận hai bên: không to.\nKẾT LUẬN: Dày mô kẽ và tổn thương dạng kính mờ rải rác hai phổi."
  },
  "green": 0.86,
  "matched": 6,
  "errors": 1,
  "slice": 15
 },
 {
  "id": "mri_test_000245",
  "modality": "mri",
  "split": "test",
  "thumb": "static/samples/mri/mri_test_000245/thumb.jpg",
  "files": [
   {
    "role": "flair",
    "url": "static/samples/mri/mri_test_000245/flair.nii.gz",
    "name": "mri_test_000245_flair.nii.gz",
    "protocol": "t2_tse_dark-fluid_tra"
   },
   {
    "role": "t2",
    "url": "static/samples/mri/mri_test_000245/t2.nii.gz",
    "name": "mri_test_000245_t2.nii.gz",
    "protocol": "t2_tse_tra"
   },
   {
    "role": "t1",
    "url": "static/samples/mri/mri_test_000245/t1.nii.gz",
    "name": "mri_test_000245_t1.nii.gz",
    "protocol": "t1_mprage_sag_p2_iso"
   }
  ],
  "bytes": 2101614,
  "gt": "Kỹ Thuật: Khảo sát cộng hưởng từ sọ não với các chuỗi xung: Axial T2W, FLAIR, Diffusion, ADC map, SWI Coronal T2W Sagittal T1W MPRage MRA với TOF 3D Mô Tả: - Dây VII-VIII bên phải đoạn trong ống tai tăng kích thước tạo khối d#5.5x8mm, bên trái d#2mm. - Rải rác có vài nốt nhỏ và mảng tổn thương chất trắng dưới vỏ và cạnh não thất hai bên: tín hiệu thấp trên T1W, cao trên T2W và FLAIR_FS, không sáng trên Diffusion nghĩ tổn thương trong bệnh lý chất trắng mạch máu nhỏ (Fazekas 1) - Cấu trúc đường giữa không di lệch. Hệ thống não thất trên và dưới lều trong giới hạn bình thường. - Không thấy bất thường flow-void mạch máu nội sọ. - Dày nhẹ niêm mạc các xoang cạnh mũi.",
  "outputs": {
   "single": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Vài ổ nhỏ tổn thương chất trắng sâu rải rác hai bán cầu, chất trắng cạnh não thất bên hai bên. Các tổn thương có tín hiệu cao trên T2TSE-FLAIR, thấp trên T1TSE và không có tính hệ thống. Trục tổn thương không xác định. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Dày nhẹ niêm mạc xoang sàng- xoang hàm hai bên.",
   "joint_i": "Kỹ Thuật: Khảo sát cộng hưởng từ sọ não với các chuỗi xung: Axial T2W, FLAIR, Diffusion, ADC map, SWI Coronal T2W Sagittal T1W MPRage MRA với TOF 3D Mô Tả: - Vài nốt nhỏ chất trắng dưới vỏ và cạnh não thất hai bán cầu: tín hiệu thấp trên T1W, cao trên T2W và FLAIR_FS, không sáng trên Diffusion nghĩ tổn thương trong bệnh lý chất trắng mạch máu nhỏ ( Fazekas 1). - Cấu trúc đường giữa không di lệch. - Hệ thống não thất trên và dưới lều trong giới hạn bình thường. - Không thấy bất thường xương sọ và mô mềm dưới da. - Không thấy bất thường flow-void mạch máu nội sọ. - Dày niêm mạc các xoang cạnh mũi.",
   "joint_f": "Kỹ Thuật: Khảo sát cộng hưởng từ sọ não với các chuỗi xung: Axial T2W, FLAIR, Diffusion, ADC map, SWI Coronal T2W Sagittal T1W MPRage MRA với TOF 3D Mô Tả: - Rải rác có vài nốt nhỏ và mảng tổn thương chất trắng dưới vỏ và cạnh não thất hai bên: tín hiệu thấp trên T1W, cao trên T2W và FLAIR_FS, không sáng trên Diffusion nghĩ tổn thương trong bệnh lý chất trắng mạch máu nhỏ (Fazekas 1) - Cấu trúc đường giữa không di lệch. Hệ thống não thất trên và dưới lều trong giới hạn bình thường. - Không thấy bất thường flow-void mạch máu nội sọ. - Dày niêm mạc các xoang cạnh mũi."
  },
  "green": 0.71,
  "matched": 5,
  "errors": 2
 },
 {
  "id": "mri_test_000156",
  "modality": "mri",
  "split": "test",
  "thumb": "static/samples/mri/mri_test_000156/thumb.jpg",
  "files": [
   {
    "role": "flair",
    "url": "static/samples/mri/mri_test_000156/flair.nii.gz",
    "name": "mri_test_000156_flair.nii.gz",
    "protocol": "t2_tse_dark-fluid_tra"
   },
   {
    "role": "t2",
    "url": "static/samples/mri/mri_test_000156/t2.nii.gz",
    "name": "mri_test_000156_t2.nii.gz",
    "protocol": "t2_tse_tra"
   },
   {
    "role": "t1",
    "url": "static/samples/mri/mri_test_000156/t1.nii.gz",
    "name": "mri_test_000156_t1.nii.gz",
    "protocol": "t1_se_sag"
   }
  ],
  "bytes": 1185445,
  "gt": "T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2W, Sagital T1FS+Gd, Axial T1FS+Gd; thấy : Mô Tả: - Rải rác có vài nốt nhỏ tổn thương chất trắng dưới vỏ và cạnh não thất hai bên: tín hiệu thấp trên T1W, cao trên T2W và FLAIR_FS, không sáng trên Diffusion tổn thương không đặc hiệu nghĩ trong bệnh lý chất trắng mạch máu nhỏ ( Fazekas 1). - Cấu trúc đường giữa không di lệch. - Hệ thống não thất trên và dưới lều trong giới hạn bình thường. - Không thấy bất thường xương sọ. - Không thấy bất thường phần mềm dưới da đầu. - Dày niêm mạc các xoang cạnh mũi.",
  "outputs": {
   "single": "Khảo sát MRI sọ não có tiêm thuốc tương phản với các chuỗi xung Axial T1TSE, Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE, Sagital T1FS+Gd 3D (+ tái tạo Coronal), Axial T1FS+Gd. Nhận xét: - Vài ổ nhỏ tổn thương chất trắng sâu rải rác hai bán cầu, chất trắng cạnh não thất bên hai bên. Các tổn thương có tín hiệu cao trên T2TSE-FLAIR, thấp trên T1TSE và không có tính hệ thống. Trục tổn thương không xác định. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Dày nhẹ niêm mạc xoang sàng- xoang hàm hai bên.",
   "joint_i": "T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2W, Sagital T1FS+Gd, Axial T1FS+Gd; thấy : Mô Tả: - Tổn thương cũ vùng trán phải, kích thước # 12x10mm, tín hiệu thấp trên T1W, cao trên T2W, FLAIR, hạn chế khuếch tán, phù não xung quanh. - Rải rác các ổ tổn thương bất thường tín hiệu trong chất trắng dưới vỏ, trung tâm bán bầu dục, cạnh não thất bên, vành tia hai bên, trục không xác định, tín hiệu thấp trên T1W, cao trên T2W và FLAIR, không hạn chế khuếch tán trên DWI và ADC, không đen trên HEMO - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không thấy tụ dịch trong các xoang cạnh mũi.",
   "joint_f": "Kỹ Thuật: Khảo sát cộng hưởng từ sọ não với các chuỗi xung: Axial T2W, FLAIR, Diffusion, ADC map, SWI Coronal T2W Sagittal T1W MPRage MRA với TOF 3D Mô Tả: - Rải rác có vài nốt nhỏ và mảng tổn thương chất trắng dưới vỏ và cạnh não thất hai bên: tín hiệu thấp trên T1W, cao trên T2W và FLAIR_FS, không sáng trên Diffusion nghĩ tổn thương trong bệnh lý chất trắng mạch máu nhỏ (Fazekas 1) - Cấu trúc đường giữa không di lệch. Hệ thống não thất trên và dưới lều trong giới hạn bình thường. - Không thấy bất thường flow-void mạch máu nội sọ. - Dày niêm mạc các xoang cạnh mũi."
  },
  "green": 0.5,
  "matched": 3,
  "errors": 3
 },
 {
  "id": "mri_test_000021",
  "modality": "mri",
  "split": "test",
  "thumb": "static/samples/mri/mri_test_000021/thumb.jpg",
  "files": [
   {
    "role": "flair",
    "url": "static/samples/mri/mri_test_000021/flair.nii.gz",
    "name": "mri_test_000021_flair.nii.gz",
    "protocol": "t2_flair_fs_tra"
   },
   {
    "role": "t2",
    "url": "static/samples/mri/mri_test_000021/t2.nii.gz",
    "name": "mri_test_000021_t2.nii.gz",
    "protocol": "t2_tse_tra"
   },
   {
    "role": "t1",
    "url": "static/samples/mri/mri_test_000021/t1.nii.gz",
    "name": "mri_test_000021_t1.nii.gz",
    "protocol": "t1_mprage_sag_p2_iso"
   }
  ],
  "bytes": 1953559,
  "gt": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Không thấy tụ dịch trong các xoang cạnh mũi. Dày nhẹ niêm mạc xoang sàng và xoang hàm hai bên.",
  "outputs": {
   "single": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Không thấy tụ dịch trong các xoang cạnh mũi.",
   "joint_i": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Không thấy tụ dịch trong các xoang cạnh mũi.",
   "joint_f": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Không thấy tụ dịch trong các xoang cạnh mũi."
  },
  "green": 0.89,
  "matched": 8,
  "errors": 1
 },
 {
  "id": "mri_test_000133",
  "modality": "mri",
  "split": "test",
  "thumb": "static/samples/mri/mri_test_000133/thumb.jpg",
  "files": [
   {
    "role": "flair",
    "url": "static/samples/mri/mri_test_000133/flair.nii.gz",
    "name": "mri_test_000133_flair.nii.gz",
    "protocol": "t2_tse_dark-fluid_tra"
   },
   {
    "role": "t2",
    "url": "static/samples/mri/mri_test_000133/t2.nii.gz",
    "name": "mri_test_000133_t2.nii.gz",
    "protocol": "t2_tse_tra"
   },
   {
    "role": "t1",
    "url": "static/samples/mri/mri_test_000133/t1.nii.gz",
    "name": "mri_test_000133_t1.nii.gz",
    "protocol": "t1_mprage_sag"
   }
  ],
  "bytes": 1572123,
  "gt": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Không thấy tụ dịch trong các xoang cạnh mũi.",
  "outputs": {
   "single": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Không thấy tụ dịch trong các xoang cạnh mũi.",
   "joint_i": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Không thấy tụ dịch trong các xoang cạnh mũi.",
   "joint_f": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Không thấy tụ dịch trong các xoang cạnh mũi."
  },
  "green": 1.0,
  "matched": 8,
  "errors": 0
 },
 {
  "id": "mri_test_000208",
  "modality": "mri",
  "split": "test",
  "thumb": "static/samples/mri/mri_test_000208/thumb.jpg",
  "files": [
   {
    "role": "flair",
    "url": "static/samples/mri/mri_test_000208/flair.nii.gz",
    "name": "mri_test_000208_flair.nii.gz",
    "protocol": "t2_flair_fs_tra"
   },
   {
    "role": "t2",
    "url": "static/samples/mri/mri_test_000208/t2.nii.gz",
    "name": "mri_test_000208_t2.nii.gz",
    "protocol": "t2_tse_tra"
   },
   {
    "role": "t1",
    "url": "static/samples/mri/mri_test_000208/t1.nii.gz",
    "name": "mri_test_000208_t1.nii.gz",
    "protocol": "t1_mprage_sag_p2_iso"
   }
  ],
  "bytes": 1853961,
  "gt": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Không thấy tụ dịch trong các xoang cạnh mũi.",
  "outputs": {
   "single": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Vài ổ nhỏ tổn thương chất trắng sâu rải rác hai bán cầu, chất trắng cạnh não thất bên hai bên. Các tổn thương có tín hiệu cao trên T2TSE-FLAIR, thấp trên T1TSE và không có tính hệ thống. Trục tổn thương không xác định. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Dày nhẹ niêm mạc xoang sàng- xoang hàm hai bên.",
   "joint_i": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Dày nhẹ niêm mạc các xoang cạnh mũi.",
   "joint_f": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Không thấy tụ dịch trong các xoang cạnh mũi."
  },
  "green": 1.0,
  "matched": 8,
  "errors": 0
 },
 {
  "id": "mri_test_000249",
  "modality": "mri",
  "split": "test",
  "thumb": "static/samples/mri/mri_test_000249/thumb.jpg",
  "files": [
   {
    "role": "flair",
    "url": "static/samples/mri/mri_test_000249/flair.nii.gz",
    "name": "mri_test_000249_flair.nii.gz",
    "protocol": "t2_tse_dark-fluid_tra"
   },
   {
    "role": "t2",
    "url": "static/samples/mri/mri_test_000249/t2.nii.gz",
    "name": "mri_test_000249_t2.nii.gz",
    "protocol": "t2_tse_tra"
   },
   {
    "role": "t1",
    "url": "static/samples/mri/mri_test_000249/t1.nii.gz",
    "name": "mri_test_000249_t1.nii.gz",
    "protocol": "t1_mprage_sag"
   }
  ],
  "bytes": 1610766,
  "gt": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Dày niêm mạc các xoang cạnh mũi.",
  "outputs": {
   "single": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Vài ổ nhỏ tổn thương chất trắng sâu rải rác hai bán cầu, chất trắng cạnh não thất bên hai bên. Các tổn thương có tín hiệu cao trên T2TSE-FLAIR, thấp trên T1TSE và không có tính hệ thống. Trục tổn thương không xác định. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Dày nhẹ niêm mạc xoang sàng- xoang hàm hai bên.",
   "joint_i": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Dày nhẹ niêm mạc các xoang cạnh mũi.",
   "joint_f": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Không thấy tụ dịch trong các xoang cạnh mũi."
  },
  "green": 0.88,
  "matched": 7,
  "errors": 1
 },
 {
  "id": "mri_test_000362",
  "modality": "mri",
  "split": "test",
  "thumb": "static/samples/mri/mri_test_000362/thumb.jpg",
  "files": [
   {
    "role": "flair",
    "url": "static/samples/mri/mri_test_000362/flair.nii.gz",
    "name": "mri_test_000362_flair.nii.gz",
    "protocol": "t2_flair_fs_tra"
   },
   {
    "role": "t2",
    "url": "static/samples/mri/mri_test_000362/t2.nii.gz",
    "name": "mri_test_000362_t2.nii.gz",
    "protocol": "t2_tse_tra"
   },
   {
    "role": "t1",
    "url": "static/samples/mri/mri_test_000362/t1.nii.gz",
    "name": "mri_test_000362_t1.nii.gz",
    "protocol": "t1_mprage_sag_p2_iso"
   }
  ],
  "bytes": 1893085,
  "gt": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Nang tồn đọng xoang hàm phải",
  "outputs": {
   "single": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Vài ổ nhỏ tổn thương chất trắng sâu rải rác hai bán cầu, chất trắng cạnh não thất bên hai bên. Các tổn thương có tín hiệu cao trên T2TSE-FLAIR, thấp trên T1TSE và không có tính hệ thống. Trục tổn thương không xác định. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Dày nhẹ niêm mạc xoang sàng- xoang hàm hai bên.",
   "joint_i": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Dày nhẹ niêm mạc các xoang cạnh mũi.",
   "joint_f": "Khảo sát MRI sọ não không tiêm thuốc tương phản với các chuỗi xung Sagital T13D (tái tạo Axial), Axial T2TSE, Axial FLAIR, Axial T2GRE, Axial DWI/ADC, Coronal T2TSE. Nhận xét: - Không có bất thường về hình dạng và tín hiệu nhu mô não tầng trên và dưới lều. - Cấu trúc đường giữa không bị chèn đẩy. - Hệ thống não thất cân đối, không bị chèn đẩy, không có bất thường về tín hiệu. - Các bể não và rãnh não không có bất thường về hình dáng và kích thước. - Không thấy bất thường Flow void mạch máu nội sọ. - Không có bất thường về tín hiệu và hình dạng xương sọ. - Không thấy tụ dịch trong các xoang cạnh mũi."
  },
  "green": 0.88,
  "matched": 7,
  "errors": 1
 },
 {
  "id": "petct_train_0022",
  "modality": "pet",
  "split": "held-out",
  "thumb": "static/samples/pet/petct_train_0022/thumb.jpg",
  "files": [
   {
    "role": "pet",
    "url": "static/samples/pet/petct_train_0022/pet.nii.gz",
    "name": "petct_train_0022_pet.nii.gz"
   },
   {
    "role": "ct",
    "url": "static/samples/pet/petct_train_0022/ct.nii.gz",
    "name": "petct_train_0022_ct.nii.gz"
   }
  ],
  "bytes": 2896567,
  "gt": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh nốt tỷ trọng tổ chức ở nhu mô thùy trên phổi phải kích thước 11 x 17 mm, tăng chuyển hóa FDG (SUVmax: 11). Hình ảnh hạch thượng đòn phải, dọc bên phải và trước khí quản, dưới quai động mạch chủ, rốn phổi trái, hạch lớn nhất kích thước 26 x 17 mm, tăng chuyển hóa FDG (SUVmax: 10). Hình ảnh vài hạch nách, kích thước 10 mm, không tăng chuyển hóa FDG ở hố nách hai bên.",
  "outputs": {
   "single": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch trung thất ở trước khí quản, trước carina và dưới quai động mạch chủ (hạch lớn nhất có kích thước 10 x 12 mm), tăng chuyển hóa FDG (SUVmax: 4,5). Hình ảnh nốt mờ ở thùy trên phổi phải, kích thước 10 x 12 mm, tăng chuyển hóa FDG (SUVmax: 4,5). Hình ảnh vài hạch nách, kích thước 10 mm, không tăng chuyển hóa FDG ở hố nách hai bên.",
   "joint_i": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG. Chưa phát hiện hình ảnh tăng chuyển hóa FDG bất thường, khu trú ở hai phổi.",
   "joint_f": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh nốt mờ ở ngoại vi thùy trên phổi phải có kích thước 12 x 10 mm, tăng chuyển hóa FDG (SUVmax: 4,5). Hình ảnh vài hạch trung thất ở trước khí quản, trước carina và dưới quai động mạch chủ, kích thước 10 mm, tăng chuyển hóa FDG (SUVmax: 3,5). Hình ảnh vài hạch nách, kích thước 10 mm, không tăng chuyển hóa FDG ở hố nách hai bên."
  },
  "green": 0.33,
  "matched": 2,
  "errors": 4,
  "region": "chest",
  "slice": 30
 },
 {
  "id": "petct_train_0011",
  "modality": "pet",
  "split": "held-out",
  "thumb": "static/samples/pet/petct_train_0011/thumb.jpg",
  "files": [
   {
    "role": "pet",
    "url": "static/samples/pet/petct_train_0011/pet.nii.gz",
    "name": "petct_train_0011_pet.nii.gz"
   },
   {
    "role": "ct",
    "url": "static/samples/pet/petct_train_0011/ct.nii.gz",
    "name": "petct_train_0011_ct.nii.gz"
   }
  ],
  "bytes": 3015439,
  "gt": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG. Chưa phát hiện hình ảnh tăng chuyển hóa FDG bất thường, khu trú ở nhu mô phổi hai bên.",
  "outputs": {
   "single": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG. Hình ảnh nốt mờ, kích thước 10 x 12 mm, không tăng chuyển hóa FDG ở ngoại vi thùy trên phổi phải.",
   "joint_i": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG. Chưa phát hiện hình ảnh tăng chuyển hóa FDG bất thường, khu trú ở hai phổi.",
   "joint_f": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG. Hình ảnh nốt mờ, đường kính 10 mm, không tăng chuyển hóa FDG ở thùy trên phổi trái. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG."
  },
  "green": 0.8,
  "matched": 4,
  "errors": 1,
  "region": "chest",
  "slice": 35
 },
 {
  "id": "petct_train_0005",
  "modality": "pet",
  "split": "held-out",
  "thumb": "static/samples/pet/petct_train_0005/thumb.jpg",
  "files": [
   {
    "role": "pet",
    "url": "static/samples/pet/petct_train_0005/pet.nii.gz",
    "name": "petct_train_0005_pet.nii.gz"
   },
   {
    "role": "ct",
    "url": "static/samples/pet/petct_train_0005/ct.nii.gz",
    "name": "petct_train_0005_ct.nii.gz"
   }
  ],
  "bytes": 3492010,
  "gt": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG.",
  "outputs": {
   "single": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG. Hình ảnh nốt mờ, kích thước 10 x 12 mm, không tăng chuyển hóa FDG ở ngoại vi thùy trên phổi phải.",
   "joint_i": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG. Chưa phát hiện hình ảnh tăng chuyển hóa FDG bất thường, khu trú ở hai phổi.",
   "joint_f": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG. Hình ảnh nốt mờ có kích thước 12 x 10 mm, tăng chuyển hóa FDG (SUVmax: 4,5) ở ngoại vi thùy trên phổi phải. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG."
  },
  "green": 0.75,
  "matched": 3,
  "errors": 1,
  "region": "chest",
  "slice": 22
 },
 {
  "id": "petct_train_0076",
  "modality": "pet",
  "split": "held-out",
  "thumb": "static/samples/pet/petct_train_0076/thumb.jpg",
  "files": [
   {
    "role": "pet",
    "url": "static/samples/pet/petct_train_0076/pet.nii.gz",
    "name": "petct_train_0076_pet.nii.gz"
   },
   {
    "role": "ct",
    "url": "static/samples/pet/petct_train_0076/ct.nii.gz",
    "name": "petct_train_0076_ct.nii.gz"
   }
  ],
  "bytes": 3366468,
  "gt": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG.",
  "outputs": {
   "single": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG. Hình ảnh vài hạch nhỏ, kích thước vài mm, không tăng chuyển hóa FDG ở trước khí quản.",
   "joint_i": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG. Chưa phát hiện hình ảnh tăng chuyển hóa FDG bất thường, khu trú ở hai phổi.",
   "joint_f": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG. Hình ảnh nốt mờ có kích thước 12 x 10 mm, tăng chuyển hóa FDG (SUVmax: 4,5) ở thùy trên phổi trái. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG."
  },
  "green": 0.75,
  "matched": 3,
  "errors": 1,
  "region": "chest",
  "slice": 46
 },
 {
  "id": "petct_train_0068",
  "modality": "pet",
  "split": "held-out",
  "thumb": "static/samples/pet/petct_train_0068/thumb.jpg",
  "files": [
   {
    "role": "pet",
    "url": "static/samples/pet/petct_train_0068/pet.nii.gz",
    "name": "petct_train_0068_pet.nii.gz"
   },
   {
    "role": "ct",
    "url": "static/samples/pet/petct_train_0068/ct.nii.gz",
    "name": "petct_train_0068_ct.nii.gz"
   }
  ],
  "bytes": 3243610,
  "gt": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Chưa phát hiện hình ảnh tăng chuyển hóa FDG khu trú, bất thường tại nhu mô hai phổi. Hình ảnh vài hạch nách, kích thước 10 mm, không tăng chuyển hóa FDG ở hố nách hai bên.",
  "outputs": {
   "single": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG. Hình ảnh nốt mờ, kích thước 10 x 12 mm, không tăng chuyển hóa FDG ở thùy trên phổi phải. Hình ảnh vài hạch nhỏ, kích thước 10 mm, không tăng chuyển hóa FDG ở trước khí quản.",
   "joint_i": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG. Chưa phát hiện hình ảnh tăng chuyển hóa FDG bất thường, khu trú ở hai phổi.",
   "joint_f": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG. Hình ảnh nốt mờ có kích thước 12 x 10 mm, tăng chuyển hóa FDG (SUVmax: 4,5) ở ngoại vi thùy trên phổi phải. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG."
  },
  "green": 0.75,
  "matched": 3,
  "errors": 1,
  "region": "chest",
  "slice": 22
 },
 {
  "id": "petct_train_0019",
  "modality": "pet",
  "split": "held-out",
  "thumb": "static/samples/pet/petct_train_0019/thumb.jpg",
  "files": [
   {
    "role": "pet",
    "url": "static/samples/pet/petct_train_0019/pet.nii.gz",
    "name": "petct_train_0019_pet.nii.gz"
   },
   {
    "role": "ct",
    "url": "static/samples/pet/petct_train_0019/ct.nii.gz",
    "name": "petct_train_0019_ct.nii.gz"
   }
  ],
  "bytes": 3562625,
  "gt": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Không phát hiện hình ảnh tăng chuyển hóa FDG khu trú ở nhu mô phổi 2 bên. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG. Hạch nhỏ, đường kính dưới 10 mm ở cạnh khí quản, trước quai động mạch chủ, không tăng chuyển hóa FDG.",
  "outputs": {
   "single": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG. Hình ảnh nốt mờ, kích thước 10 x 12 mm, không tăng chuyển hóa FDG ở thùy trên phổi phải.",
   "joint_i": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG. Chưa phát hiện hình ảnh tăng chuyển hóa FDG bất thường, khu trú ở hai phổi.",
   "joint_f": "Hình ảnh bắt xạ theo đặc điểm sinh lý ở tim. Không phát hiện hình ảnh tràn dịch màng phổi hai bên và tràn dịch màng tim. Hình ảnh vài hạch nách nhỏ ( 10 mm) ở hố nách hai bên, không tăng chuyển hóa FDG."
  },
  "green": 0.6,
  "matched": 3,
  "errors": 2,
  "region": "chest",
  "slice": 26
 }
];
