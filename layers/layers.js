var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'исследуемая территория',
                interactive: true,
                title: '<img src="styles/legend/_1.png" /> исследуемая территория'
            });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__2, 
                style: style__2,
                popuplayertitle: 'Каштаны',
                interactive: true,
    title: 'Каштаны<br />\
    <img src="styles/legend/_2_0.png" /> 2<br />\
    <img src="styles/legend/_2_1.png" /> 3<br />\
    <img src="styles/legend/_2_2.png" /> 4<br />\
    <img src="styles/legend/_2_3.png" /> 5<br />\
    <img src="styles/legend/_2_4.png" /> 6<br />\
    <img src="styles/legend/_2_5.png" /> 7<br />\
    <img src="styles/legend/_2_6.png" /> <br />' });
var format_photo_3 = new ol.format.GeoJSON();
var features_photo_3 = format_photo_3.readFeatures(json_photo_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_photo_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_photo_3.addFeatures(features_photo_3);
var lyr_photo_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_photo_3, 
                style: style_photo_3,
                popuplayertitle: 'photo',
                interactive: false,
    title: 'photo<br />\
    <img src="styles/legend/photo_3_0.png" /> <br />\
    <img src="styles/legend/photo_3_1.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr__1.setVisible(true);lyr__2.setVisible(true);lyr_photo_3.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr__1,lyr__2,lyr_photo_3];
lyr__1.set('fieldAliases', {'id': 'id', 'name': 'name', 'S': 'S', 'S1': 'S1', });
lyr__2.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'Comment': 'Comment', 'Territoria': 'Territoria', 'Microryon': 'Microryon', 'B_26_09': 'B_26_09', 'B_29_09': 'B_29_09', 'B_30_09': 'B_30_09', 'B_01_10': 'B_01_10', 'B_02_10': 'B_02_10', 'B_03_10': 'B_03_10', 'B_05_10': 'B_05_10', 'B_04_10': 'B_04_10', 'B_15_10': 'B_15_10', 'Bal': 'Bal', });
lyr_photo_3.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'Name': 'Name', 'Date': 'Date', 'Time': 'Time', 'Lon': 'Lon', 'Lat': 'Lat', 'Altitude': 'Altitude', 'North': 'North', 'Azimuth': 'Azimuth', 'Cam. Maker': 'Cam. Maker', 'Cam. Model': 'Cam. Model', 'Title': 'Title', 'Comment': 'Comment', 'Path': 'Path', 'RelPath': 'RelPath', 'Timestamp': 'Timestamp', 'Images': 'Images', 'Link': 'Link', 'Description': 'Description', });
lyr__1.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', 'S': 'TextEdit', 'S1': '', });
lyr__2.set('fieldImages', {'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'Comment': 'TextEdit', 'Territoria': 'TextEdit', 'Microryon': 'TextEdit', 'B_26_09': 'TextEdit', 'B_29_09': 'TextEdit', 'B_30_09': 'TextEdit', 'B_01_10': 'TextEdit', 'B_02_10': 'TextEdit', 'B_03_10': 'TextEdit', 'B_05_10': 'TextEdit', 'B_04_10': 'TextEdit', 'B_15_10': 'TextEdit', 'Bal': 'TextEdit', });
lyr_photo_3.set('fieldImages', {'fid': '', 'ID': '', 'Name': '', 'Date': '', 'Time': '', 'Lon': '', 'Lat': '', 'Altitude': '', 'North': '', 'Azimuth': '', 'Cam. Maker': '', 'Cam. Model': '', 'Title': '', 'Comment': '', 'Path': '', 'RelPath': '', 'Timestamp': '', 'Images': '', 'Link': '', 'Description': '', });
lyr__1.set('fieldLabels', {'id': 'no label', 'name': 'header label - visible with data', 'S': 'no label', 'S1': 'no label', });
lyr__2.set('fieldLabels', {'Name': 'header label - always visible', 'descriptio': 'no label', 'timestamp': 'no label', 'Comment': 'no label', 'Territoria': 'header label - visible with data', 'Microryon': 'header label - visible with data', 'B_26_09': 'header label - visible with data', 'B_29_09': 'header label - visible with data', 'B_30_09': 'header label - visible with data', 'B_01_10': 'header label - visible with data', 'B_02_10': 'header label - visible with data', 'B_03_10': 'header label - visible with data', 'B_05_10': 'header label - visible with data', 'B_04_10': 'header label - visible with data', 'B_15_10': 'header label - visible with data', 'Bal': 'header label - visible with data', });
lyr_photo_3.set('fieldLabels', {'fid': 'header label - always visible', 'ID': 'header label - always visible', 'Name': 'header label - visible with data', 'Date': 'header label - visible with data', 'Time': 'header label - visible with data', 'Lon': 'no label', 'Lat': 'no label', 'Altitude': 'no label', 'North': 'no label', 'Azimuth': 'no label', 'Cam. Maker': 'no label', 'Cam. Model': 'no label', 'Title': 'no label', 'Comment': 'no label', 'Path': 'no label', 'RelPath': 'no label', 'Timestamp': 'no label', 'Images': 'no label', 'Link': 'no label', 'Description': 'no label', });
lyr_photo_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});