/*const fs = require('fs')

module.exports = function(){
    var _obj = {
        init: function( ) {
            return _obj.load(param)
        },
        _getRandom: function(num) {
            num = (num) ? num : 5;

            var text = "";
            var possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

            for (var i = 0; i < num; i++)
                text += possible.charAt(Math.floor(Math.random() * possible.length));

            return text;
        },
        _getFile: function(file){
            var getFile = file.split(';base64,');
            var typeFile = ['image/png', 'image/jpeg', 'image/jpg' , 'image/gif', 'image/bmp', 'image/pdf'];
            var getType = 'tavo';

            for(var i = 0; i < typeFile.length; i++){
                if(getFile[0].indexOf(typeFile[i]) > 0){

                    var temp = typeFile[i].split('/');
                    getType = temp[1];
                }
            }

            return {type: getType, data: getFile[1]};
        }

    }

    return _obj;
};*/


module.exports = function() {

    var _obj = {

        init: function() {
            return _obj;
        },

        _getRandom: function(num) {
            num = num || 5;

            var text = "";
            var possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

            for (var i = 0; i < num; i++) {
                text += possible.charAt(
                    Math.floor(Math.random() * possible.length)
                );
            }

            return text;
        },

        _getFile: function(file) {

            if (typeof file !== 'string') {
                throw new Error('El archivo recibido no es válido');
            }

            var match = file.match(/^data:([^;]+);base64,([\s\S]+)$/);

            if (!match) {
                throw new Error('El archivo no tiene un formato Base64 válido');
            }

            var mime = match[1].toLowerCase();
            var data = match[2];

            var extensions = {
                'image/png': 'png',
                'image/jpeg': 'jpg',
                'image/jpg': 'jpg',
                'image/gif': 'gif',
                'image/bmp': 'bmp',
                'image/webp': 'webp',
                'application/pdf': 'pdf',
                'application/zip': 'zip',
                'application/x-zip-compressed': 'zip'
            };

            var extension = extensions[mime];

            if (!extension) {
                throw new Error('Formato no permitido: ' + mime);
            }

            return {
                type: extension,
                mime: mime,
                data: data,
                resource_type: mime.startsWith('image/') ? 'image' : 'raw'
            };
        }
    };

    return _obj;
};
