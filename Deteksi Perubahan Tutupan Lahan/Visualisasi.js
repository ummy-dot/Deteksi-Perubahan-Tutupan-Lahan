// =========================================================================
// 1. DEKLARASI ASET DAN PALET WARNA
// =========================================================================

// Object to hold asset IDs for Land Use Land Cover (LULC) classification images.
var assets = {
  'Kabupaten Maros': {
    '2019': 'projects/ee-ummyqalzum123/assets/LULC_2019_Maros',
    '2020': 'projects/ee-ummyqalzum123/assets/LULC_2020_Maros',
    '2021': 'projects/ee-ummyqalzum123/assets/LULC_2021_Maros',
    '2022': 'projects/ee-ummyqalzum123/assets/LULC_2022_Maros',
    '2023': 'projects/ee-ummyqalzum123/assets/LULC_2023_Maros'
  },
  'Kabupaten Gowa': {
    '2019': 'projects/ee-ummyqalzum123/assets/LULC_2019_Gowa',
    '2020': 'projects/ee-ummyqalzum123/assets/LULC_2020_Gowa',
    '2021': 'projects/ee-ummyqalzum123/assets/LULC_2021_Gowa',
    '2022': 'projects/ee-ummyqalzum123/assets/LULC_2022_Gowa',
    '2023': 'projects/ee-ummyqalzum123/assets/LULC_2023_Gowa'
  },
  'Kabupaten Takalar': {
    '2019': 'projects/ee-ummyqalzum123/assets/LULC_2019_Takalar',
    '2020': 'projects/ee-ummyqalzum123/assets/LULC_2020_Takalar',
    '2021': 'projects/ee-ummyqalzum123/assets/LULC_2021_Takalar',
    '2022': 'projects/ee-ummyqalzum123/assets/LULC_2022_Takalar',
    '2023': 'projects/ee-ummyqalzum123/assets/LULC_2023_Takalar'
  }
};

// Object to hold asset IDs for area tables per class (for supervised classification).
var areaTables = {
  'Kabupaten Maros': {
    '2019': 'projects/ee-ummyqalzum123/assets/luas_maros_2019',
    '2020': 'projects/ee-ummyqalzum123/assets/luas_maros_2020',
    '2021': 'projects/ee-ummyqalzum123/assets/luas_maros_2021',
    '2022': 'projects/ee-ummyqalzum123/assets/luas_maros_2022',
    '2023': 'projects/ee-ummyqalzum123/assets/luas_maros_2023'
  },
  'Kabupaten Gowa': {
    '2019': 'projects/ee-ummyqalzum123/assets/luas_gowa_2019',
    '2020': 'projects/ee-ummyqalzum123/assets/luas_gowa_2020',
    '2021': 'projects/ee-ummyqalzum123/assets/luas_gowa_2021',
    '2022': 'projects/ee-ummyqalzum123/assets/luas_gowa_2022',
    '2023': 'projects/ee-ummyqalzum123/assets/luas_gowa_2023'
  },
  'Kabupaten Takalar': {
    '2019': 'projects/ee-ummyqalzum123/assets/luas_takalar_2019',
    '2020': 'projects/ee-ummyqalzum123/assets/luas_takalar_2020',
    '2021': 'projects/ee-ummyqalzum123/assets/luas_takalar_2021',
    '2022': 'projects/ee-ummyqalzum123/assets/luas_takalar_2022',
    '2023': 'projects/ee-ummyqalzum123/assets/luas_takalar_2023'
  }
};

