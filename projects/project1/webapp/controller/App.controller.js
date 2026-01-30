sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("zlearn.manageremplist.controller.App", {

        /**
         * Controller initialization
         * Loads mock data and sets up models
         */
        onInit: function () {
            var oView = this.getView();
            var that = this;

            // Create the main model and load mock data
            var oMainModel = new JSONModel();
            oView.setModel(oMainModel, "main");

            // Load mock data from JSON file
            oMainModel.loadData("model/mockdata.json").then(function () {
                // Store original employees for Reset functionality (deep copy)
                var aOriginalEmployees = JSON.parse(
                    JSON.stringify(oMainModel.getProperty("/employees"))
                );
                that._originalEmployees = aOriginalEmployees;

                // Set default selected manager (first one)
                var aManagers = oMainModel.getProperty("/managers");
                if (aManagers && aManagers.length > 0) {
                    var sFirstManagerId = aManagers[0].managerId;
                    that.getView().getModel("view").setProperty("/selectedManagerId", sFirstManagerId);
                    
                    // Initial filter
                    that._filterEmployeesByManager(sFirstManagerId);
                }
            }).catch(function (oError) {
                console.error("Error loading mock data:", oError);
                MessageToast.show("Error loading data!");
            });
        },

        /**
         * Event handler for manager selection change
         * Filters employee table by selected manager
         */
        onManagerChange: function (oEvent) {
            var sSelectedManagerId = oEvent.getParameter("selectedItem").getKey();
            this._filterEmployeesByManager(sSelectedManagerId);
        },

        /**
         * Filters employees by manager ID
         * Uses REFERENCES to original employee objects (not clones)
         * This way, edits in the table automatically update the main model
         * 
         * @param {string} sManagerId - The manager ID to filter by
         */
        _filterEmployeesByManager: function (sManagerId) {
            var oMainModel = this.getView().getModel("main");
            var oViewModel = this.getView().getModel("view");
            var aAllEmployees = oMainModel.getProperty("/employees");

            // Filter employees - keep REFERENCES to original objects
            // This ensures edits update the main model automatically
            var aFiltered = aAllEmployees.filter(function (oEmployee) {
                return oEmployee.managerId === sManagerId;
            });

            // Set filtered employees in view model
            oViewModel.setProperty("/filteredEmployees", aFiltered);
            oViewModel.setProperty("/selectedManagerId", sManagerId);
        },

        /**
         * Event handler for Save button
         * Shows confirmation message and logs current data to console
         */
        onSave: function () {
            var oMainModel = this.getView().getModel("main");
            var oAllData = oMainModel.getData();

            // Log the full current data to console
            console.log("=== SAVED DATA (Mock) ===");
            console.log("Full employees array:", JSON.stringify(oAllData.employees, null, 2));
            console.log("Raw data object:", oAllData);

            // Show success message
            MessageToast.show("Saved (mock) - Check browser console for data!");
        },

        /**
         * Event handler for Reset button
         * Restores original mock data and refreshes the table
         */
        onReset: function () {
            var oMainModel = this.getView().getModel("main");
            var oViewModel = this.getView().getModel("view");

            // Restore employees from original deep copy
            var aRestoredEmployees = JSON.parse(
                JSON.stringify(this._originalEmployees)
            );
            oMainModel.setProperty("/employees", aRestoredEmployees);

            // Re-filter to refresh the table
            var sCurrentManagerId = oViewModel.getProperty("/selectedManagerId");
            this._filterEmployeesByManager(sCurrentManagerId);

            // Show confirmation
            MessageToast.show("Data reset to original values!");
        }

    });
});
