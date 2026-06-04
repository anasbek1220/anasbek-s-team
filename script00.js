// script00.js
// Fixed: this is a JavaScript file, not HTML.

document.addEventListener('DOMContentLoaded', function() {
    document.title = 'Only For One';

    var metaCharset = document.createElement('meta');
    metaCharset.setAttribute('charset', 'UTF-8');
    document.head.appendChild(metaCharset);

    var metaViewport = document.createElement('meta');
    metaViewport.name = 'viewport';
    metaViewport.content = 'width=device-width, initial-scale=1.0';
    document.head.appendChild(metaViewport);

    document.documentElement.lang = 'en';
});