// Object to hold asset IDs for change detection images.
var changeAssets = {
  'Kabupaten Maros': {
    '2019-2020': 'projects/ee-ummyqalzum123/assets/change_2019-2020_Maros',
    '2020-2021': 'projects/ee-ummyqalzum123/assets/change_2020-2021_Maros',
    '2021-2022': 'projects/ee-ummyqalzum123/assets/change_2021-2022_Maros',
    '2022-2023': 'projects/ee-ummyqalzum123/assets/change_2022-2023_Maros'
  },
  'Kabupaten Gowa': {
    '2019-2020': 'projects/ee-ummyqalzum123/assets/change_2019-2020_Gowa',
    '2020-2021': 'projects/ee-ummyqalzum123/assets/change_2020-2021_Gowa',
    '2021-2022': 'projects/ee-ummyqalzum123/assets/change_2021-2022_Gowa',
    '2022-2023': 'projects/ee-ummyqalzum123/assets/change_2022-2023_Gowa'
  },
  'Kabupaten Takalar': {
    '2019-2020': 'projects/ee-ummyqalzum123/assets/change_2019-2020_Takalar',
    '2020-2021': 'projects/ee-ummyqalzum123/assets/change_2020-2021_Takalar',
    '2021-2022': 'projects/ee-ummyqalzum123/assets/change_2021-2022_Takalar',
    '2022-2023': 'projects/ee-ummyqalzum123/assets/change_2022-2023_Takalar'
  }
};

// Object to hold asset IDs for change detection tables.
var changeTableAssets = {
  'Kabupaten Maros': {
    '2019-2020': 'projects/ee-ummyqalzum123/assets/change_table_2019-2020_maros',
    '2020-2021': 'projects/ee-ummyqalzum123/assets/change_table_2020-2021_maros',
    '2021-2022': 'projects/ee-ummyqalzum123/assets/change_table_2021-2022_maros',
    '2022-2023': 'projects/ee-ummyqalzum123/assets/change_table_2022-2023_maros'
  },
  'Kabupaten Gowa': {
    '2019-2020': 'projects/ee-ummyqalzum123/assets/change_table_2019-2020_gowa',
    '2020-2021': 'projects/ee-ummyqalzum123/assets/change_table_2020-2021_gowa',
    '2021-2022': 'projects/ee-ummyqalzum123/assets/change_table_2021-2022_gowa',
    '2022-2023': 'projects/ee-ummyqalzum123/assets/change_table_2022-2023_gowa'
  },
  'Kabupaten Takalar': {
    '2019-2020': 'projects/ee-ummyqalzum123/assets/change_table_2019-2020_takalar',
    '2020-2021': 'projects/ee-ummyqalzum123/assets/change_table_2020-2021_takalar',
    '2021-2022': 'projects/ee-ummyqalzum123/assets/change_table_2021-2022_takalar',
    '2022-2023': 'projects/ee-ummyqalzum123/assets/change_table_2022-2023_takalar'
  }
};

// Color palette for LULC classification.
var classPalette = [
  '#FFD700', // Pertanian (1)
  '#800000', // Lahan Terbangun (2)
  '#8B4513', // Lahan Terbuka (3)
  '#000080', // Badan Air (4)
  '#006400', // Vegetasi (5)
  '#800080'  // Tambak (6)
];

// Visualization parameters for LULC images.
var vizParams = {
  min: 1, 
  max: 6,
  palette: classPalette,
  opacity: 0.7
};

// Class names corresponding to the LULC palette.
var classNames = [
  'Pertanian',
  'Lahan Terbangun',
  'Lahan Terbuka',
  'Badan Air',
  'Vegetasi',
  'Tambak'
];

// Palettes for change detection.
// Palette for "Stable" condition
var stabilPalette = [
  '#FFD700', // Pertanian
  '#800000', // Lahan Terbangun
  '#8B4513', // Lahan Terbuka
  '#000080', // Badan Air
  '#006400', // Vegetasi
  '#800080'  // Tambak
];

// Palette for "Changed" condition
var berubahPalette = [
  '#FFFF00', // Pertanian
  '#F08080', // Lahan Terbangun
  '#E6D0B4', // Lahan Terbuka
  '#ADD8E6', // Badan Air
  '#90EE90', // Vegetasi
  '#DDA0DD'  // Tambak
];

