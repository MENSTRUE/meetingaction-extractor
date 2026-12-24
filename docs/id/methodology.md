# Metodologi & Pipeline

## 1. Pemetaan Label & Pembersihan
* 3 kelas target: `0: other`, `1: decision`, `2: action_item`.
* Baris `< 6` karakter dibuang, spasi dirapikan (`clean_sentence`). Pembatasan `other` (`max_other_per_split`) menjaga pelatihan seimbang tanpa membuang satu pun `action_item` atau `decision`.

## 2. Ekstraksi Fitur (Zero-Leakage)
* `TfidfVectorizer(max_features=25000, ngram_range=(1, 2), sublinear_tf=True, min_df=2)` -> dimensi aktual `9.630`, di-`fit` **hanya pada `train`**.
* `TruncatedSVD(n_components=192, random_state=42)` di-`fit` **hanya pada TF-IDF `train`**.

## 3. Arsitektur Champion (`MeetingMLP`) & Ekspor ONNX
* `Linear(192->256) -> BatchNorm1d -> SiLU -> Dropout(0.30) -> Linear(256->128) -> BatchNorm1d -> SiLU -> Dropout(0.20) -> Linear(128->3)`.
* Dilatih 18 epoch dengan `AdamW(lr=1.5e-3, weight_decay=1e-4)` dan `CrossEntropyLoss` berbobot invers frekuensi kelas.
* Diekspor ke `models/meeting_action_extractor.onnx` (`ir_version=10`, `opset=17`, `dynamo=False`) dan divalidasi di `onnxruntime` CPU.

## 4. Rule-Based Span Extractor (`backend/app/inference/extractor.py`)
* **Speaker Parser:** Memisahkan pola `Nama: isi kalimat`.
* **Owner Extractor (khusus `action_item`):** Mendeteksi mention `@user`, pola `<Nama> will/to/should`, atau merujuk ke `speaker` jika menggunakan kata ganti orang pertama (*I will*, *I'll*, *let me*).
* **Deadline Extractor (`action_item` & `decision`):** Regex temporal (*by Friday*, *by end of day*, *next week*, *before tomorrow*, *today*, *EOD/EOW*).
