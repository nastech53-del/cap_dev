/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"kib_hr_proj/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