// Combined palette for map visualization (Stable vs. Changed).
var changeVizParams = {
  min: 0,
  max: 1,
  palette: ['#4fc537', '#c71607'], // Green for Stable, Red for Changed
  opacity: 0.5
};
var changeClassNames = ['Stabil', 'Berubah'];

// =========================================================================
// 2. LAYOUT APLIKASI DAN WIDGET UTAMA
// =========================================================================

var title = ui.Label('Sistem Informasi Perubahan Tutupan Lahan di Sulawesi Selatan');
title.style().set({
  position: 'top-center',
  stretch: 'horizontal',
  textAlign: 'center',
  fontWeight: 'bold',
  fontSize: '30px',
  color: 'white',
  backgroundColor: '383838',
  padding: '15px'
});
Map.add(title);

var infoPanel = ui.Panel();
infoPanel.style().set({
  width: '380px',
  position: 'top-left',
  padding: '10px',
  maxHeight: '58%',
  whiteSpace: 'normal'
});

var panelTitle = ui.Label('Peta Perubahan Tutupan Lahan di Sulawesi Selatan 2019-2023');
panelTitle.style().set({
  fontWeight: 'bold',
  fontSize: '20px',
  textAlign: 'center',
  margin: '0 0 10px 0'
});
infoPanel.add(panelTitle);

var description = ui.Label(
  'Peta perubahan tutupan lahan hasil klasifikasi Random Forest, kemudian dilakukan change detection untuk melihat tren perubahannya.'
);
description.style().set('whiteSpace', 'wrap');
infoPanel.add(description);

var keywords = ui.Label('Kata Kunci : LULC, Supervised Classification, Random Forest, Change Detection, Multitemporal');
keywords.style().set('fontSize', '13px');
infoPanel.add(keywords);

var author = ui.Label('Oleh : Ummy Qalzum SR, mail.ummyqalzum123@gmail.com');
author.style().set('fontSize', '13px');
infoPanel.add(author);

var university = ui.Label('Prodi Teknik Komputer dan Jaringan, Politeknik Negeri Ujung Pandang');
university.style().set('fontSize', '13px');
infoPanel.add(university);

var dropdownLabel = ui.Label('Pilih Area:');
dropdownLabel.style().set('fontWeight', 'bold');
infoPanel.add(dropdownLabel);

var areas = ['Kabupaten Maros', 'Kabupaten Gowa', 'Kabupaten Takalar'];
var dropdown = ui.Select({
  items: areas,
  placeholder: 'Pilih Kabupaten'
});
infoPanel.add(dropdown);

var viewTypeLabel = ui.Label('Pilih Jenis Tampilan Citra:');
viewTypeLabel.style().set({ fontWeight: 'bold', shown: false });
infoPanel.add(viewTypeLabel);

var viewTypeSelect = ui.Select({
  items: ['Supervised Classification', 'Deteksi Perubahan'],
  placeholder: 'Pilih jenis tampilan',
  style: { shown: false }
});
infoPanel.add(viewTypeSelect);

var yearLabel = ui.Label('Pilih Tahun:');
yearLabel.style().set({ fontWeight: 'bold', shown: false });
infoPanel.add(yearLabel);

var yearSelect = ui.Select({
  placeholder: 'Pilih tahun',
  style: { shown: false }
});
infoPanel.add(yearSelect);

// =========================================================================
// 3. LOGIKA UNTUK WIDGET DAN FUNGSI GRAFIK
// =========================================================================
var supervisedYears = ['2019', '2020', '2021', '2022', '2023'];
var changeDetectionYears = ['2019-2020', '2020-2021', '2021-2022', '2022-2023'];

var updateYearDropdown = function(viewType) {
  yearLabel.style().set('shown', true);
  yearSelect.style().set('shown', true);
  
  if (viewType === 'Supervised Classification') {
    yearSelect.items().reset(supervisedYears);
  } else if (viewType === 'Deteksi Perubahan') {
    yearSelect.items().reset(changeDetectionYears);
  } else {
    yearLabel.style().set('shown', false);
    yearSelect.style().set('shown', false);
    yearSelect.items().reset();
  }
  
  yearSelect.setPlaceholder('Pilih tahun');
  yearSelect.setValue(null);
  Map.layers().reset();
  legendPanel.style().set('shown', false);
  changeLegendPanel.style().set('shown', false);
  chartPanel.style().set('shown', false);
};

