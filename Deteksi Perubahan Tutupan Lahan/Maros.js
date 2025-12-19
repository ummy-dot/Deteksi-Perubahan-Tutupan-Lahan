//==================================================
// 🗺️ Tahap 1: Data Awal (Akuisisi & Pra-pemrosesan)
//==================================================

// 1. Menentukan Batas Administrasi Wilayah (AoI - Area of Interest)
// Kode ini mengambil batas wilayah Kabupaten Maros dari database GEE.
var maros = ee.FeatureCollection("FAO/GAUL/2015/level2") 
  // Menyaring (filter) data untuk mencari negara Indonesia.
  .filter(ee.Filter.eq('ADM0_NAME', 'Indonesia')) 
  // Menyaring lebih spesifik untuk mencari kabupaten bernama 'Maros'.
  .filter(ee.Filter.eq('ADM2_NAME', 'Maros')); 

// Mengambil geometri (bentuk batas) dari Kabupaten Maros.
var aoi = maros.geometry(); 
// Memfokuskan tampilan peta di GEE ke area Maros.
Map.centerObject(aoi, 10); 

//==================================================
// ☁️ Fungsi untuk membersihkan citra dari awan dan gangguan
//==================================================
function maskS2cloudsSCL(image) { 
  // Memilih band "SCL" (Scene Classification) yang berisi informasi jenis piksel.
  var scl = image.select('SCL'); 
  // Membuat mask (penutup) untuk menghilangkan piksel yang tidak diinginkan.
  // 0-3, 7-11 adalah kode untuk awan, bayangan, atau piksel yang bermasalah.
  var valid = scl.neq(0)    // Bukan data
    .and(scl.neq(1))        // Bukan piksel jenuh/rusak
    .and(scl.neq(2))        // Bukan piksel area gelap
    .and(scl.neq(3))        // Bukan bayangan awan
    .and(scl.neq(7))        // Bukan piksel yang tidak terklasifikasi
    .and(scl.neq(8))        // Bukan awan (medium)
    .and(scl.neq(9))        // Bukan awan (tinggi)
    .and(scl.neq(10))       // Bukan awan cirrus tipis
    .and(scl.neq(11));      // Bukan salju/es

  // Menerapkan mask dan mengubah nilai piksel dari 0-10000 menjadi 0-1 untuk mempermudah perhitungan.
  return image.updateMask(valid).divide(10000); 
} 

//========================================================================
// 🔬 Fungsi untuk membuat indeks dan memilih band yang relevan
//========================================================================
function selectBands(image) { 
  // Menghitung indeks NDVI (Vegetasi) dari band B8 (NIR) dan B4 (RED).
  var ndvi = image 
    .expression("(NIR - RED) / (NIR + RED)", { 
      NIR: image.select("B8"), 
      RED: image.select("B4"), 
    }) 
    .rename("NDVI"); 

  // Menghitung indeks NDBI (Lahan Terbangun) dari band B11 (SWIR) dan B8 (NIR).
  var ndbi = image 
    .expression("(SWIR - NIR) / (SWIR + NIR)", { 
      NIR: image.select("B8"), 
      SWIR: image.select("B11"), 
    }) 
    .rename("NDBI"); 

  // Menghitung indeks MNDWI (Badan Air) dari band B3 (GREEN) dan B11 (SWIR1).
  var mndwi = image 
    .expression("(GREEN - SWIR1) / (GREEN + SWIR1)", { 
      GREEN: image.select("B3"), 
      SWIR1: image.select("B11"), 
    }) 
    .rename("MNDWI"); 

  // Menghitung indeks NDSLI (Lahan Terbuka/Kosong) dari band B4 (RED) dan B11 (SWIR1).
  var ndsli = image 
    .expression("(RED - SWIR1) / (RED + SWIR1)", { 
      RED: image.select("B4"), 
      SWIR1: image.select("B11"), 
    }) 
    .rename("NDSLI"); 

  // Menambahkan semua indeks baru ke dalam citra asli.
  image = image.addBands(ee.Image([ndvi, mndwi, ndbi, ndsli])); 
  
  // Memilih band dan indeks yang akan digunakan untuk klasifikasi.
  var bands = ["B2", "B3", "B4", "B8", "B11", "B12", "NDVI", "MNDWI", "NDBI", "NDSLI"]; 
  return image.select(bands); 
} 

