var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_IRQ_adm1_1 = new ol.format.GeoJSON();
var features_IRQ_adm1_1 = format_IRQ_adm1_1.readFeatures(json_IRQ_adm1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IRQ_adm1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IRQ_adm1_1.addFeatures(features_IRQ_adm1_1);
var lyr_IRQ_adm1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IRQ_adm1_1, 
                style: style_IRQ_adm1_1,
                popuplayertitle: 'IRQ_adm1',
                interactive: true,
                title: '<img src="styles/legend/IRQ_adm1_1.png" /> IRQ_adm1'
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
                popuplayertitle: 'العراق',
                interactive: true,
    title: 'العراق<br />\
    <img src="styles/legend/_2_0.png" /> 12 - 26.3<br />\
    <img src="styles/legend/_2_1.png" /> 26.3 - 30<br />\
    <img src="styles/legend/_2_2.png" /> 30 - 34.5<br />\
    <img src="styles/legend/_2_3.png" /> 34.5 - 42<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_IRQ_adm1_1.setVisible(true);lyr__2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_IRQ_adm1_1,lyr__2];
lyr_IRQ_adm1_1.set('fieldAliases', {'ID_0': 'ID_0', 'ISO': 'ISO', 'NAME_0': 'NAME_0', 'ID_1': 'ID_1', 'NAME_1': 'NAME_1', 'TYPE_1': 'TYPE_1', 'ENGTYPE_1': 'ENGTYPE_1', 'NL_NAME_1': 'NL_NAME_1', 'VARNAME_1': 'VARNAME_1', });
lyr__2.set('fieldAliases', {'The station': 'The station', 'X': 'X', 'y': 'y', 'rainfull': 'rainfull', 'Humidity': 'Humidity', 'Evaporation': 'Evaporation', 'temprture': 'temprture', 'speed': 'speed', 'dirction': 'dirction', });
lyr_IRQ_adm1_1.set('fieldImages', {'ID_0': '', 'ISO': '', 'NAME_0': '', 'ID_1': '', 'NAME_1': '', 'TYPE_1': '', 'ENGTYPE_1': '', 'NL_NAME_1': '', 'VARNAME_1': '', });
lyr__2.set('fieldImages', {'The station': '', 'X': '', 'y': '', 'rainfull': '', 'Humidity': '', 'Evaporation': '', 'temprture': '', 'speed': '', 'dirction': '', });
lyr_IRQ_adm1_1.set('fieldLabels', {'ID_0': 'hidden field', 'ISO': 'hidden field', 'NAME_0': 'hidden field', 'ID_1': 'hidden field', 'NAME_1': 'inline label - always visible', 'TYPE_1': 'hidden field', 'ENGTYPE_1': 'hidden field', 'NL_NAME_1': 'hidden field', 'VARNAME_1': 'hidden field', });
lyr__2.set('fieldLabels', {'The station': 'inline label - always visible', 'X': 'inline label - always visible', 'y': 'inline label - always visible', 'rainfull': 'inline label - always visible', 'Humidity': 'inline label - always visible', 'Evaporation': 'inline label - always visible', 'temprture': 'inline label - always visible', 'speed': 'inline label - always visible', 'dirction': 'inline label - always visible', });
lyr__2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});