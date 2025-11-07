sap.ui.define([
    "sap/m/MessageToast",
    "sap/ui/core/routing/History"
], function (MessageToast, History) {
    'use strict';

    return {
        onBeforeRendering: function () {
            // var oEventBus = sap.ui.getCore().getEventBus();
            // if (!this._bSubscribed) {
            //     oEventBus.subscribe("myTaskChannel", "myTaskEvent", this.onLaunchpadNavigationExtension, this);
            //     this._bSubscribed = true;
            // }
        },

        onInit: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.attachRouteMatched(this.onRouteMatched, this);
        },
        onRouteMatched: function (oEvent) {
            let sRoute = oEvent.getParameter('name')
            if ((sRoute === "rootquery") || (sRoute === "root")) {
                setTimeout(() => {
                    this.extensionAPI.refreshTable()
                }, 10)
            }
        },
        onBeforeRebindTableExtension: function (oEvent) {
            let oTable = oEvent.getSource().getTable()
            let oBindingParams = oEvent.getParameter("bindingParams")

            const alwaysIncludedFields = ["ObjectNumber", "WorkItem_ID", "sequence", "TopLevelWorkflowTask", "Master", "process_id"];

            oBindingParams.events = {
                dataReceived: function (e) {
                    let aItems = oTable.getItems()
                    aItems.forEach((item) => {
                        item.setType('Navigation')
                    })
                }
            };

            if (oBindingParams.parameters && oBindingParams.parameters.select) {
                const existingSelect = oBindingParams.parameters.select.split(",");

                // Combine existing fields with the ones to include and remove duplicates
                const updatedSelect = [...new Set([...existingSelect, ...alwaysIncludedFields])];

                oBindingParams.parameters.select = updatedSelect.join(",");
            } else {
                oBindingParams.parameters = { select: alwaysIncludedFields.join(",") };
            }
        },

        onListNavigationExtension: function (oEvent) {
            let oSelectedData = oEvent.getSource().getBindingContext().getObject()


            // let oApi = this.extensionAPI;
            // let oNavigationController = oApi.getNavigationController();
            // let oDataToPass = {
            //     reqid: oSelectedData.Technical_WorkFlow_Object,
            //     reqtyp: oSelectedData.reqtyp,
            //     wiid: oSelectedData.WorkItem_ID,
            //     TopLevelWorkflowTask: oSelectedData.TopLevelWorkflowTask,
            //     sequence: oSelectedData.sequence,
            //     master: oSelectedData.Master,
            //     objnum: oSelectedData.ObjectNumber,
            //     sProcessId: oSelectedData.process_id
            // }

            // oNavigationController.navigateInternal(JSON.stringify(oDataToPass), { routeName: "CustomRoute" });

            //CROSS APP NAVIGATION
            let COMPONENT_MAP = {
                MM: {
                    CREATE: 'zmaterialcreate.materialcreate',
                    UPDATE: 'zmaterialcreate.materialcreate',
                    COPY: 'zmaterialcreate.materialcreate',
                    DELETE: 'zmaterialcreate.materialcreate',
                    CREATE_MAS: 'qudgmaterialmassupload',
                    'MASS UPDATE': 'massedit'
                },
                BP: {
                    CREATE: 'businesspartner',
                    UPDATE: 'businesspartner',
                    COPY: 'businesspartner',
                    DELETE: 'businesspartner',
                },
                EQ: {
                    CREATE: 'equipment',
                    UPDATE: 'equipment',
                    COPY: 'equipment',
                    DELETE: 'equipment',
                }
            };
            let sComponent = COMPONENT_MAP[oSelectedData.Master]?.[oSelectedData.reqtyp];
            let oParams = {
                REQID: oSelectedData.Technical_WorkFlow_Object,
                SNO: 1,
                MATNR: oSelectedData.ObjectNumber.replace(/^0+/, ""),
                EQUNR:'',
                ISACTIVEENTITY: true,
                WIID: oSelectedData.WorkItem_ID,
                // TOP_WIID: oSelectedData.TopLevelWorkflowTask,
                // PROCESS_ID: oSelectedData.process_id,
                // SEQUENCE: oSelectedData.sequence
            }

            if (sComponent) {
                sap.ui.getCore().navigateExternal(sComponent, '', { params: oParams });
            }

        },

        // onLaunchpadNavigationExtension: function (data) {
        //     debugger;
        //     var oApi = this.extensionAPI;
        //     let reqid = data.Technical_WorkFlow_Object;
        //     let sReqtyp = data.reqtyp;
        //     let sWiid = data.WorkItem_ID;
        //     let sTopLevelWorkflowTask = data.TopLevelWorkflowTask;
        //     let sSequence = data.sequence;
        //     let sMaster = data.Master;
        //     let iObjectNumber = data.ObjectNumber;
        //     var oNavigationController = oApi.getNavigationController();

        //     let oDataToPass = {
        //         reqid: reqid,
        //         reqtyp: sReqtyp,
        //         wiid: sWiid,
        //         TopLevelWorkflowTask: sTopLevelWorkflowTask,
        //         sequence: sSequence,
        //         master: sMaster,
        //         objnum: iObjectNumber
        //     }

        //     oNavigationController.navigateInternal(JSON.stringify(oDataToPass), { routeName: "CustomRoute" });
        // }
    };
});