dropdown.onChange(function(value) {
  viewTypeLabel.style().set('shown', true);
  viewTypeSelect.style().set('shown', true);
  updateYearDropdown(viewTypeSelect.getValue());
});

viewTypeSelect.onChange(function(value) {
  updateYearDropdown(value);
});


// --- FUNGSI GRAFIK TUTUPAN LAHAN PER KELAS ---
var displayChart = function(selectedKabupaten, selectedYear) {
  chartPanel.clear();

  var assetId = areaTables[selectedKabupaten][selectedYear];
  var areaData = ee.FeatureCollection(assetId).sort('Kode_Kelas');

  var features = areaData.toList(areaData.size()).getInfo();

  var chartData = [
    ['Kelas Tutupan Lahan', 'Luas (ha)', { role: 'style' }]
  ];
  features.forEach(function(f) {
    var kelas = f.properties.Nama_Kelas;
    var luas = f.properties.Luas_ha;
    var kode = f.properties.Kode_Kelas;

    var color = classPalette[kode - 1];  
    chartData.push([kelas, luas, 'color: ' + color]);
  });

  var chart = ui.Chart(chartData)
    .setChartType('ColumnChart')
    .setOptions({
      title: 'Luas Tutupan Lahan ' + selectedKabupaten + ' (' + selectedYear + ')',
      titleTextStyle: { fontSize: 11, bold: true, color: 'black' },
      vAxis: { title: 'Luas (ha)', format: 'short', titleTextStyle: { bold: true, fontSize: 10 }, textStyle: { fontSize: 10 } },
      hAxis: { title: 'Kelas Tutupan Lahan', slantedText: true, slantedTextAngle: 45, titleTextStyle: { bold: true, fontSize: 10 }, textStyle: { fontSize: 10 } },
      legend: { position: 'none' },
      chartArea: { left: 50, width: '75%', height: '70%' },
      bar: { groupWidth: '60%' }
    });
  chartPanel.add(chart);
  chartPanel.style().set('shown', true);
};

// --- FUNGSI GRAFIK DETEKSI PERUBAHAN (DIPERBAIKI) ---
// This function is optimized to use a single getInfo() call.
var displayChangeChart = function(selectedKabupaten, selectedYear) {
  chartPanel.clear();

  // Show a loading indicator.
  chartPanel.add(ui.Label('Memuat data grafik...', { textAlign: 'center', margin: '20px' }));
  chartPanel.style().set('shown', true);
  
  var assetId = changeTableAssets[selectedKabupaten][selectedYear];
  var changeTable = ee.FeatureCollection(assetId);
  
  // Define the list of class names in Earth Engine.
  var eeClassNames = ee.List(classNames);
  
  // Map over the class names to perform the calculations on the server side.
  var chartDataList = eeClassNames.map(function(kelas) {
    var stabilLuas = changeTable.filter(ee.Filter.and(
      ee.Filter.eq('Dari_Kelas', kelas),
      ee.Filter.eq('is_stable', 1)
    )).aggregate_sum('Luas_ha');
  
    var berubahLuas = changeTable.filter(ee.Filter.and(
      ee.Filter.eq('Dari_Kelas', kelas),
      ee.Filter.eq('is_stable', 0)
    )).aggregate_sum('Luas_ha');
    
    return ee.List([kelas, stabilLuas, berubahLuas]);
  });
  
  // Make a single getInfo() call to fetch all the computed data at once.
  chartDataList.getInfo(function(data) {
    // Clear the loading indicator and prepare the chart.
    chartPanel.clear();
    
    var chartData = [
      ['Kelas Tutupan Lahan', 'Stabil', { role: 'style' }, 'Berubah', { role: 'style' }]
    ];
    
    data.forEach(function(row, index) {
      var kelas = row[0];
      var stabilLuas = row[1] || 0; // Use 0 for null values
      var berubahLuas = row[2] || 0;
      
      chartData.push([
        kelas,
        stabilLuas,
        'color: ' + stabilPalette[index],
        berubahLuas,
        'color: ' + berubahPalette[index]
      ]);
    });
  
    var chart = ui.Chart(chartData)
      .setChartType('ColumnChart')
      .setOptions({
        title: 'Grafik Perubahan ' + selectedKabupaten + ' (' + selectedYear + ')',
        titleTextStyle: { fontSize: 11, bold: true, color: 'black' },
        hAxis: {
          title: 'Kelas Tutupan Lahan',
          slantedText: true,
          slantedTextAngle: 45,
          titleTextStyle: { bold: true, fontSize: 10 },
          textStyle: { fontSize: 10 }
        },
        vAxis: {
          title: 'Luas (ha)',
          titleTextStyle: { bold: true, fontSize: 10 },
          textStyle: { fontSize: 10 }
        },
        isStacked: false,
        bar: { groupWidth: '75%' },
        legend: { position: 'none' },
        chartArea: { left: 50, width: '75%', height: '70%' }
      });
    
    chartPanel.add(chart);
  });
};


