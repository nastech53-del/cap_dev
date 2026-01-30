sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel"
], function (UIComponent, JSONModel) {
    "use strict";

    return UIComponent.extend("zlearn.manageremplist.Component", {
        metadata: {
            manifest: "json"
        },

        init: function () {
            // Call parent init
            UIComponent.prototype.init.apply(this, arguments);

            // Create and set the "view" model for filtered data
            var oViewModel = new JSONModel({
                filteredEmployees: [],
                selectedManagerId: ""
            });
            this.setModel(oViewModel, "view");
        }
    });
});
