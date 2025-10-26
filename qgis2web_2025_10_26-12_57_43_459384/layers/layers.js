var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_KL_Wards_1 = new ol.format.GeoJSON();
var features_KL_Wards_1 = format_KL_Wards_1.readFeatures(json_KL_Wards_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KL_Wards_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KL_Wards_1.addFeatures(features_KL_Wards_1);
var lyr_KL_Wards_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KL_Wards_1, 
                style: style_KL_Wards_1,
                popuplayertitle: 'KL_Wards',
                interactive: true,
    title: 'KL_Wards<br />\
    <img src="styles/legend/KL_Wards_1_0.png" /> AICKARAKKONAM<br />\
    <img src="styles/legend/KL_Wards_1_1.png" /> ARAMPUNNA<br />\
    <img src="styles/legend/KL_Wards_1_2.png" /> ASHTAMANGALAM<br />\
    <img src="styles/legend/KL_Wards_1_3.png" /> BHARANIKKAVU<br />\
    <img src="styles/legend/KL_Wards_1_4.png" /> CHALACODU<br />\
    <img src="styles/legend/KL_Wards_1_5.png" /> CHEMMANTHUR<br />\
    <img src="styles/legend/KL_Wards_1_6.png" /> COLLEGE<br />\
    <img src="styles/legend/KL_Wards_1_7.png" /> GRACING BLOCK<br />\
    <img src="styles/legend/KL_Wards_1_8.png" /> HIGH SCHOOL<br />\
    <img src="styles/legend/KL_Wards_1_9.png" /> KAKKODU<br />\
    <img src="styles/legend/KL_Wards_1_10.png" /> KALANGUMMUKAL<br />\
    <img src="styles/legend/KL_Wards_1_11.png" /> KALAYANADU<br />\
    <img src="styles/legend/KL_Wards_1_12.png" /> KALLAR<br />\
    <img src="styles/legend/KL_Wards_1_13.png" /> KANJIRAMALA<br />\
    <img src="styles/legend/KL_Wards_1_14.png" /> KARAKKADU<br />\
    <img src="styles/legend/KL_Wards_1_15.png" /> KELANKAVU<br />\
    <img src="styles/legend/KL_Wards_1_16.png" /> KOMALAMKUNNU<br />\
    <img src="styles/legend/KL_Wards_1_17.png" /> KUTHIRACHIRA<br />\
    <img src="styles/legend/KL_Wards_1_18.png" /> MANIYAR<br />\
    <img src="styles/legend/KL_Wards_1_19.png" /> MUSSAVARI<br />\
    <img src="styles/legend/KL_Wards_1_20.png" /> MYLACKAL<br />\
    <img src="styles/legend/KL_Wards_1_21.png" /> NEDUMKAYAM<br />\
    <img src="styles/legend/KL_Wards_1_22.png" /> NELLIPPALLY<br />\
    <img src="styles/legend/KL_Wards_1_23.png" /> NETHAJI<br />\
    <img src="styles/legend/KL_Wards_1_24.png" /> PAPERMILL<br />\
    <img src="styles/legend/KL_Wards_1_25.png" /> PARAVATTOM<br />\
    <img src="styles/legend/KL_Wards_1_26.png" /> PATHEKKAR<br />\
    <img src="styles/legend/KL_Wards_1_27.png" /> PLACHERY<br />\
    <img src="styles/legend/KL_Wards_1_28.png" /> POWERHOUSE<br />\
    <img src="styles/legend/KL_Wards_1_29.png" /> SASTHAMKONAM<br />\
    <img src="styles/legend/KL_Wards_1_30.png" /> THAMARAPPALLY<br />\
    <img src="styles/legend/KL_Wards_1_31.png" /> THOLIKKODU<br />\
    <img src="styles/legend/KL_Wards_1_32.png" /> THUMPODU<br />\
    <img src="styles/legend/KL_Wards_1_33.png" /> TOWN<br />\
    <img src="styles/legend/KL_Wards_1_34.png" /> VALACKODU<br />\
    <img src="styles/legend/KL_Wards_1_35.png" /> VILAKKUVETTOM<br />\
    <img src="styles/legend/KL_Wards_1_36.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_KL_Wards_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_KL_Wards_1];
lyr_KL_Wards_1.set('fieldAliases', {'District': 'District', 'LSGD': 'LSGD', 'Ward_Name': 'Ward_Name', 'Ward_No': 'Ward_No', 'population': 'population', });
lyr_KL_Wards_1.set('fieldImages', {'District': 'TextEdit', 'LSGD': 'TextEdit', 'Ward_Name': 'TextEdit', 'Ward_No': 'TextEdit', 'population': 'TextEdit', });
lyr_KL_Wards_1.set('fieldLabels', {'District': 'inline label - always visible', 'LSGD': 'inline label - always visible', 'Ward_Name': 'inline label - always visible', 'Ward_No': 'inline label - visible with data', 'population': 'inline label - visible with data', });
lyr_KL_Wards_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});