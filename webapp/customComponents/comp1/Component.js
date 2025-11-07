sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/suite/ui/generic/template/extensionAPI/ReuseComponentSupport"
], (UIComponent, ReuseComponentSupport) => {
    "use strict";

    return UIComponent.extend("mytasknew.mytasknew.customComponents.comp1.Component", {
        metadata: {
            manifest: "json",
            config: {
                "routerClass": "sap.f.routing.Router",
                "viewReuse": false // 🔥 This forces full reload of views on navigation
            }
        },
        init: function () {
            // call the base component's init function  

            ReuseComponentSupport.mixInto(this, "component");
            (UIComponent.prototype.init || jQuery.noop).apply(this, arguments);

        },
        // stRefresh: function (oModel, oBindingContext, oExtensionAPI) {
        //     debugger;
        //     let oNavigationController = oExtensionAPI.getNavigationController();
        //     let aKeys = oNavigationController.getCurrentKeys();
        //     let that = this;

        //     if (aKeys.length > 1) {
        //         let oData = JSON.parse(aKeys[aKeys.length - 1])
        //         let sReqType = oData.reqtyp
        //         let sReqId = oData.reqid
        //         let sWiid = oData.wiid
        //         let sTopLevelWorkflowTask = oData.TopLevelWorclear
        // kflowTask;
        //         let baseUrl = new URL(window.location.href).origin;
        //         debugger;
        //         const TYPE_MAP = {
        //             MATREQ: "Material Request",
        //             BOMREQ: "BOM Request"
        //         };

        //         const substring = sReqId.substring(0, 6);

        //         const typeOfRequest = TYPE_MAP[substring] || "Unknown Request";

        //         let sHtmlContent;
        //         if (sReqType === 'CREATE' || sReqType === 'COPY') {
        //             sHtmlContent = `<iframe src="${baseUrl}/sap/bc/ui5_ui5/sap/zaidgmatall/index.html#/ZP_QU_DG_MARA_MASSREQ(SNo=1,Reqid='${sReqId}',Matnr='',IsActiveEntity=true)?wiid='${sWiid}'&TopLevelWorkflowTask='${sTopLevelWorkflowTask}'" class="iFrameClass" loading="eager" allowfullscreen="true"></iframe>`;
        //             let oHtmlModel = new sap.ui.model.json.JSONModel({ HtmlContent: sHtmlContent })
        //             this.setModel(oHtmlModel, "oHtmlModel")
        //         } else if (sReqType === 'UPDATE') {
        //             // Create the filter using sap.ui.model.Filter
        //             var oFilter = new sap.ui.model.Filter("Reqid", sap.ui.model.FilterOperator.EQ, sReqId);

        //             // Define the select fields manually
        //             var selectFields = ["Matnr"]; // You can pass an array of fields to select

        //             // Define the top value for limiting results
        //             var topValue = 1;

        //             // Construct the URL manually
        //             var sUrl = "/ZP_QU_DG_MARA_MASSREQ";

        //             // Perform the read operation with the filter and select fields
        //             let oModel = that.getModel("ZP_QU_DG_MARA_MASSREQ");

        //             let sMatnr;

        //             oModel.read(sUrl, {
        //                 filters: [oFilter], // Pass the filter here
        //                 urlParameters: {
        //                     "$select": selectFields.join(","), // Join the select fields if more than one
        //                     "$top": topValue
        //                 },
        //                 success: function (oData, oResponse) {
        //                     sMatnr = oData.results[0].Matnr;
        //                     sHtmlContent = `<iframe src="${baseUrl}/sap/bc/ui5_ui5/sap/zaidgmatall/index.html#/ZP_QU_DG_MARA_MASSREQ(SNo=1,Reqid='${sReqId}',Matnr='${sMatnr}',IsActiveEntity=true)?wiid='${sWiid}'&TopLevelWorkflowTask='${sTopLevelWorkflowTask}'" class="iFrameClass" loading="eager" allowfullscreen="true"></iframe>`;
        //                     let oHtmlModel = new sap.ui.model.json.JSONModel({ HtmlContent: sHtmlContent })
        //                     this.setModel(oHtmlModel, "oHtmlModel")
        //                 }.bind(this),
        //                 error: function (error) {
        //                     this.getView().setBusy(false);
        //                 }.bind(this)
        //             });

        //         }
        //     }
        // },

        // stRefresh: function (oModel, oBindingContext, oExtensionAPI) {
        //     debugger;
        //     const oNav = oExtensionAPI.getNavigationController();
        //     const aKeys = oNav.getCurrentKeys();
        //     if (aKeys.length <= 1) {
        //         return;
        //     }

        //     // Parse the last navigation key for request data
        //     const oData = JSON.parse(aKeys[aKeys.length - 1]);
        //     const {
        //         reqtyp: sRequestType,
        //         reqid: sRequestId,
        //         wiid: sWorkflowInstanceId,
        //         TopLevelWorkflowTask: sWorkflowTask,
        //         sequence: sSequence,
        //         master: sMaster, // BOM || BP || MM
        //         objectNumber: iObjectNumber //MATNR For Update Request
        //     } = oData;

        //     const sBaseUrl = new URL(window.location.href).origin;

        //     // Configuration for each request‐type prefix
        //     const MASTER_MAP = {
        //         MM: {
        //             name: "Material Request",
        //             appPath: "sap/bc/ui5_ui5/sap/zaidgmatall/index.html",
        //             entity: "ZP_QU_DG_MARA_MASSREQ",
        //             extraParams: []                // no extra URL fields
        //         },
        //         BOM: {
        //             name: "BOM Request",
        //             appPath: "sap/bc/ui5_ui5/sap/zqudgbomfiori/index.html",
        //             entity: "ZP_QU_DG_BOM_HEADER",
        //             extraParams: ["stlnr", "stlal"]
        //         },
        //         BP: {
        //             name: "BP Request",
        //             appPath: "sap/bc/ui5_ui5/sap/zqudgbpmain/index.html",
        //             entity: "ZP_QU_DG_BPROOT",
        //             extraParams: ["reqid", "partner"]
        //         }
        //     };

        //     // Determine which config to use by looking at the first 6 chars of the ReqId
        //     // const sTypePrefix = Object.keys(TYPE_MAP).find(prefix => sRequestId.startsWith(prefix));
        //     // const oRequestConfig = TYPE_MAP[sTypePrefix];
        //     const oRequestConfig = MASTER_MAP[sMaster];

        //     if (!oRequestConfig) {
        //         // Unknown request type prefix
        //         return;
        //     }

        //     // Handle CREATE / COPY: no extra fetch needed
        //     if (sMaster === "BOM" && !iObjectNumber) {
        //         const mParams = {
        //             reqId: sRequestId,
        //             matnr: "",
        //             wiid: sWorkflowInstanceId,
        //             task: sWorkflowTask,
        //             sequence: sSequence
        //         };
        //         oRequestConfig.extraParams.forEach(p => mParams[p] = "");

        //         const sUrl = this.buildIframeUrl(sBaseUrl, oRequestConfig, mParams);

        //         this._setIframeModel(sUrl);
        //     } else if (sMaster === "BP" && !iObjectNumber) {
        //         const mParams = {
        //             reqid: sRequestId,
        //             wiid: sWorkflowInstanceId,
        //             task: sWorkflowTask,
        //         };
        //         // oRequestConfig.extraParams.forEach(p => mParams[p] = "");
        //         const sUrl = this.buildIframeUrl(sBaseUrl, oRequestConfig, mParams);
        //         // const sUrl ="https://port8082-workspaces-ws-jrbz2.ap10.applicationstudio.cloud.sap/sap/bc/ui5_ui5/sap/zqudgbpmain/index.html#/ZP_QU_DG_BPROOT(reqid='BPREQ497',partner='',IsActiveEntity=false)"
        //         this._setIframeModel(sUrl);
        //     }
        //     else if (!iObjectNumber) {
        //         const mParams = {
        //             reqId: sRequestId,
        //             matnr: "",
        //             wiid: sWorkflowInstanceId,
        //             task: sWorkflowTask,
        //             sequence: sSequence
        //         };
        //         oRequestConfig.extraParams.forEach(p => mParams[p] = "");

        //         const sUrl = this.buildIframeUrl(sBaseUrl, oRequestConfig, mParams);

        //         this._setIframeModel(sUrl);

        //         // Handle UPDATE: fetch any required fields (Matnr, stlnr, stlal) first
        //     } else if (iObjectNumber) {
        //         const oFilter = new sap.ui.model.Filter("Reqid", sap.ui.model.FilterOperator.EQ, sRequestId);
        //         const aSelect = ["Matnr", ...oRequestConfig.extraParams];
        //         const oDataModel = this.getModel(oRequestConfig.entity);

        //         oDataModel.read(`/${oRequestConfig.entity}`, {
        //             filters: [oFilter],
        //             urlParameters: {
        //                 "$select": aSelect.join(","),
        //                 "$top": 1
        //             },
        //             success: function (oData) {
        //                 const oRecord = oData.results[0] || {};
        //                 const mParams = {
        //                     reqId: oRecord.Reqid || sRequestId,
        //                     matnr: oRecord.Matnr || ""
        //                 };
        //                 oRequestConfig.extraParams.forEach(p => {
        //                     mParams[p] = oRecord[p] || "";
        //                 });
        //                 mParams.wiid = sWorkflowInstanceId;
        //                 mParams.task = sWorkflowTask;
        //                 mParams.sequence = sSequence;

        //                 const sUrl = this.buildIframeUrl(sBaseUrl, oRequestConfig, mParams);
        //                 this._setIframeModel(sUrl);
        //             }.bind(this),
        //             error: function () {
        //                 this.getView().setBusy(false);
        //             }.bind(this)
        //         });
        //     }
        // },


        stRefresh: function (oModel, oBindingContext, oExtensionAPI) {
            debugger;
            // 1. Get nav context
            const oNav = oExtensionAPI.getNavigationController();
            const aKeys = oNav.getCurrentKeys();
            if (aKeys.length <= 1) {
                return;
            }

            const oData = JSON.parse(aKeys[aKeys.length - 1]);
            const {
                reqtyp: sRequestType,      // "CREATE" | "COPY" | "UPDATE"
                reqid: sRequestId,
                wiid: sWorkflowInstanceId,
                TopLevelWorkflowTask: sWorkflowTask,
                sequence: sSequence,
                master: sMaster,           // "MM", "BOM", or "BP"
                objnum: iObjectNumber,
                sProcessId: sProcessId
            } = oData;

            const sBaseUrl = window.location.origin;

            // 2. Lookup per-master config
            const MASTER_MAP = {
                MM: {
                    name: "Material Request",
                    appPath: "sap/bc/ui5_ui5/sap/zaidgmatall/index.html",
                    entity: "ZP_QU_DG_MARA_MASSREQ",
                    extraParams: []
                },
                BOM: {
                    name: "BOM Request",
                    appPath: "sap/bc/ui5_ui5/sap/zqudgbomfiori/index.html",
                    entity: "ZP_QU_DG_BOM_HEADER",
                    extraParams: ["stlnr", "stlal"]
                },
                BP: {
                    name: "BP Request",
                    appPath: "sap/bc/ui5_ui5/sap/zqudgbpmain/index.html",
                    entity: "ZP_QU_DG_BPROOT",
                    extraParams: ["partner"]
                },
            };

            // Mass update-specific configs
            const MASS_MAP = {
                MM: {
                    name: "Material Mass Update Request",
                    appPath: "sap/bc/ui5_ui5/sap/zaidgmatmassedt/index.html",
                    entity: "",
                    extraParams: [],
                },
                Mass_Upload: {
                    name: "Material Mass Upload Request",
                    appPath: "sap/bc/ui5_ui5/sap/ZAIDGMATMAIN/index.html",
                    entity: "ZP_QU_DG_MARA_MASSREQ_BND",
                    extraParams: [],
                }
            };

            debugger;
            let oConfig;
            if (sRequestType === "MASS UPDATE" && MASS_MAP[sMaster]) {
                oConfig = MASS_MAP[sMaster];
            } else if (sRequestType === "CREATE_MAS" && MASS_MAP["Mass_Upload"]) {
                oConfig = MASS_MAP["Mass_Upload"];
            } else {
                oConfig = MASTER_MAP[sMaster];
            }

            if (!oConfig) {
                return; // unknown master type
            }

            // helper to build+set iframe
            const navigate = (params) => {
                const sUrl = this.buildIframeUrl(sBaseUrl, oConfig, params);
                debugger;
                this._setIframeModel(sUrl);
            };

            // 3. CREATE / COPY
            if (!iObjectNumber) {
                const params = {
                    // BP uses lowercase "reqid", others uppercase "reqId"
                    [(sMaster === "BP" || sMaster === "Mass_Upload") ? "reqid" : "reqId"]: sRequestId,
                    wiid: sWorkflowInstanceId,
                    task: sWorkflowTask,
                    sequence: sSequence,
                    processId: sProcessId
                };
                oConfig.extraParams.forEach(p => params[p] = "");
                return navigate(params);
            }

            // 4. UPDATE (objectNumber is present)
            // We skip reading Matnr from the service — the user wants to pass objectNumber instead.
            const params = {
                // Material & BOM expect uppercase key; BP expects lowercase
                [sMaster === "BP" ? "reqid" : "reqId"]: sRequestId,
                matnr: iObjectNumber,      // use objectNumber here
                wiid: sWorkflowInstanceId,
                task: sWorkflowTask,
                sequence: sSequence,
                processId: sProcessId
            };

            // For BOM & BP, still need to fetch extraParams from OData before navigating:
            if (oConfig.extraParams.length) {
                const oFilter = new sap.ui.model.Filter(
                    sMaster === "BP" ? "reqid" : "ReqId",
                    sap.ui.model.FilterOperator.EQ,
                    sRequestId
                );
                this.getModel(oConfig.entity).read(`/${oConfig.entity}`, {
                    filters: [oFilter],
                    urlParameters: {
                        "$select": oConfig.extraParams.join(","),
                        "$top": 1
                    },
                    success: function (oData) {
                        const oRec = (oData.results && oData.results[0]) || {};
                        oConfig.extraParams.forEach(p => {
                            params[p] = oRec[p] || "";
                        });
                        navigate(params);
                    }.bind(this),
                    error: function () {
                        this.getView().setBusy(false);
                    }.bind(this)
                });
            } else {
                // no extraParams → navigate immediately
                navigate(params);
            }
        },

        /**
         * Builds the iframe URL from:
         *  - sBaseUrl       (window.origin)
         *  - oRequestConfig (contains appPath, entity, extraParams)
         *  - mParams        ({reqId, matnr, stlnr?, stlal?, wiid, task})
         */
        buildIframeUrl: function (sBaseUrl, oRequestConfig, mParams) {
            const {
                reqId, reqid, matnr = "", wiid, task, sequence, processId
            } = mParams;

            let aHashFields = [];

            // BOM Request
            if (oRequestConfig.name === "BOM Request") {
                aHashFields = [
                    `reqid='${reqId}'`,
                    ...oRequestConfig.extraParams.map(p => `${p}='${mParams[p] || ""}'`)
                ];
            }
            // BP Request
            else if (oRequestConfig.name === "BP Request") {
                aHashFields = [
                    `reqid='${reqid || reqId}'`,  // fallback for naming inconsistency
                    `partner=''`
                ];
            }
            // Mass Update - handled with route-based navigation
            else if (oRequestConfig.name === "Material Mass Update Request") {
                return `${sBaseUrl}/${oRequestConfig.appPath}#/RouteMassDisplay/${reqId}`;
            }
            // Mass Upload - handled with route-based navigation
            else if (oRequestConfig.name === "Material Mass Upload Request") {
                return `${sBaseUrl}/${oRequestConfig.appPath}#/StatusPage/${reqId}`;
            }
            // Material Request (default)
            else {
                aHashFields = [
                    `SNo=1`,
                    `Reqid='${reqId}'`,
                    `Matnr='${matnr}'`
                ];
            }

            // Final hash URL
            const sFinalUrl = [
                `${sBaseUrl}/${oRequestConfig.appPath}`,
                `#/${oRequestConfig.entity}(${aHashFields.join(",")},IsActiveEntity=true)?`,
                `wiid='${wiid}'&TopLevelWorkflowTask='${task}'&sequence='${sequence}'&ProcessId='${processId}'`
            ].join("");

            return sFinalUrl;
        },

        /**
         * Sets the oHtmlModel once with the constructed iframe URL.
         */
        _setIframeModel: function (sIframeUrl) {
            const sHtml = `<iframe src="${sIframeUrl}" class="iFrameClass" loading="eager" allowfullscreen="true"></iframe>`;
            const oHtmlModel = new sap.ui.model.json.JSONModel({ HtmlContent: sHtml });
            this.setModel(oHtmlModel, "oHtmlModel");
        }
    });
});