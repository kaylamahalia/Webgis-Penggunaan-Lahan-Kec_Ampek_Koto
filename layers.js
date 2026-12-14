var wms_layers = [];

var format_Tutupan_Lahan_0 = new ol.format.GeoJSON();
var features_Tutupan_Lahan_0 = format_Tutupan_Lahan_0.readFeatures(json_Tutupan_Lahan_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tutupan_Lahan_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tutupan_Lahan_0.addFeatures(features_Tutupan_Lahan_0);
var lyr_Tutupan_Lahan_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tutupan_Lahan_0, 
                style: style_Tutupan_Lahan_0,
                popuplayertitle: 'Tutupan_Lahan',
                interactive: true,
                title: '<img src="styles/legend/Tutupan_Lahan_0.png" /> Tutupan_Lahan'
            });

lyr_Tutupan_Lahan_0.setVisible(true);
var layersList = [lyr_Tutupan_Lahan_0];
lyr_Tutupan_Lahan_0.set('fieldAliases', {'id': 'id', 'Jenis tutu': 'Jenis tutu', 'Nilap cp': 'Nilap cp', });
lyr_Tutupan_Lahan_0.set('fieldImages', {'id': '', 'Jenis tutu': '', 'Nilap cp': '', });
lyr_Tutupan_Lahan_0.set('fieldLabels', {'id': 'no label', 'Jenis tutu': 'inline label - always visible', 'Nilap cp': 'no label', });
lyr_Tutupan_Lahan_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});