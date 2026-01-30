/*global QUnit*/

sap.ui.define([
	"project1/controller/XML.controller"
], function (Controller) {
	"use strict";

	QUnit.module("XML Controller");

	QUnit.test("I should test the XML controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
