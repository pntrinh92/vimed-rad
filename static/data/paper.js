/* Numbers transcribed from the ICLR 2027 paper. Each block names its source table or figure.
 * Scores are x100. null = not available / below 0.01 in the paper ("–"). */
window.VIMED = {
  modalities: {
    xray: { name: "X-ray", long: "Chest X-ray" },
    ct:   { name: "CT",    long: "Chest CT" },
    mri:  { name: "MRI",   long: "Brain MRI" },
    pet:  { name: "PET/CT", long: "Whole-body PET/CT" }
  },

  /* Table 3 + Section 3.1 (report characteristics) + Figure 1 (regions) */
  dataset: {
    xray: {
      studies: 62148, patients: 54077, age: "46.21 ± 16.97", ageRange: "0–120", male: "50.01%",
      perStudy: "1.44 ± 0.84 images", slices: null, slicesPerVol: null, years: "2025",
      tokens: 48, negation: 68.3, uncertainty: null,
      note: "Short, templated reports: findings in 24.1% of studies, normal impressions in 53.1%, recurring text in 71.2%.",
      regions: [["Chest", 37369], ["Spine", 8442], ["Lower extremity", 7298], ["Bedside", 3058],
                ["Abdomen and pelvis", 2928], ["Upper extremity", 1721], ["Others / unknown", 1332]]
    },
    ct: {
      studies: 13247, patients: 11830, age: "52.87 ± 16.51", ageRange: "5–99", male: "56.28%",
      perStudy: "5.18 ± 2.56 volumes", slices: 19594389, slicesPerVol: "285.71 ± 223.87", years: "2025",
      tokens: 282, negation: 97.0, uncertainty: 26.8,
      note: "Long reports that separate findings (MÔ TẢ) from the conclusion (KẾT LUẬN).",
      regions: [["Chest / lung", 5428], ["Brain", 2707], ["Abdomen and pelvis", 1979], ["Urinary system", 811],
                ["Heart / coronary arteries", 483], ["Maxillofacial region", 363], ["Others / unknown", 1476]]
    },
    mri: {
      studies: 12010, patients: 11410, age: "50.36 ± 15.95", ageRange: "6–98", male: "51.86%",
      perStudy: "12.95 ± 7.58 volumes", slices: 5593842, slicesPerVol: "35.96 ± 48.72", years: "2025",
      tokens: 392, negation: 82.1, uncertainty: 25.3,
      note: "The longest reports; regions come from a majority vote over BodyPartExamined across series.",
      regions: [["Lumbar spine", 3689], ["Head", 2749], ["Knee", 1216], ["Brain", 1004],
                ["Cervical spine", 947], ["Shoulder", 672], ["Others / unknown", 1733]]
    },
    pet: {
      studies: 6376, patients: 6309, age: "59.08 ± 14.63", ageRange: "2–96", male: "65.81%",
      perStudy: "2.00 ± 0.00 volumes", slices: 3579984, slicesPerVol: "280.33 ± 42.36", years: "2017–2025, excl. 2022",
      tokens: null, negation: null, uncertainty: null,
      note: "Whole-body FDG scans from a second referral hospital. Reports go region by region and describe each lesion with its uptake (SUVmax).",
      regions: null
    }
  },

  /* Figure 4 / Table A1: report-generation targets per split, and VQA cases per task */
  splits: {
    xray: { subset: "37,369 chest radiographs", train: 35246, val: 1068, test: 1055, select: 8111, respond: 7373, compose: 6738 },
    ct:   { subset: "5,319 chest CT studies",   train: 4252,  val: 526,  test: 541,  select: 5318, respond: 5319, compose: 5310 },
    mri:  { subset: "3,649 brain MRI studies",  train: 2919,  val: 364,  test: 366,  select: 3641, respond: 2913, compose: 3597 },
    pet:  { subset: "8,271 region reports from 2,757 scans", train: 5571, val: 975, test: 1725, select: 8271, respond: 8271, compose: 4645 }
  },

  /* Table 1 */
  compare: [
    { name: "MIMIC-CXR", xray: "2D", ct: null, mri: null, pet: null, format: "DICOM", samples: "227K", text: "Report", lang: "EN", source: "PhysioNet" },
    { name: "CT-RATE", xray: null, ct: "3D", mri: null, pet: null, format: "NIfTI", samples: "25K", text: "Report", lang: "EN", source: "CT-RATE" },
    { name: "RadGenome-Brain MRI", xray: null, ct: null, mri: "3D", pet: null, format: "NIfTI", samples: "1K", text: "Report", lang: "EN", source: "Public MRI" },
    { name: "PMC-OA", xray: "2D", ct: "2D", mri: "2D", pet: "2D", format: "JPEG", samples: "1,646K", text: "Caption", lang: "EN", source: "PMC OA" },
    { name: "OmniMedVQA", xray: "2D", ct: "2D", mri: "2D", pet: null, format: "PNG", samples: "118K", text: "VQA", lang: "EN", source: "Websites" },
    { name: "M3D-Data", xray: null, ct: "3D", mri: null, pet: null, format: "Numpy", samples: "120K", text: "Text & VQA", lang: "EN", source: "Websites" },
    { name: "MedMD", xray: "2D", ct: "3D", mri: "3D", pet: null, format: "Numpy", samples: "16,000K", text: "Text & VQA", lang: "EN", source: "Websites" },
    { name: "ViX-Ray", xray: "2D", ct: null, mri: null, pet: null, format: "PNG", samples: "5.4K", text: "Report", lang: "VI", source: "Hospital" },
    { name: "ViMed-PET", xray: null, ct: null, mri: null, pet: "3D", format: "DICOM", samples: "2.7K", text: "Report & VQA", lang: "VI", source: "Hospital" },
    { name: "ViMed-Rad (ours)", xray: "2D", ct: "3D", mri: "3D", pet: "3D", format: "DICOM", samples: "93K", text: "Report & VQA", lang: "VI", source: "Hospital", ours: true }
  ],

  /* Table 2: zero-shot medical VLMs, English references vs their Vietnamese translations.
     Each cell: [B-4, R-1, R-L, BERT] */
  langGap: {
    benchmarks: [
      { key: "iu", name: "IU X-ray", kind: "2D" }, { key: "mimic", name: "MIMIC-CXR", kind: "2D" },
      { key: "vix", name: "ViX-Ray", kind: "2D" }, { key: "ctrate", name: "CT-RATE", kind: "CT" },
      { key: "bimcv", name: "BIMCV-R", kind: "CT" }, { key: "mrrate", name: "MR-RATE", kind: "MRI" }
    ],
    rows: {
      iu: {
        "RadFM": { en: [4.88, 36.34, 27.10, 76.56], vi: [0.45, 10.01, 9.93, 63.66] },
        "LLaVA-Med": { en: [0.29, 5.88, 3.93, 63.39], vi: [0.26, 5.44, 5.16, 59.39] },
        "MedVersa": { en: [5.34, 40.30, 28.57, 77.50], vi: [0.48, 11.20, 11.01, 64.26] },
        "MedGemma 1.5": { en: [4.89, 35.60, 26.62, 75.74], vi: [0.46, 10.85, 10.45, 63.63] }
      },
      mimic: {
        "RadFM": { en: [1.13, 15.29, 11.02, 64.20], vi: [0.12, 4.23, 3.96, 56.13] },
        "LLaVA-Med": { en: [0.63, 18.32, 10.55, 66.22], vi: [0.31, 6.85, 5.56, 59.62] },
        "MedVersa": { en: [3.72, 31.45, 20.72, 73.06], vi: [0.24, 6.82, 6.46, 61.42] },
        "MedGemma 1.5": { en: [2.69, 27.80, 18.03, 70.14], vi: [0.82, 13.33, 8.88, 63.32] }
      },
      vix: {
        "RadFM": { en: [0.10, 6.98, 6.33, 59.68], vi: [0.22, 7.43, 7.07, 59.84] },
        "LLaVA-Med": { en: [0.60, 17.31, 11.05, 66.81], vi: [0.40, 9.61, 8.36, 59.72] },
        "MedVersa": { en: [0.90, 19.59, 13.64, 70.19], vi: [0.36, 8.10, 7.84, 60.72] },
        "MedGemma 1.5": { en: [0.51, 15.94, 9.47, 66.86], vi: [0.43, 15.57, 10.12, 65.81] }
      },
      ctrate: {
        "RadFM": { en: [1.33, 23.10, 19.14, 64.43], vi: [0.02, 2.50, 2.44, 54.87] },
        "LLaVA-Med": { en: [1.06, 20.45, 12.44, 67.10], vi: [0.60, 8.38, 4.23, 61.10] },
        "M3D": { en: [1.52, 26.02, 12.47, 70.09], vi: [0.11, 3.42, 3.42, 53.55] },
        "MedVersa": { en: [0.11, 15.85, 10.56, 66.61], vi: [0.01, 0.60, 0.49, 56.75] }
      },
      bimcv: {
        "RadFM": { en: [0.13, 11.95, 9.02, 57.56], vi: [0.04, 9.99, 7.47, 56.90] },
        "LLaVA-Med": { en: [0.35, 15.13, 9.00, 62.73], vi: [0.23, 8.92, 4.72, 59.90] },
        "M3D": { en: [0.14, 17.95, 8.91, 66.78], vi: [0.11, 12.45, 5.40, 65.47] },
        "MedVersa": { en: [0.06, 0.64, 0.54, 49.71], vi: [0.05, 0.42, 0.43, 48.32] }
      },
      mrrate: {
        "RadFM": { en: [0.10, 9.33, 6.15, 62.07], vi: [0.04, 1.44, 1.27, 55.72] },
        "LLaVA-Med": { en: [0.06, 12.45, 9.19, 63.81], vi: [0.01, 1.70, 1.30, 58.41] },
        "M3D": { en: [1.36, 19.57, 13.08, 68.53], vi: [0.21, 1.57, 4.82, 61.84] },
        "MedVersa": { en: [0.01, 4.51, 3.88, 58.81], vi: [0.01, 0.13, 0.13, 52.53] }
      }
    }
  },

  /* Table 4 (top): report generation on the ViMed-Rad test set. Each cell: [B-4, R-L, BERT] */
  textResults: {
    models: ["RadFM", "LLaVA-Med", "M3D", "MedVersa", "MedGemma 1.5", "GPT-4o", "Single", "Joint-I", "Joint-F"],
    ours: ["Single", "Joint-I", "Joint-F"],
    xray: { "RadFM": [0.02, 0.18, 12.21], "LLaVA-Med": [2.53, 23.62, 56.28], "M3D": [null, null, null], "MedVersa": [2.22, 26.00, 57.30],
            "MedGemma 1.5": [0.39, 9.19, 50.34], "GPT-4o": [2.26, 23.50, 55.85],
            "Single": [14.50, 41.08, 78.72], "Joint-I": [10.64, 40.56, 79.21], "Joint-F": [16.62, 39.89, 78.18] },
    ct:   { "RadFM": [0.43, 5.83, 56.73], "LLaVA-Med": [4.04, 22.41, 64.16], "M3D": [3.41, 33.05, 66.98], "MedVersa": [0.01, 0.36, 55.54],
            "MedGemma 1.5": [5.64, 35.89, 70.93], "GPT-4o": [1.88, 26.69, 66.29],
            "Single": [43.75, 63.02, 84.89], "Joint-I": [42.11, 61.97, 84.66], "Joint-F": [46.06, 63.56, 85.07] },
    mri:  { "RadFM": [0.11, 1.69, 57.26], "LLaVA-Med": [0.05, 3.57, 59.20], "M3D": [null, null, null], "MedVersa": [0.01, 0.26, 53.27],
            "MedGemma 1.5": [2.19, 14.30, 68.65], "GPT-4o": [29.66, 39.00, 76.88],
            "Single": [53.91, 65.49, 89.55], "Joint-I": [52.98, 69.16, 89.97], "Joint-F": [52.96, 69.30, 90.10] },
    pet:  { "RadFM": [0.06, 28.33, 69.49], "LLaVA-Med": [0.01, 27.89, 64.63], "M3D": [0.04, 23.53, 67.21], "MedVersa": [0.01, 0.24, 56.98],
            "MedGemma 1.5": [1.38, 15.03, 63.53], "GPT-4o": [31.12, 52.76, 81.09],
            "Single": [52.24, 72.16, 90.73], "Joint-I": [49.40, 71.15, 90.44], "Joint-F": [53.30, 70.96, 90.14] }
  },

  /* Table 4 (bottom): clinical metrics. Each cell: [P, R, F1] */
  clinical: {
    models: ["GPT-4o", "DeepSeek-v4.1", "Single", "Joint-I", "Joint-F"],
    ours: ["Single", "Joint-I", "Joint-F"],
    xray: { "GPT-4o": [44.81, 45.17, 43.65], "DeepSeek-v4.1": [46.03, 42.41, 40.81], "Single": [48.66, 49.74, 48.82], "Joint-I": [46.04, 46.83, 46.42], "Joint-F": [48.05, 48.45, 48.13] },
    ct:   { "GPT-4o": [45.95, 49.27, 46.77], "DeepSeek-v4.1": [48.21, 49.95, 47.83], "Single": [51.03, 50.79, 48.86], "Joint-I": [46.31, 49.86, 46.74], "Joint-F": [46.65, 50.01, 47.69] },
    mri:  { "GPT-4o": [43.55, 43.97, 42.74], "DeepSeek-v4.1": [45.36, 44.85, 43.84], "Single": [50.72, 49.55, 48.67], "Joint-I": [46.09, 46.92, 44.95], "Joint-F": [48.87, 47.44, 44.98] },
    pet:  { "GPT-4o": [10.08, 5.90, 6.97], "DeepSeek-v4.1": [26.83, 18.20, 20.16], "Single": [68.80, 56.24, 58.63], "Joint-I": [79.47, 52.20, 58.95], "Joint-F": [67.99, 55.46, 57.59] }
  },

  /* Table 5: translated public test sets. Each cell: [B-4, R-1, R-L, BERT] */
  general: [
    { mod: "xray", bench: "MIMIC-CXR (VI)", base: "MedGemma 1.5", baseScores: [0.82, 13.33, 8.88, 63.32], ours: [8.11, 31.93, 24.45, 74.69] },
    { mod: "ct", bench: "CT-RATE (VI)", base: "LLaVA-Med", baseScores: [0.60, 8.38, 4.23, 61.10], ours: [28.23, 58.09, 34.73, 77.97] },
    { mod: "mri", bench: "MR-RATE (VI)", base: "M3D", baseScores: [0.21, 1.57, 4.82, 61.84], ours: [10.83, 39.79, 27.96, 73.33] }
  ],

  /* Table 6: training-modality combinations, reduced-task recipe. Each cell: [P, R, F1] */
  combos: [
    { setting: "Single*", xray: [47.66, 48.60, 48.01], ct: [45.57, 49.81, 47.26], mri: [44.42, 46.01, 43.71], pet: [68.80, 56.24, 58.63] },
    { setting: "X-ray + CT", xray: [47.97, 48.69, 48.19], ct: [46.54, 49.73, 47.30], mri: null, pet: null },
    { setting: "CT + MRI", xray: null, ct: [46.17, 49.73, 47.18], mri: [45.94, 47.21, 45.52], pet: null },
    { setting: "X-ray + CT + PET/CT", xray: [47.66, 48.56, 48.05], ct: [46.06, 49.89, 46.88], mri: null, pet: [79.01, 54.81, 59.83] }
  ],

  /* Section 3.2 and Figures 6-9: task definitions and one test case per modality */
  tasks: [
    { key: "report", name: "Report Generation", n: "54,608 studies", what: "Write the full report for the study. PET/CT reports are split into head and neck, chest, and abdomen and pelvis." },
    { key: "select", name: "VQA-Select", n: "25,341 studies", what: "Multiple choice on acquisition, anatomy and abnormal findings, with four candidates in random order." },
    { key: "respond", name: "VQA-Respond", n: "23,876 studies", what: "The same kind of question without candidates: a short open answer." },
    { key: "compose", name: "VQA-Compose", n: "20,290 studies", what: "Questions that combine anatomy, presence, location, size, morphology and certainty. Each carries a difficulty level from 1 to 4." }
  ],
  examples: {
    xray: {
      report: { vi: "Hai phế trường: nốt vôi 1/3 trên phổi phải.\nBóng tim to. Động mạch chủ vôi hóa.\nMàng phổi, xương lồng ngực, vòm hoành: không thấy bất thường.",
                en: "Lung fields: calcified nodule in the upper third of the right lung.\nEnlarged cardiac silhouette. Calcified aorta.\nPleura, bony thorax, diaphragm: no abnormality." },
      select: { q: { vi: "Nếu có bất thường trên phim X-quang, thì vị trí nào có thể gặp phải?", en: "If an abnormality is present, where is it located?" },
                opts: { vi: ["Vùng tim", "Vùng xương", "Vùng bụng", "Vùng phổi"], en: ["Cardiac", "Skeletal", "Abdominal", "Pulmonary"] }, ans: 3,
                a: { vi: "D. Vùng phổi.", en: "D. Pulmonary region." } },
      respond: { q: { vi: "Kết luận của ca chụp này có mô tả bất thường nào không?", en: "Does the conclusion describe any abnormality?" },
                 a: { vi: "Kết luận mô tả bất thường là nốt vôi 1/3 trên phổi phải và bóng tim to.", en: "A calcified nodule in the upper third of the right lung and an enlarged cardiac silhouette." } },
      compose: { q: { vi: "Tóm tắt các dấu hiệu bất thường liên quan đến tim mạch trên phim này.", en: "Summarize the cardiovascular abnormalities on this radiograph." },
                 a: { vi: "Bóng tim to và quai động mạch chủ có vôi hóa.", en: "Enlarged cardiac silhouette and a calcified aortic arch." } }
    },
    ct: {
      report: { vi: "Khối đậm độ mô mềm cạnh rốn phổi phải 43 × 30 mm, bờ tua gai, gây xẹp nhu mô lân cận.\nVôi hóa sau phẫu thuật thùy trên phổi phải; khí phế thũng hai phổi.\nKết luận: khối cạnh rốn phổi phải và hạch rốn phổi phải, nghĩ tổn thương thứ phát.",
                en: "Right perihilar soft-tissue mass, 43 × 30 mm, spiculated, with adjacent atelectasis.\nPost-surgical calcification in the right upper lobe; bilateral emphysema.\nImpression: right perihilar mass with right hilar nodes, suggestive of secondary lesions." },
      select: { q: { vi: "Trên CT, có khối tổn thương nào được ghi nhận không?", en: "Is any mass identified on this CT?" },
                opts: { vi: ["Không có khối tổn thương nào", "Có khối tổn thương đậm độ mô mềm", "Có khối tổn thương dạng nốt", "Có khối tổn thương dạng u mỡ"],
                        en: ["No mass", "Soft-tissue density mass", "Nodular mass", "Lipomatous mass"] }, ans: 1,
                a: { vi: "B. Có khối tổn thương đậm độ mô mềm.", en: "B. Soft-tissue density mass." } },
      respond: { q: { vi: "Kết luận chính của báo cáo là gì?", en: "What is the main conclusion of the report?" },
                 a: { vi: "Khối tổn thương đậm độ mô mềm vùng cạnh rốn phổi phải và hạch rốn phổi phải, nghĩ tổn thương thứ phát.", en: "A right perihilar soft-tissue mass with right hilar lymph nodes, suggestive of secondary lesions." } },
      compose: { q: { vi: "Khối tổn thương đậm độ mô mềm ở vị trí nào và kích thước bao nhiêu?", en: "Where is the soft-tissue mass and what is its size?" },
                 a: { vi: "Ở vùng cạnh rốn phổi phải, kích thước dmax 43 × 30 mm.", en: "Adjacent to the right hilum, 43 × 30 mm at its largest dimension." } }
    },
    mri: {
      report: { vi: "Mảng xuất huyết thùy nhộng tiểu não 40 × 30 mm, giai đoạn cấp, phù quanh tổn thương.\nĐè ép não thất IV gây giãn hệ thống não thất; xuất huyết não thất.\nNốt nhồi máu mới vành tia trái; nhiều nốt vi xuất huyết.",
                en: "Acute cerebellar vermis hemorrhage, 40 × 30 mm, with perilesional edema.\nFourth-ventricle compression causing hydrocephalus; intraventricular hemorrhage.\nAcute infarct in the left corona radiata; multiple microbleeds." },
      select: { q: { vi: "Trong ca chụp MRI này, có ghi nhận bất thường nào không?", en: "Is any abnormality observed in this MRI?" },
                opts: { vi: ["Có khối u", "Có viêm não", "Có mảng xuất huyết", "Không ghi nhận bất thường"], en: ["Tumor", "Encephalitis", "Hemorrhagic lesion", "No abnormality"] }, ans: 2,
                a: { vi: "C. Có mảng xuất huyết.", en: "C. Hemorrhagic lesion." } },
      respond: { q: { vi: "Các tổn thương trên ca chụp MRI này nằm ở vị trí nào?", en: "Where are the lesions located?" },
                 a: { vi: "Thùy nhộng tiểu não, nhân bèo hai bên và chất trắng sâu rải rác hai bán cầu.", en: "Cerebellar vermis, both lentiform nuclei, and scattered deep white matter of both hemispheres." } },
      compose: { q: { vi: "Có nhồi máu não và xuất huyết não không?", en: "Are there cerebral infarction and intracranial hemorrhage?" },
                 a: { vi: "Có cả nhồi máu não và xuất huyết não.", en: "Both are present." } }
    },
    pet: {
      report: { vi: "Nốt thùy trên phổi phải 11 × 17 mm, tăng chuyển hóa FDG (SUVmax 11).\nHạch thượng đòn phải, trung thất, rốn phổi trái; lớn nhất 26 × 17 mm (SUVmax 10).\nHạch nách hai bên 10 mm không tăng chuyển hóa; không tràn dịch.",
                en: "Right upper lobe nodule, 11 × 17 mm, FDG-avid (SUVmax 11).\nRight supraclavicular, mediastinal and left hilar nodes; largest 26 × 17 mm (SUVmax 10).\nBilateral 10 mm axillary nodes without uptake; no effusion." },
      select: { q: { vi: "Có dấu hiệu nào cho thấy tổn thương ác tính không?", en: "Is there any sign suggesting malignancy?" },
                opts: { vi: ["Hạch nách không tăng chuyển hóa, không tổn thương phổi", "Nốt phổi phải và hạch thượng đòn phải tăng chuyển hóa FDG", "Hạch thượng đòn trái, không có nốt phổi", "Chỉ nốt phổi không tăng chuyển hóa"],
                        en: ["Non-avid axillary nodes, no lung lesion", "FDG-avid right lung nodule and right supraclavicular node", "Left supraclavicular node, no lung nodule", "Non-avid lung nodule only"] }, ans: 1,
                a: { vi: "B. Nốt phổi phải và hạch thượng đòn phải tăng chuyển hóa FDG.", en: "B. FDG-avid right lung nodule and right supraclavicular node." } },
      respond: { q: { vi: "Có phát hiện bất thường nào trong nhu mô phổi không?", en: "Is any abnormality detected in the lung parenchyma?" },
                 a: { vi: "Có nốt tỷ trọng tổ chức thùy trên phổi phải 11 × 17 mm, tăng chuyển hóa FDG (SUVmax 11), gợi ý tổn thương ác tính.", en: "A right upper lobe nodule, 11 × 17 mm, FDG-avid (SUVmax 11), suggesting malignancy." } },
      compose: { q: { vi: "Tóm tắt các tổn thương được ghi nhận trên PET/CT.", en: "Summarize the lesions identified on PET/CT." },
                 a: { vi: "Tổn thương phổi 11 × 17 mm (SUVmax 11) và hạch trung thất 26 × 17 mm (SUVmax 10), đều tăng chuyển hóa FDG.", en: "A pulmonary lesion of 11 × 17 mm (SUVmax 11) and a mediastinal node of 26 × 17 mm (SUVmax 10), both FDG-avid." } }
    }
  },

  /* Section 4 + Table A5 + Table A6: encoders and inputs */
  encoders: {
    xray: { enc: "MedSigLIP", from: "MedGemma", input: "up to 4 images, 448 × 448", intensity: "min-max", tokens: "256 per image" },
    ct:   { enc: "ViT-3D", from: "M3D", input: "one series, 32 × 256 × 256", intensity: "percentile window", tokens: "256" },
    mri:  { enc: "M2FTrans", from: "fuses T1, T2, FLAIR, T1c", input: "4 sequences, 128³ patches", intensity: "z-score in brain mask", tokens: "4,096 per sequence" },
    pet:  { enc: "CT-ViT", from: "ViMed-PET checkpoint", input: "one region, 140 × 480 × 480", intensity: "scaled to [0, 1]", tokens: "1,008" }
  },

  /* Section 4 (Progressive fine-tuning), Table A6, Table A7. train: which blocks learn in each phase */
  phases: [
    { n: 1, name: "Vision pretraining warm-up", data: "Cross-Lingual Alignment set: translated MIMIC-CXR and CT-RATE",
      text: "Encoders pretrained on English text are weakly aligned with Vietnamese. A light contrastive warm-up against PhoBERT embeddings of the translated reports updates only the <b>last layer of the X-ray and CT encoders</b>. MRI and PET/CT stay frozen: no comparable public data exist.",
      train: { enc: ["xray", "ct"], encDepth: "last layer", adapter: false, resampler: false, projector: false, llm: false, lora: false, loss: "contrastive" } },
    { n: 2, name: "Visual domain adaptation", data: "Report Generation training split (in-house)",
      text: "The same contrastive objective on the in-house images and reports, with no task supervision. The <b>last three to four layers of all four encoders</b> adapt to the local scanners; the layers below keep their pretrained features.",
      train: { enc: ["xray", "ct", "mri", "pet"], encDepth: "last 3–4 layers", adapter: false, resampler: false, projector: false, llm: false, lora: false, loss: "contrastive" } },
    { n: 3, name: "Vision-language alignment", data: "Report Generation",
      text: "Encoders and language model are frozen. Only the <b>adapters, the Perceiver resampler, the projector and the modality tags</b> train (lr 1e-4), so that 128 visual tokens land where the language model can read them.",
      train: { enc: [], encDepth: "", adapter: true, resampler: true, projector: true, llm: false, lora: false, loss: "next-token" } },
    { n: 4, name: "Instruction tuning with LoRA", data: "Report Generation + VQA-Select, -Respond, -Compose",
      text: "<b>LoRA</b> (rank 16, α 32) on every attention and MLP projection of Qwen3-4B, trained jointly with the visual interface at a lower learning rate (5e-5 vs 5e-6). Sampling quotas over modalities and tasks stop X-ray, with about twelve times the reports of MRI, from dominating.",
      train: { enc: [], encDepth: "", adapter: true, resampler: true, projector: true, llm: false, lora: true, loss: "next-token" } }
  ],

  /* Section 4, Evaluation Metrics; Section 5. Joint-F test-set averages for the demo markers (Table 4) */
  demoRef: {
    xray: { b4: 16.62, rl: 39.89, bert: 78.18, f1: 48.13 },
    ct:   { b4: 46.06, rl: 63.56, bert: 85.07, f1: 47.69 },
    mri:  { b4: 52.96, rl: 69.30, bert: 90.10, f1: 44.98 },
    pet:  { b4: 53.30, rl: 70.96, bert: 90.14, f1: 57.59 }
  }
};