// =========================================================================
// 4. LOGIKA UTAMA: MENAMPILKAN CITRA & GRAFIK (DIUBAH)
// =========================================================================
yearSelect.onChange(function(value) {
  var selectedKabupaten = dropdown.getValue();
  var selectedViewType = viewTypeSelect.getValue();
  var selectedYear = value;

  if (!selectedKabupaten || !selectedViewType || !selectedYear) {
    Map.layers().reset();
    legendPanel.style().set('shown', false);
    changeLegendPanel.style().set('shown', false);
    chartPanel.style().set('shown', false);
    return;
  }
  Map.layers().reset();

  if (selectedViewType === 'Supervised Classification') {
    var assetId = assets[selectedKabupaten][selectedYear];
    var classifiedImage = ee.Image(assetId);
    Map.addLayer(classifiedImage, vizParams, selectedKabupaten + ' - ' + selectedYear);
    Map.centerObject(classifiedImage.geometry(), 10);
    legendPanel.style().set('shown', true);
    changeLegendPanel.style().set('shown', false);
    displayChart(selectedKabupaten, selectedYear);
  } else if (selectedViewType === 'Deteksi Perubahan') {
    // ---- LOGIKA BARU UNTUK DETEKSI PERUBAHAN ----
    
    // Split the year string (e.g., "2019-2020")
    var years = selectedYear.split('-');
    var startYear = years[0];
    var endYear = years[1];

    // Load the final LULC image
    var lulcEnd = ee.Image(assets[selectedKabupaten][endYear]);

    // Load the binary change image
    var changeImage = ee.Image(changeAssets[selectedKabupaten][selectedYear]);
    
    // Create two new layers based on the change image mask
    var stableAreas = lulcEnd.updateMask(changeImage.eq(0)); // Mask where no change occurred
    var changedAreas = lulcEnd.updateMask(changeImage.eq(1)); // Mask where change occurred

    // Add layers to the map with their respective palettes
    Map.addLayer(stableAreas, {min: 1, max: 6, palette: stabilPalette, opacity: 0.7}, 'Stabil ' + selectedKabupaten + ' (' + selectedYear + ')');
    Map.addLayer(changedAreas, {min: 1, max: 6, palette: berubahPalette, opacity: 0.7}, 'Berubah ' + selectedKabupaten + ' (' + selectedYear + ')');
    
    Map.centerObject(lulcEnd.geometry(), 10);
    
    // Tampilkan panel legenda perubahan
    changeLegendPanel.style().set('shown', true);
    legendPanel.style().set('shown', false);
    stabilContent.style().set('shown', true); // Show stable content by default
    berubahContent.style().set('shown', false);
    
    displayChangeChart(selectedKabupaten, selectedYear);
    // ---------------------------------------------
  }
});