// 2. Proses Utama: Menggabungkan dan mengolah semua citra
// Mengambil semua citra Sentinel-2 (SR = Surface Reflectance)
var imagery = ee.ImageCollection("COPERNICUS/S2_SR_HARMONIZED") 
  // Menyaring citra berdasarkan rentang waktu 2023.
  .filterDate("2023-01-01", "2023-12-31") 
  // Menyaring citra dengan persentase awan kurang dari 20%.
  .filter(ee.Filter.lt("CLOUDY_PIXEL_PERCENTAGE", 20)) 
  // Membatasi area citra hanya pada wilayah Maros.
  .filterBounds(aoi) 
  // Menerapkan fungsi mask awan pada setiap citra.
  .map(maskS2cloudsSCL) 
  // Menerapkan fungsi pembuatan indeks pada setiap citra.
  .map(selectBands)  
  // Memotong (clip) setiap citra ke batas Maros.
  .map(function(img) { 
    return img.clip(aoi); 
  }) 
  // Menggabungkan semua citra menjadi satu citra komposit median.
  .median() 
  // Memotong citra komposit terakhir ke batas Maros.
  .clip(aoi); 

// Mencetak informasi citra akhir ke konsol GEE.
print(imagery); 

// Menentukan parameter visualisasi (komposisi warna RGB).
var rgb_viz = { 
  bands: ['B4', 'B3', 'B2'], // Menggunakan band Merah, Hijau, Biru.
  min: 0, 
  max: 0.3,   
  gamma: 1.2 
}; 
// Menampilkan citra komposit di peta GEE.
Map.addLayer(imagery, rgb_viz, "dataset_rgbviz", true); 

//==================================================
// 🧠 Tahap 2: Pembuatan Model Klasifikasi (Machine Learning)
//==================================================

// 3. Menggabungkan data sampel dari berbagai kelas
// Menggabungkan semua FeatureCollection (Pertanian, Lahan_Terbangun, dll)
// yang berisi titik-titik sampel yang sudah Anda buat secara manual.
var sample = Pertanian 
  .merge(Lahan_Terbangun) 
  .merge(Lahan_Terbuka) 
  .merge(Badan_Air) 
  .merge(Vegetasi) 
  .merge(Tambak) 
  .randomColumn(); // Menambahkan kolom acak untuk membagi data.

// 4. Membagi data sampel menjadi data latih dan data uji
var train = sample.filter(ee.Filter.lte("random", 0.7)); // 70% untuk melatih model.
var test = sample.filter(ee.Filter.gt("random", 0.7)); // 30% untuk menguji akurasi model.

// 5. Ekstraksi nilai piksel dari citra ke data sampel
var trainSample = imagery.sampleRegions({ 
  collection: train, 
  scale: 10, 
  properties: ["class"], // Mengambil nilai band dan indeks untuk setiap titik sampel.
  tileScale: 16
}); 
var testSample = imagery.sampleRegions({ 
  collection: test, 
  scale: 10, 
  properties: ["class"], 
  tileScale: 16
}); 

// 6. Melatih model Random Forest
// Mendefinisikan model Random Forest dengan 50 pohon keputusan.
var rf_model = ee.Classifier.smileRandomForest(50).train( 
  trainSample, 
  "class", // Kolom yang berisi label kelas.
  imagery.bandNames() // Menggunakan semua band dan indeks sebagai input.
); 

//==================================================
// 📈 Tahap 3: Evaluasi Model
//==================================================

// Mengklasifikasikan data uji untuk mengukur akurasi model.
var cm = testSample 
  .classify(rf_model, "predict") 
  .errorMatrix("class", "predict"); 
// Mencetak hasil akurasi, dan nilai Kappa.
print("Accuracy", cm.accuracy(), "Kappa", cm.kappa()); 

//==================================================
// 💾 Tahap 4: Klasifikasi dan Penyimpanan Hasil
//==================================================

// Mengklasifikasikan seluruh citra Maros menggunakan model yang telah dilatih.
var lulc = imagery.classify(rf_model, "LULC").toByte(); 

// Menyimpan hasil peta LULC sebagai 'Asset' di GEE Cloud.
Export.image.toAsset({ 
  image: lulc, 
  description: 'LULC_2023_Maros', 
  assetId: 'projects/ee-ummyqalzum123/assets/LULC_2023_Maros', 
  region: aoi, 
  scale: 10, 
  crs: 'EPSG:4326', 
  maxPixels: 1e13 
});
