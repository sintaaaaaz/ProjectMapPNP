var wms_layers = [];

var format_RBI_50K_2023_SumateraBarat_0 = new ol.format.GeoJSON();
var features_RBI_50K_2023_SumateraBarat_0 = format_RBI_50K_2023_SumateraBarat_0.readFeatures(json_RBI_50K_2023_SumateraBarat_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RBI_50K_2023_SumateraBarat_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RBI_50K_2023_SumateraBarat_0.addFeatures(features_RBI_50K_2023_SumateraBarat_0);
var lyr_RBI_50K_2023_SumateraBarat_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RBI_50K_2023_SumateraBarat_0, 
                style: style_RBI_50K_2023_SumateraBarat_0,
                popuplayertitle: 'RBI_50K_2023_Sumatera Barat',
                interactive: true,
                title: '<img src="styles/legend/RBI_50K_2023_SumateraBarat_0.png" /> RBI_50K_2023_Sumatera Barat'
            });

        var lyr_OpenStreetMap_1 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_Satelit_2 = new ol.layer.Tile({
            'title': 'Satelit',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_GedungUtama_3 = new ol.format.GeoJSON();
var features_GedungUtama_3 = format_GedungUtama_3.readFeatures(json_GedungUtama_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GedungUtama_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GedungUtama_3.addFeatures(features_GedungUtama_3);
var lyr_GedungUtama_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GedungUtama_3, 
                style: style_GedungUtama_3,
                popuplayertitle: 'Gedung Utama',
                interactive: true,
                title: '<img src="styles/legend/GedungUtama_3.png" /> Gedung Utama'
            });
var format_Fasilitas_4 = new ol.format.GeoJSON();
var features_Fasilitas_4 = format_Fasilitas_4.readFeatures(json_Fasilitas_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fasilitas_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fasilitas_4.addFeatures(features_Fasilitas_4);
var lyr_Fasilitas_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fasilitas_4, 
                style: style_Fasilitas_4,
                popuplayertitle: 'Fasilitas ',
                interactive: true,
                title: '<img src="styles/legend/Fasilitas_4.png" /> Fasilitas '
            });
var format_AreaParkir_5 = new ol.format.GeoJSON();
var features_AreaParkir_5 = format_AreaParkir_5.readFeatures(json_AreaParkir_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaParkir_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaParkir_5.addFeatures(features_AreaParkir_5);
var lyr_AreaParkir_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaParkir_5, 
                style: style_AreaParkir_5,
                popuplayertitle: 'Area Parkir',
                interactive: true,
                title: '<img src="styles/legend/AreaParkir_5.png" /> Area Parkir'
            });
var format_RuteUtama_6 = new ol.format.GeoJSON();
var features_RuteUtama_6 = format_RuteUtama_6.readFeatures(json_RuteUtama_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RuteUtama_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RuteUtama_6.addFeatures(features_RuteUtama_6);
var lyr_RuteUtama_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RuteUtama_6, 
                style: style_RuteUtama_6,
                popuplayertitle: 'Rute Utama',
                interactive: true,
                title: '<img src="styles/legend/RuteUtama_6.png" /> Rute Utama'
            });
var format_Titik_7 = new ol.format.GeoJSON();
var features_Titik_7 = format_Titik_7.readFeatures(json_Titik_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Titik_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Titik_7.addFeatures(features_Titik_7);
var lyr_Titik_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Titik_7, 
                style: style_Titik_7,
                popuplayertitle: 'Titik',
                interactive: true,
                title: '<img src="styles/legend/Titik_7.png" /> Titik'
            });
var format_Koridor_8 = new ol.format.GeoJSON();
var features_Koridor_8 = format_Koridor_8.readFeatures(json_Koridor_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Koridor_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Koridor_8.addFeatures(features_Koridor_8);
var lyr_Koridor_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Koridor_8, 
                style: style_Koridor_8,
                popuplayertitle: 'Koridor',
                interactive: true,
                title: '<img src="styles/legend/Koridor_8.png" /> Koridor'
            });

lyr_RBI_50K_2023_SumateraBarat_0.setVisible(true);lyr_OpenStreetMap_1.setVisible(true);lyr_Satelit_2.setVisible(true);lyr_GedungUtama_3.setVisible(true);lyr_Fasilitas_4.setVisible(true);lyr_AreaParkir_5.setVisible(true);lyr_RuteUtama_6.setVisible(true);lyr_Titik_7.setVisible(true);lyr_Koridor_8.setVisible(true);
var layersList = [lyr_RBI_50K_2023_SumateraBarat_0,lyr_OpenStreetMap_1,lyr_Satelit_2,lyr_GedungUtama_3,lyr_Fasilitas_4,lyr_AreaParkir_5,lyr_RuteUtama_6,lyr_Titik_7,lyr_Koridor_8];
lyr_RBI_50K_2023_SumateraBarat_0.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_GedungUtama_3.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Fasilitas_4.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_AreaParkir_5.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_RuteUtama_6.set('fieldAliases', {'id': 'id', });
lyr_Titik_7.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Koridor_8.set('fieldAliases', {'id': 'id', });
lyr_RBI_50K_2023_SumateraBarat_0.set('fieldImages', {'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_GedungUtama_3.set('fieldImages', {'id': '', 'Nama': '', });
lyr_Fasilitas_4.set('fieldImages', {'id': '', 'Nama': '', });
lyr_AreaParkir_5.set('fieldImages', {'id': '', 'Nama': '', });
lyr_RuteUtama_6.set('fieldImages', {'id': '', });
lyr_Titik_7.set('fieldImages', {'id': '', 'Nama': '', });
lyr_Koridor_8.set('fieldImages', {'id': '', });
lyr_RBI_50K_2023_SumateraBarat_0.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_GedungUtama_3.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_Fasilitas_4.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_AreaParkir_5.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_RuteUtama_6.set('fieldLabels', {'id': 'no label', });
lyr_Titik_7.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_Koridor_8.set('fieldLabels', {'id': 'no label', });
lyr_Koridor_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});