// =========================================================================
// 5. LEGENDA & PANEL
// =========================================================================
var makeLegendItem = function(color, name) {
  var colorBox = ui.Panel({
    style: { backgroundColor: color, padding: '8px', margin: '0 8px 0 0', border: '1px solid black' }
  });
  var label = ui.Label(name, { margin: '0 0 4px 0', fontSize: '13px' });
  return ui.Panel({ widgets: [colorBox, label], layout: ui.Panel.Layout.Flow('horizontal') });
};

// Legenda untuk klasifikasi tutupan lahan
var legendPanel = ui.Panel({
  style: { position: 'bottom-right', padding: '8px 15px', backgroundColor: 'white', border: '1px solid black', shown: false }
});
legendPanel.add(ui.Label('Legenda Tutupan Lahan', { fontWeight: 'bold', fontSize: '15px', margin: '0 0 4px 0' }));
for (var i = 0; i < classPalette.length; i++) {
  legendPanel.add(makeLegendItem(classPalette[i], classNames[i]));
}

// =========================================================================
// LEGENDA UNTUK DETEKSI PERUBAHAN (DALAM SATU PANEL DENGAN TOMBOL)
// =========================================================================

// Panel utama untuk legenda perubahan
var changeLegendPanel = ui.Panel({
  style: { position: 'bottom-right', padding: '8px 15px', backgroundColor: 'white', border: '1px solid black', shown: false }
});
changeLegendPanel.add(ui.Label('Legenda Perubahan Tutupan Lahan', { fontWeight: 'bold', fontSize: '15px', margin: '0 0 4px 0' }));

// Kontainer untuk tombol navigasi
var buttonPanel = ui.Panel({
  layout: ui.Panel.Layout.flow('horizontal'),
  style: { padding: '4px', margin: '0 0 8px 0' }
});

var stabilButton = ui.Button({
  label: 'Stabil',
  style: { stretch: 'horizontal', backgroundColor: 'lightblue', fontWeight: 'bold' }
});
var berubahButton = ui.Button({
  label: 'Berubah',
  style: { stretch: 'horizontal' }
});
buttonPanel.add(stabilButton);
changeLegendPanel.add(buttonPanel);
buttonPanel.add(berubahButton);

// Konten untuk legenda "Stabil"
var stabilContent = ui.Panel({
  style: { margin: '0' }
});
for (var i = 0; i < classNames.length; i++) {
  stabilContent.add(makeLegendItem(stabilPalette[i], classNames[i]));
}
changeLegendPanel.add(stabilContent);

// Konten untuk legenda "Berubah"
var berubahContent = ui.Panel({
  style: { shown: false, margin: '0' } // Sembunyikan secara default
});
for (var i = 0; i < classNames.length; i++) {
  berubahContent.add(makeLegendItem(berubahPalette[i], classNames[i]));
}
changeLegendPanel.add(berubahContent);


// Logika untuk tombol "slide" legenda
stabilButton.onClick(function() {
  stabilContent.style().set('shown', true);
  berubahContent.style().set('shown', false);
  stabilButton.style().set('backgroundColor', 'lightblue');
  berubahButton.style().set('backgroundColor', 'white');
});

berubahButton.onClick(function() {
  stabilContent.style().set('shown', false);
  berubahContent.style().set('shown', true);
  stabilButton.style().set('backgroundColor', 'white');
  berubahButton.style().set('backgroundColor', 'lightblue');
});


var chartPanel = ui.Panel({
  style: { position: 'top-right', padding: '10px', backgroundColor: 'white', border: '1px solid black', width: '380px', shown: false }
});

Map.add(infoPanel);
Map.add(legendPanel);
Map.add(changeLegendPanel);
Map.add(chartPanel);
