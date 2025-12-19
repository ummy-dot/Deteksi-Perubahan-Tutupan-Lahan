
var takalar = ee.FeatureCollection("FAO/GAUL/2015/level2")
  .filter(ee.Filter.eq('ADM0_NAME', 'Indonesia'))
  .filter(ee.Filter.eq('ADM2_NAME', 'Takalar'));

var aoi = takalar.geometry();
Map.centerObject(aoi, 10);

//==================================================
// Filter Cloud S2
//==================================================
function maskS2cloudsSCL(image) {
  var scl = image.select('SCL');
  var valid = scl.neq(0)   // No data
    .and(scl.neq(1))       // Saturated/defective
    .and(scl.neq(2))       // Dark area pixels
    .and(scl.neq(3))       // Cloud shadow
    .and(scl.neq(7))       // Unclassified
    .and(scl.neq(8))       // Cloud (med)
    .and(scl.neq(9))       // Cloud (high)
    .and(scl.neq(10))      // Thin cirrus
    .and(scl.neq(11));     // Snow/ice

  return image.updateMask(valid).divide(10000);
}

//========================================================================
// function to select the required bands and add NDBI, NDVI, MNDWI indices
//========================================================================
function selectBands(image) {
  var ndvi = image
    .expression("(NIR - RED) / (NIR + RED + 1e-6)", {
      NIR: image.select("B8"),
      RED: image.select("B4"),
    })
    .rename("NDVI");

  var ndbi = image
    .expression("(SWIR - NIR) / (SWIR + NIR + 1e-6)", {
      NIR: image.select("B8"),
      SWIR: image.select("B11"),
    })
    .rename("NDBI");

  var mndwi = image
    .expression("(GREEN - SWIR1) / (GREEN + SWIR1 + 1e-6)", {
      GREEN: image.select("B3"),
      SWIR1: image.select("B11"),
    })
    .rename("MNDWI");

  var ndsli = image
    .expression("(RED - SWIR1) / (RED + SWIR1 + 1e-6)", {
      RED: image.select("B4"),
      SWIR1: image.select("B11"),
    })
    .rename("NDSLI");

  // Add indices first before band selection
  image = image.addBands(ee.Image([ndvi, mndwi, ndbi, ndsli]));
  
  // Then select all needed bands
  var bands = ["B2", "B3", "B4", "B8", "B11", "B12", "NDVI", "MNDWI", "NDBI", "NDSLI"];
  return image.select(bands);
}

// Main processing
var imagery = ee.ImageCollection("COPERNICUS/S2_SR")
  .filterDate("2022-01-01", "2022-12-31")
  .filter(ee.Filter.lt("CLOUDY_PIXEL_PERCENTAGE", 20))
  .filterBounds(aoi)
  .filter(ee.Filter.listContains('system:band_names', 'SCL'))
  .map(maskS2cloudsSCL)
  .map(selectBands)  // Apply band selection before compositing
  .map(function(img) {
    return img.clip(aoi);
  })
  .median()
  .clip(aoi);

print(imagery);

// Visualize
var rgb_viz = {
  bands: ['B4', 'B3', 'B2'],
  min: 0,
  max: 0.3,  
  gamma: 1.2
};
Map.addLayer(imagery, rgb_viz, "dataset_rgbviz", true);
Map.setOptions('SATELLITE');

//===================================================
// Machine Learning Model
//===================================================
//merge samples
var sample = Pertanian
  .merge(Lahan_Terbangun)
  .merge(Lahan_Terbuka)
  .merge(Badan_Air)
  .merge(Vegetasi)
  .merge(Tambak)
  .randomColumn();

// split train and test
var train = sample.filter(ee.Filter.lte("random", 0.7));
var test = sample.filter(ee.Filter.gt("random", 0.7));

// Extract image values
var trainSample = imagery.sampleRegions({
  collection: train,
  scale: 10,
  properties: ["class"],
});
var testSample = imagery.sampleRegions({
  collection: test,
  scale: 10,
  properties: ["class"],
});

// Legend dict
var legend = {
  LULC_class_values: [1, 2, 3, 4, 5, 6],
  // 'LULC_class_palette': ['#f2f222', '#c71607', '#5b5c59', '#1849b2', '#4fc537', '#bf04c2'],
  LULC_class_palette: [
    '#f2f222', '#c71607', '#5b5c59', '#1849b2', '#4fc537', '#bf04c2',
  ],
};

// Train rf model
var rf_model = ee.Classifier.smileRandomForest(50).train(
  trainSample,
  "class",
  imagery.bandNames()
);

// 5. Accuracy test
var cm = testSample
  .classify(rf_model, "predict")
  .errorMatrix("class", "predict");
print("Confusion matrix", cm, "Accuracy", cm.accuracy(), "Kappa", cm.kappa());

var lulc = imagery.classify(rf_model, "LULC").toByte().set(legend);
var vis = {
  min: 1,
  max: 6,
  palette: legend.LULC_class_palette
};
Map.addLayer(lulc, vis, "LULC (colored)", true);

Export.image.toAsset({
  image: lulc,
  description: 'LULC_2023_Takalar',
  assetId: 'projects/ee-ummyqalzum123/assets/LULC_2023_Takalar',
  region: aoi,
  scale: 10,
  crs: 'EPSG:4326',
  maxPixels: 1e13
});


